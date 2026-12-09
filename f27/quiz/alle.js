(function () {
  if (window.__f27QuizBoot) return;
  window.__f27QuizBoot = 1;
  var body = document.body;
  if (!body || (body.className || "").indexOf("course-64") < 0) return;
  if (location.pathname.indexOf("/mod/quiz/") === -1) return;
  var cmid = "";

  var WAIT = 2800;
  var hops = 0;
  var finishTries = 0;
  var timer = 0;
  var focusIndex = -1;
  var attemptDoc = null;
  var picks = {};
  var picksPage = null;

  var css = [
    ".f27q,.f27q *,#f27q-host,#f27q-host *{border-radius:0!important;box-sizing:border-box}",
    "body.path-mod-quiz.course-64,body.path-mod-quiz.course-64 #page,body.path-mod-quiz.course-64 #region-main,body.path-mod-quiz.course-64 #page-header{background:#fff!important}",
    "body.path-mod-quiz.course-64 #page-header h1{font-family:'Space Grotesk',sans-serif!important;font-weight:500!important;letter-spacing:-.02em!important;color:#222!important}",
    "body.path-mod-quiz.course-64 .main-inner{max-width:none!important}",
    "body#page-mod-quiz-view.course-64 .quizinfo,body#page-mod-quiz-view.course-64 .quizattempt,body#page-mod-quiz-view.course-64 table.quizattemptsummary,body#page-mod-quiz-view.course-64 .quizattemptcounts{display:none!important}",
    "body#page-mod-quiz-view.course-64 #region-main{max-width:none!important;width:100%}",
    "body#page-mod-quiz-view.course-64 .activity-details,body#page-mod-quiz-view.course-64 .activity-description{background:transparent!important;background-color:transparent!important;border:none!important;border-radius:0!important;box-shadow:none!important;padding:0!important;min-height:0!important}",
    "body#page-mod-quiz-view.course-64 .activity-details{margin:22px 0 18px!important;border-top:1px solid #222!important}",
    "body#page-mod-quiz-view.course-64 .quizstartbuttondiv .btn,body.path-mod-quiz.course-64 .btn{background:#fff!important;color:#888!important;border:none!important;border-radius:0!important;font-family:'IBM Plex Mono',ui-monospace,monospace!important;font-weight:400!important;font-size:16px!important;padding:14px 22px!important;box-shadow:0 2px 8px rgba(0,0,0,.1)!important}",
    "body#page-mod-quiz-view.course-64 .quizstartbuttondiv .btn:hover,body.path-mod-quiz.course-64 .btn:hover{color:#222!important;background:#fff!important;transform:translateY(-2px);box-shadow:0 8px 25px rgba(0,0,0,.2)!important}",
    "body.f27q-live .quizstartbuttondiv{display:none!important}",
    "body.path-mod-quiz.course-64 .activity-navigation a,body.path-mod-quiz.course-64 a.navigation-previous,body.path-mod-quiz.course-64 a.navigation-next,body.path-mod-quiz.course-64 a.f27q-nav,body.path-mod-quiz.course-64 button.f27q-nav{display:inline-block!important;background:#fff!important;color:#888!important;border:none!important;border-radius:0!important;font-family:'IBM Plex Mono',ui-monospace,monospace!important;font-weight:400!important;font-size:16px!important;line-height:1.3!important;padding:14px 22px!important;box-shadow:0 2px 8px rgba(0,0,0,.1)!important;text-decoration:none!important}",
    "body.path-mod-quiz.course-64 .activity-navigation a:hover,body.path-mod-quiz.course-64 a.navigation-previous:hover,body.path-mod-quiz.course-64 a.navigation-next:hover,body.path-mod-quiz.course-64 a.f27q-nav:hover,body.path-mod-quiz.course-64 button.f27q-nav:hover{color:#222!important;background:#fff!important;transform:translateY(-2px);box-shadow:0 8px 25px rgba(0,0,0,.2)!important}",
    "body.path-mod-quiz.course-64 select#jump-to-activity{position:absolute!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important}",
    "body.path-mod-quiz.course-64 .activity-navigation,body.path-mod-quiz.course-64 .urlselect{overflow:visible!important}",
    "body.path-mod-quiz.course-64 .urlselect{position:relative;flex:1 1 280px}",
    ".f27q-jump{position:relative;width:100%;min-width:240px}",
    ".f27q-jump-btn{appearance:none;width:100%;text-align:left;background:#fff;color:#555;border:none;border-radius:0;box-shadow:0 2px 8px rgba(0,0,0,.1);font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:16px;font-weight:400;padding:12px 40px 12px 16px;cursor:pointer;position:relative}",
    ".f27q-jump-btn::after{content:'';position:absolute;right:16px;top:50%;width:7px;height:7px;border-right:1.5px solid #888;border-bottom:1.5px solid #888;transform:translateY(-70%) rotate(45deg)}",
    ".f27q-jump-btn[aria-expanded='true']::after{transform:translateY(-20%) rotate(225deg)}",
    ".f27q-jump-btn:hover{color:#222;transform:translateY(-2px);box-shadow:0 8px 25px rgba(0,0,0,.2)}",
    ".f27q-jump-list{position:absolute;z-index:30;left:0;right:0;top:calc(100% + 6px);background:#fff;border:none;border-radius:0;box-shadow:0 8px 25px rgba(0,0,0,.12);padding:6px 0;max-height:320px;overflow:auto}",
    ".f27q-jump-item{appearance:none;display:block;width:100%;text-align:left;background:#fff;color:#222;border:none;border-radius:0;box-shadow:none;font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:15px;line-height:1.4;padding:10px 16px;cursor:pointer}",
    ".f27q-jump-item:hover{background:#f7f7f7;color:#222}",
    "body.path-mod-quiz.course-64 .drawer-primary,body.path-mod-quiz.course-64 .drawercontent,body.path-mod-quiz.course-64 .courseindex{background:#fff!important}",
    "body.path-mod-quiz.course-64 .courseindex-item,body.path-mod-quiz.course-64 .courseindex-link,body.path-mod-quiz.course-64 .courseindex-section-title{font-family:'IBM Plex Mono',ui-monospace,monospace!important;border-radius:0!important}",
    "body.path-mod-quiz.course-64 .courseindex-link{color:#555!important;background:transparent!important}",
    "body.path-mod-quiz.course-64 .courseindex-link:hover{color:#222!important}",
    "body.path-mod-quiz.course-64 .courseindex-item.pageitem,body.path-mod-quiz.course-64 .courseindex-item.pageitem .courseindex-link{background:#fff!important;color:#222!important;box-shadow:0 2px 8px rgba(0,0,0,.1)!important;border-radius:0!important}",
    "body#page-mod-quiz-attempt.course-64 #mod_quiz_navblock,body#page-mod-quiz-attempt.course-64 .que .info,body#page-mod-quiz-attempt.course-64 .que .editquestion,body#page-mod-quiz-attempt.course-64 .submitbtns,body#page-mod-quiz-attempt.course-64 .im-controls{display:none!important}",
    "body#page-mod-quiz-view.course-64 #intro,body#page-mod-quiz-view.course-64 .activity-header,body#page-mod-quiz-view.course-64 .activity-information,body#page-mod-quiz-view.course-64 .activity-details,body#page-mod-quiz-view.course-64 .no-overflow,body#page-mod-quiz-view.course-64 .quizstartbuttondiv{max-width:none!important;width:100%!important}",
    ".f27q{background:#fff;color:#222;width:100%;max-width:none;padding:22px 8px 8px;border:none;font-family:'IBM Plex Mono',monospace}",
    ".f27q-kicker{margin:0 0 8px;font-family:'IBM Plex Mono',monospace;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#888}",
    ".f27q h3{font-family:'Space Grotesk',sans-serif;font-size:clamp(32px,4vw,48px);font-weight:500;letter-spacing:-.02em;line-height:1.15;margin:0 0 12px;color:#222}",
    ".f27q p{font-family:'IBM Plex Mono',monospace;font-size:16px;font-weight:300;line-height:1.6;margin:0 0 12px;color:#555}",
    ".f27q-program{list-style:none;margin:0 0 8px;padding:0}",
    ".f27q-program li{font-family:'IBM Plex Mono',monospace;font-size:16px;line-height:1.5;color:#222;padding:10px 0;border-top:1px solid #eee}",
    ".f27q-program span{color:#888;margin-right:8px}",
    ".f27q a{color:#555}",
    ".f27q-cursor,#f27q-host .f27q-cursor{display:inline-block;width:2px;height:.9em;background:currentColor;margin-left:2px;animation:f27q-blink .7s infinite;vertical-align:-.05em}",
    "@keyframes f27q-blink{0%,100%{opacity:1}50%{opacity:0}}",
    "body.f27q-live .activity-header,body.f27q-live .quizinfo,body.f27q-live .quizattempt,body.f27q-live #responseform,body.f27q-live .submitbtns,body.f27q-live #mod_quiz_navblock,body.f27q-live .que .info{display:none!important}",
    "#f27q-host{max-width:none;width:100%;margin:0 0 28px;color:#222;font-family:'IBM Plex Mono',monospace}",
    "#f27q-host .f27q-sheet{background:#fff;border:none;border-top:1px solid #222;padding:28px 8px 24px;width:100%}",
    "#f27q-host .f27q-sum{display:grid;gap:22px;margin-top:8px}",
    "#f27q-host .f27q-row{border-top:1px solid #eee;padding-top:16px}",
    "#f27q-host .f27q-row h3{font-family:'Space Grotesk',sans-serif;font-weight:500;font-size:clamp(22px,3vw,28px);letter-spacing:-.02em;line-height:1.2;margin:0 0 8px;color:#222}",
    "#f27q-host .f27q-row p{font-family:'IBM Plex Mono',monospace;font-size:15px;line-height:1.5;color:#555;margin:0 0 8px}",
    "#f27q-host h2{margin:0 0 16px;font-family:'Space Grotesk',sans-serif;font-size:clamp(32px,4vw,48px);font-weight:500;letter-spacing:-.02em;line-height:1.15;color:#222;min-height:1.2em}",
    "#f27q-host .f27q-opt,#f27q-host .f27q-go{transition:transform .3s ease,box-shadow .3s ease,color .3s ease,border-color .3s ease}",
    "#f27q-host .f27q-opts{display:grid;gap:10px;margin-top:18px}",
    "#f27q-host .f27q-opt{appearance:none;width:100%;text-align:left;font-family:'IBM Plex Mono',monospace;font-size:16px;font-weight:400;line-height:1.5;color:#888;background:#fff;border:none;padding:14px 16px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.1)}",
    "#f27q-host .f27q-opt:hover:not(:disabled){transform:translateY(-2px);color:#222;box-shadow:0 8px 25px rgba(0,0,0,.2)}",
    "#f27q-host .f27q-opt.is-picked{color:#222;box-shadow:0 8px 25px rgba(0,0,0,.2)}",
    "#f27q-host .f27q-navrow{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:22px;width:100%}",
    "#f27q-host .f27q-navrow.f27q-nav-one{grid-template-columns:1fr}",
    "#f27q-host .f27q-nav{appearance:none;width:100%;text-align:center;cursor:pointer}",
    "#f27q-host .f27q-opt:disabled{cursor:default}",
    "#f27q-host .is-right{background:#fff;border-color:#1F7A45;color:#1F7A45}",
    "#f27q-host .is-wrong{background:#fff;border-color:#A33B32;color:#A33B32}",
    "#f27q-host .f27q-why{margin-top:16px;padding-top:14px;border-top:1px solid #eee;font-family:'IBM Plex Mono',monospace;color:#555}",
    "#f27q-host .f27q-verdict{font-weight:500;margin:0 0 6px}",
    "#f27q-host .is-ok{color:#1F7A45}",
    "#f27q-host .is-bad{color:#A33B32}",
    "#f27q-host .f27q-wait{height:2px;background:#eee;margin-top:14px}",
    "#f27q-host .f27q-wait span{display:block;height:2px;width:0;background:#222;animation:f27q-grow 2.8s linear forwards}",
    "@keyframes f27q-grow{to{width:100%}}",
    "#f27q-host .f27q-go{appearance:none;border:none;background:#fff;color:#888;font-family:'IBM Plex Mono',monospace;font-weight:400;font-size:16px;padding:14px 22px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.1)}",
    "#f27q-host .f27q-go:hover{transform:translateY(-2px);color:#222;box-shadow:0 8px 25px rgba(0,0,0,.2)}",
    "#f27q-host .f27q-fine{color:#888;font-size:14px}"
  ].join("\n");

  function loadFonts() {
    if (document.getElementById("f27q-fonts")) return;
    var link = document.createElement("link");
    link.id = "f27q-fonts";
    link.rel = "stylesheet";
    link.href = "https:" + "//" + "fonts.googleapis." + "com/" + "css2?family=IBM+Plex+Mono:wght@300;400;500&family=Space+Grotesk:wght@500;600&display=swap";
    document.head.appendChild(link);
  }

  function boot() {
    loadFonts();
    var style = document.createElement("style");
    style.setAttribute("data-f27q", "1");
    style.textContent = css;
    document.head.appendChild(style);
    stylePageNav();
    styleJump();
    if (document.body.id === "page-mod-quiz-view") {
      bindView();
      typeHeading(document.querySelector(".f27q h3"), 42);
    } else if (document.body.id === "page-mod-quiz-attempt") takeAttempt(document);
  }

  function styleJump() {
    var sel = document.querySelector("select#jump-to-activity");
    if (!sel || sel.getAttribute("data-f27q-jump") === "1") return;
    sel.setAttribute("data-f27q-jump", "1");
    var wrap = document.createElement("div");
    wrap.className = "f27q-jump";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "f27q-jump-btn";
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = "Spring til aktivitet";
    var list = document.createElement("div");
    list.className = "f27q-jump-list";
    list.hidden = true;
    Array.prototype.forEach.call(sel.options, function (option) {
      if (!option.value) return;
      var item = document.createElement("button");
      item.type = "button";
      item.className = "f27q-jump-item";
      item.textContent = option.text;
      item.addEventListener("click", function () {
        location.href = option.value;
      });
      list.appendChild(item);
    });
    function setOpen(open) {
      list.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    btn.addEventListener("click", function (event) {
      event.stopPropagation();
      setOpen(list.hidden);
    });
    document.addEventListener("click", function (event) {
      if (!wrap.contains(event.target)) setOpen(false);
    });
    wrap.appendChild(btn);
    wrap.appendChild(list);
    sel.insertAdjacentElement("afterend", wrap);
  }

  function stylePageNav() {
    document.querySelectorAll("a, button").forEach(function (el) {
      if (el.closest("#f27q-host")) return;
      var text = (el.textContent || el.value || "").replace(/\s+/g, " ").trim();
      if (el.id === "prev-activity-link" || el.id === "next-activity-link" || el.classList.contains("navigation-previous") || el.classList.contains("navigation-next") || /^(forrige|næste)\b/i.test(text)) {
        el.classList.add("f27q-nav");
      }
    });
  }

  function typeHeading(el, speed) {
    if (!el || el.getAttribute("data-typed") === "1") return;
    var text = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (!text) return;
    el.setAttribute("data-typed", "1");
    el.textContent = "";
    var cursor = document.createElement("span");
    cursor.className = "f27q-cursor";
    el.appendChild(cursor);
    var i = 0;
    function step() {
      if (i >= text.length) return;
      cursor.insertAdjacentText("beforebegin", text.charAt(i));
      i += 1;
      window.setTimeout(step, speed);
    }
    step();
  }

  function host() {
    var node = document.getElementById("f27q-host");
    if (!node) {
      node = document.createElement("div");
      node.id = "f27q-host";
      var main = document.querySelector("#region-main") || document.body;
      main.insertBefore(node, main.firstChild);
    }
    return node;
  }

  function hideAttemptChrome() {
    document.querySelectorAll("h2, h3, h4").forEach(function (heading) {
      if (/dine forsøg/i.test(heading.textContent || "")) heading.style.display = "none";
    });
  }

  function placeIntro() {
    var intro = document.querySelector(".f27q");
    if (!intro) return;
    var box = host();
    if (intro.parentElement !== box) box.appendChild(intro);
  }

  function bindView() {
    hideAttemptChrome();
    placeIntro();
    var button = document.querySelector(".quizstartbuttondiv button, .quizstartbuttondiv input[type=submit]");
    if (button) {
      var label = (button.textContent || button.value || "").replace(/\s+/g, " ").trim();
      var nextLabel = /fortsæt/i.test(label) ? "Fortsæt" : "Start";
      if (button.tagName === "INPUT") button.value = nextLabel;
      else button.textContent = nextLabel;
    }
    var form = document.querySelector(".quizstartbuttondiv form");
    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        document.body.classList.add("f27q-live");
        paintWaiting("Starter");
        post(form.getAttribute("action"), new FormData(form)).then(openAttempt).catch(fail);
      });
    }
    document.querySelectorAll("a[href*='attempt.php']").forEach(function (link) {
      if (!link.closest(".quizstartbuttondiv, .continuebutton, .quizattempt, .singlebutton")) return;
      link.addEventListener("click", function (event) {
        event.preventDefault();
        document.body.classList.add("f27q-live");
        paintWaiting("Fortsætter");
        getDoc(link.href).then(openAttempt).catch(fail);
      });
    });
  }

  function takeAttempt(doc) {
    if (!readAll(doc).length) return;
    document.body.classList.add("f27q-live");
    render(doc);
  }

  function openAttempt(res) {
    if (!res || !res.doc || !readAll(res.doc).length) {
      if (res && res.url) location.href = res.url;
      return;
    }
    document.body.classList.add("f27q-live");
    render(res.doc);
  }

  function parse(html) {
    return new DOMParser().parseFromString(html, "text/html");
  }

  function absUrl(action) {
    return new URL(action, location.href).href;
  }

  function post(action, fd) {
    hops += 1;
    if (hops > 80) return Promise.reject(new Error("For mange trin"));
    return fetch(absUrl(action), {
      method: "POST",
      body: fd,
      credentials: "same-origin",
      redirect: "follow"
    }).then(function (response) {
      return response.text().then(function (html) {
        return { url: response.url, html: html, doc: parse(html) };
      });
    });
  }

  function getDoc(url) {
    hops += 1;
    return fetch(url, { credentials: "same-origin", redirect: "follow" }).then(function (response) {
      return response.text().then(function (html) {
        return { url: response.url, html: html, doc: parse(html) };
      });
    });
  }

  function kind(doc) {
    if (!doc || !doc.body) return "other";
    var id = doc.body.id || "";
    if (id === "page-mod-quiz-review") return "review";
    if (id === "page-mod-quiz-summary") return "summary";
    if (doc.querySelector("#responseform .que")) return "attempt";
    var text = doc.body.innerText || "";
    if (/Indsend alle og afslut|Bekræft/i.test(text)) return "summary";
    if (/Gennemse|Resultat|Karakter/i.test(doc.title || "") && /forsøg/i.test(text)) return "review";
    return "other";
  }

  function pageKey(doc) {
    var el = doc && doc.querySelector('input[name="thispage"]');
    return el ? el.value : "x";
  }

  function hasNextPage(doc) {
    var form = doc && doc.querySelector("#responseform");
    if (!form) return false;
    var next = form.querySelector('input[name="next"], button[name="next"]');
    var nextpage = form.querySelector('input[name="nextpage"]');
    var thispage = form.querySelector('input[name="thispage"]');
    if (!next || !nextpage) return false;
    if (nextpage.value === "-1") return false;
    if (thispage && nextpage.value === thispage.value) return false;
    return true;
  }

  function hasPrevPage(doc) {
    var form = doc && doc.querySelector("#responseform");
    if (!form) return false;
    var prev = form.querySelector('input[name="previous"], button[name="previous"]');
    var thispage = form.querySelector('input[name="thispage"]');
    if (!prev) return false;
    if (thispage && thispage.value === "0") return false;
    return true;
  }

  function questionPosition(question) {
    var buttons = attemptDoc ? attemptDoc.querySelectorAll("#mod_quiz_navblock .qnbutton") : [];
    if (!buttons.length || buttons.length <= question.total) {
      return { n: question.index + 1, total: question.total };
    }
    var current = 0;
    for (var i = 0; i < buttons.length; i++) {
      if (/thispage/.test(buttons[i].className || "")) { current = i; break; }
    }
    return { n: current + question.index + 1, total: buttons.length };
  }

  function saveAndTurn(which) {
    var form = attemptDoc && attemptDoc.querySelector("#responseform");
    if (!form) return fail();
    var btn = form.querySelector('[name="' + which + '"]');
    if (!btn) return fail();
    paintWaiting(which === "previous" ? "Forrige" : "Næste");
    var fd = new FormData(form);
    fd.append(btn.name, btn.value);
    post(form.getAttribute("action"), fd).then(function (res) {
      render(res.doc);
    }).catch(fail);
  }

  function render(doc) {
    window.clearTimeout(timer);
    attemptDoc = doc;
    var page = kind(doc);
    if (page === "review") return showSummary(doc);
    if (page === "summary") return sendFinish(doc);
    if (page !== "attempt") return fail(doc);
    var key = pageKey(doc);
    if (picksPage !== key) {
      picks = {};
      picksPage = key;
    }
    var list = readAll(doc);
    if (!list.length) return fail(doc);
    var open = nextUnpicked(list);
    if (!open) return submitAll(doc);
    paintQuestion(open);
  }

  function nextUnpicked(list) {
    for (var i = 0; i < list.length; i++) {
      if (graded(list[i].que)) continue;
      if (picks[list[i].index] == null) return list[i];
    }
    return null;
  }

  function readAll(doc) {
    var form = doc.querySelector("#responseform");
    if (!form) return [];
    var nodes = form.querySelectorAll(".que");
    var list = [];
    nodes.forEach(function (que, index) {
      if (que.classList.contains("description")) return;
      var inputs = que.querySelectorAll(".answer input[type=radio], .answer input[type=checkbox]");
      if (!inputs.length) return;
      var options = [];
      var states = [];
      inputs.forEach(function (input) {
        options.push(optionText(input));
        states.push(rowState(input, que));
      });
      list.push({
        que: que,
        form: form,
        options: options,
        states: states,
        index: list.length,
        total: 0,
        check: que.querySelector('input[type="submit"][name$="_-submit"], button[type="submit"][name$="_-submit"]')
      });
    });
    list.forEach(function (item) { item.total = list.length; });
    return list;
  }

  function optionText(input) {
    var labelId = input.getAttribute("aria-labelledby");
    var node = labelId ? input.ownerDocument.getElementById(labelId) : null;
    if (!node && input.id) node = input.ownerDocument.querySelector('label[for="' + cssEscape(input.id) + '"]');
    if (!node && input.parentElement && input.parentElement.tagName === "LABEL") node = input.parentElement;
    var text = node ? node.textContent.replace(/\s+/g, " ").trim() : "";
    return text.replace(/^[a-z]\.\s+/i, "");
  }

  function rowState(input, que) {
    var node = input.parentElement;
    var guard = 0;
    while (node && node !== que && guard < 5 && !node.classList.contains("answer")) {
      if (/(^|\s)(correct|incorrect|partiallycorrect)(\s|$)/.test(node.className || "")) return node.className;
      node = node.parentElement;
      guard += 1;
    }
    return "";
  }

  function cssEscape(value) {
    if (window.CSS && CSS.escape) return CSS.escape(value);
    return String(value).replace(/"/g, '\\"');
  }

  function graded(que) {
    return que.classList.contains("correct") || que.classList.contains("incorrect") || que.classList.contains("partiallycorrect");
  }

  function feedbackText(que) {
    var parts = [];
    que.querySelectorAll(".specificfeedback, .generalfeedback, .rightanswer").forEach(function (node) {
      var text = node.textContent.replace(/\s+/g, " ").trim();
      text = text.replace(/^(Feedback|Explanation|Forklaring)\s*:?\s*/i, "");
      if (!text || parts.indexOf(text) !== -1) return;
      parts.push(text);
    });
    return parts.join(" ");
  }

  function tone(state) {
    if (/(^|\s)incorrect(\s|$)/.test(state || "")) return " is-wrong";
    if (/(^|\s)(correct|partiallycorrect)(\s|$)/.test(state || "")) return " is-right";
    return "";
  }

  function paintQuestion(question) {
    var que = question.que;
    var picked = picks[question.index];
    var buttons = question.options.map(function (text, index) {
      var cls = "f27q-opt" + (picked === index ? " is-picked" : "");
      return '<button type="button" class="' + cls + '" data-n="' + index + '">' + escapeHtml(text) + "</button>";
    }).join("");
    var last = question.index >= question.total - 1 && !hasNextPage(attemptDoc);
    var prev = (question.index > 0 || hasPrevPage(attemptDoc))
      ? '<button type="button" class="f27q-nav" id="f27q-prev">Forrige spørgsmål</button>'
      : "";
    var navClass = prev ? "f27q-navrow" : "f27q-navrow f27q-nav-one";
    var pos = questionPosition(question);
    var kicker = "Spørgsmål " + pos.n + " af " + pos.total;
    host().innerHTML =
      '<article class="f27q-sheet">' +
        '<p class="f27q-kicker">' + escapeHtml(kicker) + "</p>" +
        "<h2>" + escapeHtml(plain(que.querySelector(".qtext"))) + "</h2>" +
        '<div class="f27q-opts">' + buttons + "</div>" +
        '<div class="' + navClass + '">' + prev +
          '<button type="button" class="f27q-nav" id="f27q-next">' + (last ? "Se resultatet" : "Næste spørgsmål") + "</button>" +
        "</div>" +
      "</article>";
    host().querySelectorAll(".f27q-opt").forEach(function (button) {
      button.addEventListener("click", function () {
        choose(question, Number(button.getAttribute("data-n")));
      });
    });
    var nextButton = document.getElementById("f27q-next");
    if (nextButton) nextButton.addEventListener("click", function () { goNext(question); });
    var prevButton = document.getElementById("f27q-prev");
    if (prevButton) prevButton.addEventListener("click", function () { goPrev(question); });
  }

  function choose(question, index) {
    var inputs = question.que.querySelectorAll(".answer input[type=radio], .answer input[type=checkbox]");
    var input = inputs[index];
    if (!input) return;
    picks[question.index] = index;
    input.checked = true;
    host().querySelectorAll(".f27q-opt").forEach(function (button) {
      button.classList.toggle("is-picked", Number(button.getAttribute("data-n")) === index);
    });
  }

  function questionList() {
    return readAll(attemptDoc);
  }

  function goNext(question) {
    if (picks[question.index] == null) return;
    var list = questionList();
    var next = list[question.index + 1];
    if (next) return paintQuestion(next);
    if (hasNextPage(attemptDoc)) return saveAndTurn("next");
    return submitAll(attemptDoc);
  }

  function goPrev(question) {
    var list = questionList();
    var prev = list[question.index - 1];
    if (prev) return paintQuestion(prev);
    if (hasPrevPage(attemptDoc)) return saveAndTurn("previous");
  }

  function submitAll(doc) {
    paintWaiting("Gemmer svarene");
    var list = readAll(doc);
    var pending = null;
    for (var i = 0; i < list.length; i++) {
      if (!graded(list[i].que)) { pending = list[i]; break; }
    }
    if (!pending) return postNext(list[0].form);
    var pick = picks[pending.index];
    var inputs = pending.que.querySelectorAll(".answer input[type=radio], .answer input[type=checkbox]");
    if (pick != null && inputs[pick]) inputs[pick].checked = true;
    if (!pending.check) return postNext(pending.form);
    var fd = new FormData(pending.form);
    fd.append(pending.check.name, pending.check.value);
    post(pending.form.getAttribute("action"), fd).then(function (res) {
      attemptDoc = res.doc;
      if (kind(res.doc) !== "attempt") return render(res.doc);
      submitAll(res.doc);
    }).catch(fail);
  }

  function postNext(form) {
    var next = form.querySelector('input[name="next"], button[name="next"]');
    var fd = new FormData(form);
    if (next) fd.append(next.name, next.value);
    paintWaiting("Videre");
    post(form.getAttribute("action"), fd).then(function (res) {
      render(res.doc);
    }).catch(fail);
  }

  function sendFinish(doc) {
    finishTries += 1;
    if (finishTries > 3) return showSummary(doc);
    var form = doc.querySelector("form[action*='processattempt'], form[action*='summary.php']");
    if (!form) return showSummary(doc);
    var fd = new FormData(form);
    fd.set("finishattempt", "1");
    fd.set("confirm", "1");
    var button = form.querySelector("button[type=submit], input[type=submit]");
    if (button && button.name) fd.append(button.name, button.value);
    paintWaiting("Sender forsøget");
    post(form.getAttribute("action") || location.href, fd).then(function (res) {
      if (kind(res.doc) === "review") return showSummary(res.doc);
      if (kind(res.doc) === "summary") return sendFinish(res.doc);
      showSummary(res.doc);
    }).catch(fail);
  }

  function chosenText(que) {
    var inputs = que.querySelectorAll(".answer input[type=radio], .answer input[type=checkbox]");
    var text = "";
    inputs.forEach(function (input) {
      if (input.checked) text = optionText(input);
    });
    if (text) return text;
    var wrong = que.querySelector(".answer .incorrect");
    if (wrong) {
      var wrongInput = wrong.querySelector("input");
      if (wrongInput) return optionText(wrongInput);
    }
    return "";
  }

  function reviewRows(doc) {
    var rows = [];
    if (!doc) return rows;
    doc.querySelectorAll(".que").forEach(function (que) {
      if (que.classList.contains("description")) return;
      var inputs = que.querySelectorAll(".answer input[type=radio], .answer input[type=checkbox]");
      if (!inputs.length) return;
      rows.push({
        q: plain(que.querySelector(".qtext")),
        chosen: chosenText(que),
        ok: que.classList.contains("correct") || que.classList.contains("partiallycorrect"),
        why: feedbackText(que)
      });
    });
    return rows;
  }

  function showSummary(doc) {
    window.clearTimeout(timer);
    var text = doc && doc.body ? doc.body.innerText.replace(/\s+/g, " ") : "";
    var grade = (text.match(/Karakter\s+[0-9]+(?:[.,][0-9]+)?(?:\s+ud af\s+[0-9]+(?:[.,][0-9]+)?)?/i) || [])[0] || "";
    var rows = reviewRows(doc);
    var right = 0;
    rows.forEach(function (row) { if (row.ok) right += 1; });
    var blocks = rows.map(function (row, index) {
      return '<section class="f27q-row">' +
        '<p class="f27q-kicker">Spørgsmål ' + (index + 1) + "</p>" +
        "<h3>" + escapeHtml(row.q || "Spørgsmål") + "</h3>" +
        '<p class="f27q-verdict ' + (row.ok ? "is-ok" : "is-bad") + '">' + (row.ok ? "Rigtigt" : "Ikke rigtigt") + "</p>" +
        "<p>Dit svar: " + escapeHtml(row.chosen || "Intet svar") + "</p>" +
        (row.why ? "<p>" + escapeHtml(row.why) + "</p>" : "") +
        "</section>";
    }).join("");
    var heading = rows.length ? (right + " af " + rows.length) : (grade || "Gemt i Moodle");
    host().innerHTML =
      '<article class="f27q-sheet">' +
        '<p class="f27q-kicker">Resultat</p>' +
        "<h2>" + escapeHtml(heading) + "</h2>" +
        (grade ? "<p>" + escapeHtml(grade) + ". Forsøget er gemt i Moodle.</p>" : "<p>Forsøget er gemt i Moodle.</p>") +
        '<div class="f27q-sum">' + blocks + "</div>" +
        '<button type="button" class="f27q-go" id="f27q-back">Tilbage</button>' +
      "</article>";
    document.getElementById("f27q-back").addEventListener("click", function () {
      location.href = "/mod/quiz/view.php?id=" + cmid;
    });
  }

  function paintWaiting(label) {
    host().innerHTML = '<article class="f27q-sheet"><p class="f27q-kicker">' + escapeHtml(label) + "</p><h2>Et øjeblik</h2></article>";
  }

  function fail(reason) {
    window.clearTimeout(timer);
    var message = reason && reason.message ? reason.message : "Quizzen svarede ikke, som den plejer.";
    host().innerHTML =
      '<article class="f27q-sheet"><p class="f27q-kicker">Quiz</p><h2>Prøv igen</h2><p>' +
      escapeHtml(message) + '</p><p class="f27q-fine"><a href="' + escapeHtml(location.pathname + location.search) + '">Genindlæs siden</a></p></article>';
  }

  function plain(node) {
    return node ? node.textContent.replace(/\s+/g, " ").trim() : "";
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function begin() {
    if (window.__f27Metode || window.__f27Quiz) return;
    window.__f27Quiz = 1;
    var fromBody = (body.className || "").match(/cmid-(\d+)/);
    var params = new URLSearchParams(location.search);
    cmid = (fromBody && fromBody[1]) || params.get("id") || params.get("cmid") || "";
    boot();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", begin);
  else begin();
})();
