/* TrivselsBarometer — 1-klik anonym smiley-popup til Moodle (F27)
 * Understøtter både:
 *  1) Moodle-motoren (data-feedback-cmid="12263") -> gemmer 100 % anonymt i Moodles egen Feedback-database
 *  2) Ekstern API (data-api="...") -> fx lokal demo eller Netlify Blobs
 * Design: skarpe hjørner på kort/knapper (square-ui), runde udtryksfulde SVG-smileys, frivillig.
 */
(function () {
  if (window.__trivselBarometerLoaded) return;
  window.__trivselBarometerLoaded = true;

  var DEFAULT_API = "https://sem1-f27.tepedu.dk/api/trivsel";
  var STORAGE_PREFIX = "ek_trivsel_v2_";
  var AUTO_CLOSE_MS = 6500;

  var OPTIONS = [
    {
      score: 3,
      moodleVal: "1",
      label: "God uge",
      accent: "#16A34A",
      tint: "#ECFDF3",
      svg: '<svg class="tb-face" viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">' +
           '<circle cx="24" cy="24" r="21" fill="#22C55E"/>' +
           '<circle cx="17" cy="19.5" r="2.4" fill="#1A1A1A"/>' +
           '<circle cx="31" cy="19.5" r="2.4" fill="#1A1A1A"/>' +
           '<path d="M15 27.5C17.2 32.2 20.4 34 24 34C27.6 34 30.8 32.2 33 27.5" fill="none" stroke="#1A1A1A" stroke-width="2.8" stroke-linecap="round"/>' +
           '</svg>'
    },
    {
      score: 2,
      moodleVal: "2",
      label: "Blandet",
      accent: "#CA8A04",
      tint: "#FEFCE8",
      svg: '<svg class="tb-face" viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">' +
           '<circle cx="24" cy="24" r="21" fill="#FACC15"/>' +
           '<circle cx="17" cy="20" r="2.4" fill="#1A1A1A"/>' +
           '<circle cx="31" cy="20" r="2.4" fill="#1A1A1A"/>' +
           '<line x1="16" y1="30" x2="32" y2="30" stroke="#1A1A1A" stroke-width="2.8" stroke-linecap="round"/>' +
           '</svg>'
    },
    {
      score: 1,
      moodleVal: "3",
      label: "Dårlig uge",
      accent: "#DC2626",
      tint: "#FEF2F2",
      svg: '<svg class="tb-face" viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">' +
           '<circle cx="24" cy="24" r="21" fill="#EF4444"/>' +
           '<circle cx="17" cy="20" r="2.4" fill="#1A1A1A"/>' +
           '<circle cx="31" cy="20" r="2.4" fill="#1A1A1A"/>' +
           '<path d="M15.5 33C17.7 28.8 20.6 27.2 24 27.2C27.4 27.2 30.3 28.8 32.5 33" fill="none" stroke="#1A1A1A" stroke-width="2.8" stroke-linecap="round"/>' +
           '</svg>'
    }
  ];

  function injectStyles() {
    if (document.getElementById("tb-trivsel-styles")) return;
    var css = [
      ".tb-wrap, .tb-wrap *, .tb-wrap *::before, .tb-wrap *::after { box-sizing: border-box; border-radius: 0 !important; }",
      ".tb-wrap {",
      "  position: fixed; right: 24px; bottom: 24px; z-index: 99990;",
      "  width: 364px; max-width: calc(100vw - 24px);",
      "  background: #FFFFFF; color: #1A1A1A;",
      "  border: none;",
      "  box-shadow: 0 1px 2px rgba(21, 23, 26, 0.05), 0 18px 44px rgba(21, 23, 26, 0.13);",
      "  font-family: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;",
      "  transform: translateY(20px); opacity: 0; pointer-events: none;",
      "  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;",
      "}",
      ".tb-wrap.tb-open { transform: translateY(0); opacity: 1; pointer-events: auto; }",
      ".tb-wrap.tb-closing { transform: translateY(14px); opacity: 0; pointer-events: none; }",
      ".tb-inner { padding: 20px 22px 18px; position: relative; }",
      ".tb-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 10px; }",
      ".tb-eyebrow { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: #6B7280; margin: 0; }",
      ".tb-close {",
      "  appearance: none; background: transparent; border: none;",
      "  color: #8C9197; cursor: pointer; width: 28px; height: 28px; padding: 0;",
      "  display: inline-flex; align-items: center; justify-content: center;",
      "  font-size: 18px; line-height: 1; margin: -4px -6px 0 0;",
      "  transition: background 0.15s ease, color 0.15s ease;",
      "}",
      ".tb-close:hover { background: #F5F5F5; color: #1A1A1A; }",
      ".tb-title { font-size: 17px; font-weight: 600; line-height: 1.3; margin: 0 0 16px; color: #1A1A1A; letter-spacing: -0.01em; }",
      ".tb-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }",
      ".tb-choice {",
      "  appearance: none; background: #FFFFFF; border: none;",
      "  padding: 16px 8px 13px; cursor: pointer; color: #2B2B2B;",
      "  display: flex; flex-direction: column; align-items: center; gap: 9px;",
      "  font-family: inherit; font-size: 13px; font-weight: 500;",
      "  box-shadow: 0 1px 2px rgba(21, 23, 26, 0.05), 0 8px 22px rgba(21, 23, 26, 0.08);",
      "  transition: transform 0.16s ease, box-shadow 0.16s ease, color 0.16s ease;",
      "}",
      ".tb-choice:hover, .tb-choice:focus-visible {",
      "  outline: none; transform: translateY(-2px);",
      "  background: #FFFFFF; color: #1A1A1A;",
      "  box-shadow: 0 2px 4px rgba(21, 23, 26, 0.07), 0 14px 30px rgba(21, 23, 26, 0.14);",
      "}",
      ".tb-choice:active { transform: translateY(0); }",
      ".tb-choice svg { display: block; transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1); }",
      ".tb-choice:hover svg, .tb-choice:focus-visible svg { transform: scale(1.08); }",
      ".tb-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 14px; font-size: 11.5px; color: #6B7280; }",
      ".tb-foot a { color: #0D4F5E; text-decoration: underline; font-weight: 500; }",
      ".tb-thanks-row { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }",
      ".tb-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 9px; font-size: 12px; font-weight: 600; border: none; background: var(--tb-tint); color: var(--tb-accent); }",
      ".tb-thanks-txt { font-size: 15px; font-weight: 600; color: #1A1A1A; margin: 0; }",
      ".tb-label { display: block; font-size: 12.5px; color: #4B5563; margin: 0 0 6px; }",
      ".tb-textarea {",
      "  width: 100%; min-height: 68px; max-height: 160px; resize: vertical;",
      "  padding: 10px 11px; border: none; background: #FFFFFF;",
      "  box-shadow: 0 1px 2px rgba(21, 23, 26, 0.05), 0 6px 18px rgba(21, 23, 26, 0.08);",
      "  font-family: inherit; font-size: 13.5px; line-height: 1.4; color: #1A1A1A;",
      "  transition: box-shadow 0.15s ease;",
      "}",
      ".tb-textarea:focus { outline: none; box-shadow: 0 1px 3px rgba(21, 23, 26, 0.08), 0 10px 24px rgba(21, 23, 26, 0.13); }",
      ".tb-actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin-top: 12px; }",
      ".tb-btn-primary {",
      "  appearance: none; background: #1A1A1A; color: #FFFFFF; border: none;",
      "  padding: 9px 18px; font-family: inherit; font-size: 13px; font-weight: 500; cursor: pointer;",
      "  transition: background 0.15s ease, opacity 0.15s ease;",
      "}",
      ".tb-btn-primary:hover { background: #0D4F5E; }",
      ".tb-btn-primary:disabled { opacity: 0.45; cursor: default; }",
      ".tb-progress-track { height: 2px; width: 100%; background: #F2F2F2; overflow: hidden; }",
      ".tb-progress-bar { height: 100%; width: 100%; background: #1A1A1A; transform-origin: left center; }",
      "@media (max-width: 520px) { .tb-wrap { right: 12px; left: 12px; bottom: 12px; width: auto; max-width: none; } }"
    ].join("\n");

    var style = document.createElement("style");
    style.id = "tb-trivsel-styles";
    style.textContent = css;
    document.head.appendChild(style);
  }

  function storageKey(course, week) {
    return STORAGE_PREFIX + course + "_u" + week;
  }

  function reachedKey(course, week) {
    return STORAGE_PREFIX + "case_" + course + "_u" + week;
  }

  function hasReachedCase(course, week) {
    try {
      return !!window.localStorage.getItem(reachedKey(course, week));
    } catch (e) {
      return false;
    }
  }

  function markReachedCase(course, week) {
    try {
      window.localStorage.setItem(reachedKey(course, week), String(Date.now()));
    } catch (e) {}
  }

  function isCaseActivityEl(el) {
    if (!el) return false;
    var act = el.closest ? el.closest("li.activity") : null;
    if (!act) return false;
    var txt = (act.textContent || "").toLowerCase();
    if (/\bcase\b|afleveringsmappe|temaprojekt/.test(txt)) return true;
    // Also treat the last URL/assign activity before solution as reached
    var all = Array.from(document.querySelectorAll("li.activity.modtype_url, li.activity.modtype_assign"));
    return all.length > 2 && all.indexOf(act) >= all.length - 3;
  }

  function alreadyHandled(course, week) {
    try {
      return !!window.localStorage.getItem(storageKey(course, week));
    } catch (e) {
      return false;
    }
  }

  function markHandled(course, week, status) {
    try {
      window.localStorage.setItem(storageKey(course, week), status + ":" + Date.now());
    } catch (e) {}
  }

  function clearHandled(course, week) {
    try {
      window.localStorage.removeItem(storageKey(course, week));
    } catch (e) {}
  }

  function isMoodleTeacher() {
    return !!(document.querySelector('input[name="setmode"], .editmode-switch-form'));
  }

  function postJson(apiUrl, payload) {
    return fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      mode: "cors",
    }).then(function (r) {
      return r.json().catch(function () { return { ok: r.ok }; });
    });
  }

  // Prefetch Moodle Feedback complete.php form so we can submit directly to Moodle DB
  function loadMoodleFeedbackForm(cmid) {
    var url = location.origin + "/mod/feedback/complete.php?id=" + encodeURIComponent(cmid);
    return fetch(url, { credentials: "include" })
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        var form = doc.querySelector("form.mform");
        if (!form) {
          var main = doc.querySelector('[role="main"], #region-main');
          var mainTxt = main ? (main.textContent || "") : "";
          var already = /allerede gennemf|already completed|already submitted|du har allerede besvaret/i.test(mainTxt);
          return { canSubmit: false, alreadySubmitted: already };
        }
        var radio = form.querySelector('input[type="radio"][name^="multichoice_"]');
        var textarea = form.querySelector('textarea[name^="textarea_"]');
        var submitBtn = form.querySelector('input[type="submit"][name="savevalues"], button[name="savevalues"]');
        var fields = [];
        form.querySelectorAll('input[type="hidden"]').forEach(function (h) {
          if (h.name) fields.push([h.name, h.value]);
        });
        return {
          canSubmit: !!(radio && submitBtn),
          alreadySubmitted: false,
          postUrl: location.origin + "/mod/feedback/complete.php",
          radioName: radio ? radio.name : null,
          textareaName: textarea ? textarea.name : null,
          submitName: submitBtn ? submitBtn.name : "savevalues",
          submitVal: submitBtn ? (submitBtn.value || "Indsend dine svar") : "Indsend dine svar",
          hiddenFields: fields,
        };
      })
      .catch(function () {
        return { canSubmit: false, alreadySubmitted: false };
      });
  }

  function submitMoodleFeedback(formInfo, moodleVal, comment) {
    if (!formInfo || !formInfo.canSubmit || !formInfo.radioName) return Promise.resolve({ ok: false });
    var body = new URLSearchParams();
    formInfo.hiddenFields.forEach(function (pair) {
      if (pair[0] !== formInfo.radioName) body.append(pair[0], pair[1]);
    });
    body.set(formInfo.radioName, String(moodleVal));
    if (formInfo.textareaName) body.set(formInfo.textareaName, comment || "");
    body.set(formInfo.submitName, formInfo.submitVal);

    return fetch(formInfo.postUrl, {
      method: "POST",
      credentials: "include",
      keepalive: true,
      headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
      body: body.toString(),
    }).then(function (r) {
      return { ok: r.ok };
    }).catch(function () {
      return { ok: false };
    });
  }

  var activeRoot = null;
  var activeTimer = null;

  function destroyActive() {
    if (activeTimer) {
      clearTimeout(activeTimer);
      activeTimer = null;
    }
    if (activeRoot && activeRoot.parentNode) {
      activeRoot.parentNode.removeChild(activeRoot);
    }
    activeRoot = null;
  }

  function mountWidget(opts) {
    var course = String(opts.course || "f27").toLowerCase();
    var week = parseInt(opts.week, 10);
    if (!week || isNaN(week)) return;

    var feedbackCmid = opts.feedbackCmid ? String(opts.feedbackCmid) : "";
    var apiUrl = opts.api || DEFAULT_API;
    var force = !!opts.force;
    var delay = typeof opts.delay === "number" ? opts.delay : 850;
    var onEvent = typeof opts.onEvent === "function" ? opts.onEvent : function () {};

    var params = new URLSearchParams(window.location.search);
    var urlForce = params.get("trivsel") === "test" || params.get("trivsel") === "1";
    var teacher = isMoodleTeacher();

    if (!force && !urlForce) {
      if (document.body && document.body.classList.contains("editing")) return;
      if (alreadyHandled(course, week)) return;
    }

    // For students on Moodle: wait until they reach the week's Case / submission activity
    var waitForCase = !!feedbackCmid && !force && !urlForce && !teacher;
    if (waitForCase && !hasReachedCase(course, week)) {
      // Check if Moodle already marks a Case/submission activity as completed
      var alreadyDoneInMoodle = Array.from(document.querySelectorAll("li.activity")).some(function (li) {
        var t = (li.textContent || "").toLowerCase();
        if (!/\bcase\b|afleveringsmappe|temaprojekt/.test(t)) return false;
        return !!li.querySelector('[data-toggletype*="manual:undo"], .badge-success, .btn-success, [aria-label*="Gennemført"]');
      });
      if (alreadyDoneInMoodle) {
        markReachedCase(course, week);
      } else {
        var onCaseClick = function (ev) {
          var link = ev.target && ev.target.closest ? ev.target.closest("li.activity a") : null;
          if (!link || !isCaseActivityEl(link)) return;
          markReachedCase(course, week);
          document.removeEventListener("click", onCaseClick, true);
          // Show card when they return to this tab or shortly after opening Case in new tab
          var showAfterReturn = function () {
            if (document.visibilityState === "visible") {
              document.removeEventListener("visibilitychange", showAfterReturn);
              mountWidget(Object.assign({}, opts, { delay: 600 }));
            }
          };
          document.addEventListener("visibilitychange", showAfterReturn);
          setTimeout(function () {
            if (document.visibilityState === "visible" && !activeRoot && !alreadyHandled(course, week)) {
              document.removeEventListener("visibilitychange", showAfterReturn);
              mountWidget(Object.assign({}, opts, { delay: 200 }));
            }
          }, 1800);
        };
        document.addEventListener("click", onCaseClick, true);
        return;
      }
    }

    var moodleReady = feedbackCmid
      ? loadMoodleFeedbackForm(feedbackCmid)
      : Promise.resolve(null);

    moodleReady.then(function (mForm) {
      // If Moodle says student already answered on any device, do not show
      if (mForm && mForm.alreadySubmitted && !force && !urlForce) {
        markHandled(course, week, "moodle_done");
        return;
      }

      injectStyles();
      destroyActive();

      var root = document.createElement("aside");
      root.className = "tb-wrap";
      root.setAttribute("role", "dialog");
      root.setAttribute("aria-label", "Trivselsbarometer uge " + week);
      activeRoot = root;

      var pendingMoodleFlush = null;

      function flushPendingMoodle() {
        if (typeof pendingMoodleFlush === "function") {
          var fn = pendingMoodleFlush;
          pendingMoodleFlush = null;
          return fn();
        }
        return Promise.resolve();
      }

      window.addEventListener("pagehide", flushPendingMoodle, { once: true });

      function closeCard(markAs) {
        if (activeTimer) {
          clearTimeout(activeTimer);
          activeTimer = null;
        }
        flushPendingMoodle();
        if (markAs) markHandled(course, week, markAs);
        root.classList.remove("tb-open");
        root.classList.add("tb-closing");
        setTimeout(function () {
          if (root.parentNode) root.parentNode.removeChild(root);
          if (activeRoot === root) activeRoot = null;
        }, 300);
      }

      function renderStep1() {
        var btnsHtml = OPTIONS.map(function (opt) {
          return (
            '<button type="button" class="tb-choice" data-score="' + opt.score + '" ' +
            'style="--tb-accent:' + opt.accent + ';--tb-tint:' + opt.tint + '">' +
              opt.svg +
              '<span>' + opt.label + '</span>' +
            '</button>'
          );
        }).join("");

        var leftFoot = (feedbackCmid && teacher)
          ? '<span>Studerende ser kortet ved Case</span>'
          : '<span>100 % anonymt · frivilligt</span>';

        var rightFoot = (feedbackCmid && teacher)
          ? '<a href="' + location.origin + '/mod/feedback/analysis.php?id=' + encodeURIComponent(feedbackCmid) + '">Se svar i Moodle ↗</a>'
          : '<span>1 klik</span>';

        root.innerHTML =
          '<div class="tb-inner">' +
            '<div class="tb-head">' +
              '<p class="tb-eyebrow">Trivselsbarometer · Uge ' + week + '</p>' +
              '<button type="button" class="tb-close" aria-label="Luk" title="Ikke nu">&times;</button>' +
            '</div>' +
            '<h3 class="tb-title">Hvordan har din uge på studiet været?</h3>' +
            '<div class="tb-grid">' + btnsHtml + '</div>' +
            '<div class="tb-foot">' +
              leftFoot +
              rightFoot +
            '</div>' +
          '</div>';

        root.querySelector(".tb-close").addEventListener("click", function () {
          onEvent({ type: "dismiss", week: week });
          closeCard("dismissed");
        });

        root.querySelectorAll(".tb-choice").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var score = parseInt(btn.getAttribute("data-score"), 10);
            var chosen = OPTIONS.find(function (o) { return o.score === score; });
            markHandled(course, week, "voted_" + score);
            onEvent({ type: "vote", week: week, score: score });

            if (feedbackCmid) {
              // Moodle database mode: flush single Feedback submission with optional comment on close/send/pagehide
              var currentComment = "";
              pendingMoodleFlush = function () {
                return submitMoodleFeedback(mForm, chosen.moodleVal, currentComment);
              };
              renderStep2(chosen, null, function (txt) {
                currentComment = txt;
              }, function () {
                return flushPendingMoodle();
              });
            } else {
              // External API mode (demo / Netlify)
              var votePromise = postJson(apiUrl, {
                action: "vote",
                course: course,
                week: week,
                score: score,
              }).catch(function () { return { ok: false }; });
              renderStep2(chosen, votePromise, null, null);
            }
          });
        });
      }

      function renderStep2(chosen, votePromise, onCommentChange, onMoodleSend) {
        var voteRecord = null;
        if (votePromise) {
          votePromise.then(function (res) { if (res && res.ok) voteRecord = res; });
        }

        var teacherHint = (feedbackCmid && teacher && (!mForm || !mForm.canSubmit))
          ? '<p style="margin:0 0 8px;font-size:11.5px;color:#0D4F5E;">Underviser-visning (Moodle gemmer kun rigtige studerendes svar) · <a style="color:#0D4F5E;font-weight:600;" href="' + location.origin + '/mod/feedback/analysis.php?id=' + encodeURIComponent(feedbackCmid) + '">Se svar i Moodle ↗</a></p>'
          : '';

        root.innerHTML =
          '<div class="tb-inner">' +
            '<div class="tb-head">' +
              '<p class="tb-eyebrow">Trivselsbarometer · Uge ' + week + '</p>' +
              '<button type="button" class="tb-close" aria-label="Luk">&times;</button>' +
            '</div>' +
            '<div class="tb-thanks-row">' +
              '<p class="tb-thanks-txt">Tak for dit svar ✓</p>' +
              '<span class="tb-badge" style="--tb-accent:' + chosen.accent + ';--tb-tint:' + chosen.tint + '">' +
                chosen.label +
              '</span>' +
            '</div>' +
            teacherHint +
            '<label class="tb-label" for="tb-comment-input">Vil du skrive en kort anonym kommentar til ugen? (valgfrit)</label>' +
            '<textarea id="tb-comment-input" class="tb-textarea" maxlength="500" placeholder="Fx hvad der fungerede godt, eller hvor du sad fast..."></textarea>' +
            '<div class="tb-actions">' +
              '<button type="button" class="tb-btn-primary" data-action="submit">Færdig</button>' +
            '</div>' +
          '</div>' +
          '<div class="tb-progress-track"><div class="tb-progress-bar"></div></div>';

        var bar = root.querySelector(".tb-progress-bar");
        var textarea = root.querySelector("#tb-comment-input");
        var submitBtn = root.querySelector('[data-action="submit"]');
        var closeBtn = root.querySelector(".tb-close");
        var paused = false;

        function pauseAutoClose() {
          if (paused) return;
          paused = true;
          if (activeTimer) {
            clearTimeout(activeTimer);
            activeTimer = null;
          }
          var track = root.querySelector(".tb-progress-track");
          if (track) track.style.opacity = "0";
        }

        requestAnimationFrame(function () {
          bar.style.transition = "transform " + AUTO_CLOSE_MS + "ms linear";
          bar.style.transform = "scaleX(0)";
        });
        activeTimer = setTimeout(function () {
          if (!paused) closeCard();
        }, AUTO_CLOSE_MS);

        textarea.addEventListener("focus", pauseAutoClose);
        textarea.addEventListener("input", function () {
          pauseAutoClose();
          var v = textarea.value.trim();
          if (onCommentChange) onCommentChange(v);
          submitBtn.textContent = v.length > 0 ? "Send" : "Færdig";
        });
        textarea.addEventListener("keydown", function (ev) {
          if ((ev.metaKey || ev.ctrlKey) && ev.key === "Enter") {
            submitBtn.click();
          }
        });

        closeBtn.addEventListener("click", function () { closeCard(); });

        submitBtn.addEventListener("click", function () {
          var text = textarea.value.trim();
          if (onCommentChange) onCommentChange(text);
          if (!text) {
            closeCard();
            return;
          }
          pauseAutoClose();
          submitBtn.disabled = true;
          submitBtn.textContent = "Gemmer...";

          if (feedbackCmid && onMoodleSend) {
            Promise.resolve(onMoodleSend()).then(function () {
              onEvent({ type: "comment", week: week, score: chosen.score, comment: text });
              root.querySelector(".tb-inner").innerHTML =
                '<div class="tb-head"><p class="tb-eyebrow">Trivselsbarometer · Uge ' + week + '</p></div>' +
                '<p class="tb-thanks-txt" style="margin:4px 0 4px;color:#0D7A5F;">Kommentar gemt ✓</p>' +
                '<p style="margin:0;font-size:13px;color:#525252;">Tak fordi du deler, hvordan ugen har været.</p>';
              activeTimer = setTimeout(function () { closeCard(); }, 1100);
            });
            return;
          }

          Promise.resolve(votePromise).then(function (res) {
            var rec = voteRecord || res;
            if (!rec || !rec.id || !rec.editToken) {
              closeCard();
              return;
            }
            return postJson(apiUrl, {
              action: "comment",
              course: course,
              week: week,
              id: rec.id,
              editToken: rec.editToken,
              comment: text,
            }).then(function () {
              onEvent({ type: "comment", week: week, score: chosen.score, comment: text });
              root.querySelector(".tb-inner").innerHTML =
                '<div class="tb-head"><p class="tb-eyebrow">Trivselsbarometer · Uge ' + week + '</p></div>' +
                '<p class="tb-thanks-txt" style="margin:4px 0 4px;color:#0D7A5F;">Kommentar gemt ✓</p>' +
                '<p style="margin:0;font-size:13px;color:#525252;">Tak fordi du deler, hvordan ugen har været.</p>';
              activeTimer = setTimeout(function () { closeCard(); }, 1100);
            });
          }).catch(function () {
            closeCard();
          });
        });
      }

      renderStep1();
      document.body.appendChild(root);

      setTimeout(function () {
        if (root.parentNode) root.classList.add("tb-open");
      }, delay);
    });
  }

  window.TrivselBarometer = {
    open: mountWidget,
    reset: clearHandled,
    close: destroyActive,
  };

  var currentScript = document.currentScript || (function () {
    var list = document.querySelectorAll('script[src*="trivsel.js"]');
    return list[list.length - 1] || null;
  })();

  if (currentScript && currentScript.getAttribute("data-week")) {
    var cfg = {
      course: currentScript.getAttribute("data-course") || "f27",
      week: currentScript.getAttribute("data-week"),
      feedbackCmid: currentScript.getAttribute("data-feedback-cmid") || "",
      api: currentScript.getAttribute("data-api") || DEFAULT_API,
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () { mountWidget(cfg); });
    } else {
      mountWidget(cfg);
    }
  }
})();
