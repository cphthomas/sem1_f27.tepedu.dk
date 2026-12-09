import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";

const STORE_NAME = "trivsel-barometer";
const DEFAULT_PIN = "f27ek";
const MAX_COMMENT_LEN = 500;
const EDIT_WINDOW_MS = 15 * 60 * 1000;

const ALLOWED_ORIGINS = new Set([
  "https://online.cphbusiness.dk",
  "https://sem1-f27.tepedu.dk",
  "https://sem1.tepedu.dk",
]);

function corsHeaders(req) {
  const origin = req.headers.get("origin") || "";
  const isLocal = /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin);
  const allowOrigin = ALLOWED_ORIGINS.has(origin) || isLocal ? origin : "https://online.cphbusiness.dk";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Trivsel-Pin",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

function jsonResponse(req, data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(req),
    },
  });
}

function cleanCourse(raw) {
  const s = String(raw || "f27").toLowerCase().replace(/[^a-z0-9_-]/g, "");
  return s.slice(0, 24) || "f27";
}

function cleanWeek(raw) {
  const n = Number.parseInt(String(raw), 10);
  if (!Number.isFinite(n) || n < 1 || n > 53) return null;
  return n;
}

function cleanScore(raw) {
  const n = Number.parseInt(String(raw), 10);
  if (n !== 1 && n !== 2 && n !== 3) return null;
  return n;
}

function checkPin(req, url) {
  const expected = (globalThis.Netlify?.env?.get("TRIVSEL_PIN") || process.env.TRIVSEL_PIN || DEFAULT_PIN).trim();
  const provided = (req.headers.get("x-trivsel-pin") || url.searchParams.get("pin") || "").trim();
  return provided.length > 0 && provided === expected;
}

async function listAllBlobs(store, prefix) {
  const all = [];
  let cursor;
  do {
    const res = await store.list({ prefix, cursor });
    if (res?.blobs?.length) all.push(...res.blobs);
    cursor = res?.cursor;
  } while (cursor);
  return all;
}

export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(req) });
  }

  const url = new URL(req.url);
  const store = getStore(STORE_NAME);

  if (req.method === "POST") {
    let body;
    try {
      body = await req.json();
    } catch {
      return jsonResponse(req, { ok: false, error: "Ugyldigt JSON-format" }, 400);
    }

    const action = body?.action || "vote";
    const course = cleanCourse(body?.course);
    const week = cleanWeek(body?.week);
    if (!week) {
      return jsonResponse(req, { ok: false, error: "Ugyldigt ugenummer" }, 400);
    }

    if (action === "vote") {
      const score = cleanScore(body?.score);
      if (!score) {
        return jsonResponse(req, { ok: false, error: "Score skal være 1, 2 eller 3" }, 400);
      }
      const id = crypto.randomUUID();
      const editToken = crypto.randomUUID();
      const createdAt = new Date().toISOString();
      const key = `${course}/u${String(week).padStart(2, "0")}/${id}`;

      const record = {
        id,
        course,
        week,
        score,
        comment: "",
        createdAt,
        editToken,
      };

      await store.setJSON(key, record);
      return jsonResponse(req, { ok: true, id, editToken, week, score }, 201);
    }

    if (action === "comment") {
      const id = String(body?.id || "").replace(/[^a-zA-Z0-9-]/g, "");
      const editToken = String(body?.editToken || "");
      const comment = String(body?.comment || "").trim().slice(0, MAX_COMMENT_LEN);

      if (!id || !editToken || !comment) {
        return jsonResponse(req, { ok: false, error: "Mangler id, token eller kommentar" }, 400);
      }

      const key = `${course}/u${String(week).padStart(2, "0")}/${id}`;
      const existing = await store.get(key, { type: "json" });
      if (!existing) {
        return jsonResponse(req, { ok: false, error: "Svar ikke fundet" }, 404);
      }
      if (existing.editToken !== editToken) {
        return jsonResponse(req, { ok: false, error: "Ugyldig nøgle" }, 403);
      }
      const age = Date.now() - Date.parse(existing.createdAt || 0);
      if (age > EDIT_WINDOW_MS) {
        return jsonResponse(req, { ok: false, error: "Tidsfristen for at tilføje kommentar er udløbet" }, 403);
      }

      existing.comment = comment;
      existing.commentedAt = new Date().toISOString();
      await store.setJSON(key, existing);
      return jsonResponse(req, { ok: true });
    }

    return jsonResponse(req, { ok: false, error: "Ukendt handling" }, 400);
  }

  if (req.method === "GET") {
    if (!checkPin(req, url)) {
      return jsonResponse(req, { ok: false, error: "Forkert adgangskode" }, 401);
    }

    const course = cleanCourse(url.searchParams.get("course"));
    const blobs = await listAllBlobs(store, `${course}/`);

    const entries = (
      await Promise.all(
        blobs.map(async (b) => {
          try {
            const data = await store.get(b.key, { type: "json" });
            if (!data) return null;
            return {
              key: b.key,
              id: data.id,
              course: data.course,
              week: data.week,
              score: data.score,
              comment: data.comment || "",
              createdAt: data.createdAt,
            };
          } catch {
            return null;
          }
        })
      )
    ).filter(Boolean);

    const weekMap = new Map();
    let totalGood = 0;
    let totalMid = 0;
    let totalHard = 0;
    let scoreSum = 0;
    const comments = [];

    for (const item of entries) {
      if (!weekMap.has(item.week)) {
        weekMap.set(item.week, {
          week: item.week,
          total: 0,
          good: 0,
          mid: 0,
          hard: 0,
          avg: 0,
          commentCount: 0,
        });
      }
      const w = weekMap.get(item.week);
      w.total += 1;
      scoreSum += item.score;
      if (item.score === 3) {
        w.good += 1;
        totalGood += 1;
      } else if (item.score === 2) {
        w.mid += 1;
        totalMid += 1;
      } else {
        w.hard += 1;
        totalHard += 1;
      }
      if (item.comment) {
        w.commentCount += 1;
        comments.push({
          key: item.key,
          id: item.id,
          week: item.week,
          score: item.score,
          comment: item.comment,
          createdAt: item.createdAt,
        });
      }
    }

    const weeks = Array.from(weekMap.values())
      .map((w) => ({
        ...w,
        avg: w.total ? Number(((w.good * 3 + w.mid * 2 + w.hard) / w.total).toFixed(2)) : 0,
      }))
      .sort((a, b) => a.week - b.week);

    comments.sort((a, b) => Date.parse(b.createdAt || 0) - Date.parse(a.createdAt || 0));

    return jsonResponse(req, {
      ok: true,
      course,
      totals: {
        responses: entries.length,
        good: totalGood,
        mid: totalMid,
        hard: totalHard,
        avg: entries.length ? Number((scoreSum / entries.length).toFixed(2)) : 0,
        comments: comments.length,
      },
      weeks,
      comments,
    });
  }

  if (req.method === "DELETE") {
    if (!checkPin(req, url)) {
      return jsonResponse(req, { ok: false, error: "Forkert adgangskode" }, 401);
    }
    const key = url.searchParams.get("key") || "";
    if (!key || !/^[a-z0-9_-]+\/u\d{2}\/[a-zA-Z0-9-]+$/.test(key)) {
      return jsonResponse(req, { ok: false, error: "Ugyldig nøgle" }, 400);
    }
    await store.delete(key);
    return jsonResponse(req, { ok: true });
  }

  return jsonResponse(req, { ok: false, error: "Metode ikke tilladt" }, 405);
};

export const config = {
  path: "/api/trivsel",
};
