#!/usr/bin/env python3
"""Læg F27-quizstilen ind i Moodle igen.

Kurset er Finansøkonom online 1. semester F27 (kursus 64) på
online.cphbusiness.dk. Der ligger ingen Moodle-temafiler i dette repo,
og en underviser kan ikke gemme Additional HTML eller et child theme.
Stilen overlever derfor som indhold i de fire metodequizzer:

  10397 Aktivitet 1 Metode
  10398 Aktivitet 2 Metode
  10399 Aktivitet 3 Metode
  10400 Aktivitet 4 Metode

Scriptet læser f27/quiz/metode.js og poster intro-HTML plus scriptet
til course/modedit.php via den Moodle-fane, der allerede er åben i Chrome.
Det skifter ikke fane og åbner ikke login.

Kør fra repo-roden, mens Chrome har en side på online.cphbusiness.dk:

    python3 f27/quiz/genindsaet.py
"""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
JS_PATH = Path(__file__).resolve().parent / "metode.js"
COURSE = "64"
CMIDS = ("10397", "10398", "10399", "10400")
MOODLE = "https://online.cphbusiness.dk"
RUNNER = Path("/tmp/f27-moodle-intro.js")

INTRO = """<div class="f27q"><p class="f27q-kicker">Uge 6 · Aktivitet {n}</p>
<h3>Lær om metode</h3>
<p>Quizzen handler om, hvordan du skriver et projekt, så forside, problem, metode og kilder hænger sammen.</p>
<ol class="f27q-program">
<li><span>1</span>Læs <a href="https://s.tepedu.com/kapitel/32" target="_blank" rel="noopener">statistikbogen kapitel 32</a>.</li>
<li><span>2</span>Besvar spørgsmålene — du får svar og forklaring med det samme.</li>
<li><span>3</span>Til sidst ser du dit svar, om det var rigtigt, og forklaringen.</li>
</ol></div>
<!-- f27-quiz-style -->
<script>
{js}
</script>
"""

APPLESCRIPT = r'''
set js to do shell script "cat /tmp/f27-moodle-intro.js"
tell application "Google Chrome"
  repeat with w in windows
    repeat with t in tabs of w
      if URL of t contains "online.cphbusiness.dk" and URL of t does not contain "login" then
        return execute t javascript js
      end if
    end repeat
  end repeat
  return "NO_TAB"
end tell
'''


def intro_for(n: int, js: str) -> str:
    return INTRO.format(n=n, js=js)


def runner(payload: dict[str, str]) -> str:
    data = json.dumps(payload, ensure_ascii=False)
    cmids = json.dumps(list(CMIDS))
    return f"""(function () {{
  var PAYLOAD = {data};
  var CMIDS = {cmids};
  function get(url) {{
    var x = new XMLHttpRequest();
    x.open("GET", url, false);
    x.send();
    return x.responseText;
  }}
  function one(cmid) {{
    var html = get("{MOODLE}/course/modedit.php?update=" + cmid + "&return=1");
    var d = new DOMParser().parseFromString(html, "text/html");
    var form = d.querySelector("form.mform");
    if (!form) {{
      var main = d.querySelector("#region-main");
      return {{ cmid: cmid, err: (main ? main.innerText : "noform").replace(/\\s+/g, " ").slice(0, 180) }};
    }}
    var course = (form.querySelector('[name="course"]') || {{}}).value || "";
    if (course !== "{COURSE}") return {{ cmid: cmid, err: "forkert kursus " + course }};
    var fd = new FormData(form);
    fd.set("introeditor[text]", PAYLOAD[cmid]);
    fd.set("introeditor[format]", "1");
    fd.set("visible", "1");
    fd.set("preferredbehaviour", "immediatefeedback");
    fd.set("questionsperpage", "0");
    fd.append("submitbutton", "Gem og vis");
    var x = new XMLHttpRequest();
    x.open("POST", "{MOODLE}/course/modedit.php", false);
    x.send(fd);
    var back = get("{MOODLE}/course/modedit.php?update=" + cmid + "&return=1");
    var bd = new DOMParser().parseFromString(back, "text/html");
    var saved = (bd.querySelector('textarea[name="introeditor[text]"]') || {{}}).value || "";
    return {{
      cmid: cmid,
      status: x.status,
      visible: (bd.querySelector('[name="visible"]') || {{}}).value || "",
      program: saved.indexOf("f27q-program") >= 0,
      script: saved.indexOf("__f27Metode") >= 0,
      grade: (bd.querySelector('[name="grademethod"]') || {{}}).value || ""
    }};
  }}
  return JSON.stringify(CMIDS.map(one));
}})()
"""


def main() -> int:
    js = JS_PATH.read_text(encoding="utf-8")
    if "</script>" in js.lower():
        print("metode.js indeholder </script> og kan ikke lægges i introen.", file=sys.stderr)
        return 1
    payload = {cmid: intro_for(n, js) for n, cmid in enumerate(CMIDS, 1)}
    RUNNER.write_text(runner(payload), encoding="utf-8")
    result = subprocess.run(
        ["osascript", "-e", APPLESCRIPT],
        check=False,
        capture_output=True,
        text=True,
    )
    out = (result.stdout or "").strip()
    err = (result.stderr or "").strip()
    if result.returncode != 0:
        print(err or out or "osascript fejlede", file=sys.stderr)
        return result.returncode
    print(out)
    if out == "NO_TAB":
        print("Åbn online.cphbusiness.dk i Chrome og kør scriptet igen.", file=sys.stderr)
        return 2
    try:
        rows = json.loads(out)
    except json.JSONDecodeError:
        print("Svar fra Moodle kunne ikke læses.", file=sys.stderr)
        return 1
    ok = all(
        row.get("status") == 200
        and row.get("program")
        and row.get("script")
        and row.get("grade") == "1"
        and row.get("visible") == "1"
        for row in rows
    )
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
