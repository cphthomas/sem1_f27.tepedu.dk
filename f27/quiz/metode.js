(function () {
  if (window.__f27Metode) return;
  var body = document.body;
  if (!body) return;
  var fromBody = (body.className || "").match(/cmid-(10397|10398|10399|10400)/);
  var params = new URLSearchParams(location.search);
  var cmid = (fromBody && fromBody[1]) || params.get("id") || params.get("cmid") || "";
  if (cmid !== "10397" && cmid !== "10398" && cmid !== "10399" && cmid !== "10400") return;
  if (location.pathname.indexOf("/mod/quiz/") === -1) return;
  window.__f27Metode = 1;

  var WAIT = 2800;
  var hops = 0;
  var finishTries = 0;
  var timer = 0;
  var focusIndex = -1;
  var checking = false;
  var attemptDoc = null;
  var picks = {};

  var css = [
    ".f27q,.f27q *,#f27q-host,#f27q-host *{border-radius:0!important;box-sizing:border-box}",
    "body.path-mod-quiz.cmid-" + cmid + ",body.path-mod-quiz.cmid-" + cmid + " #page,body.path-mod-quiz.cmid-" + cmid + " #region-main,body.path-mod-quiz.cmid-" + cmid + " #page-header{background:#fff!important}",
    "body.path-mod-quiz.cmid-" + cmid + " #page-header h1{font-family:'Space Grotesk',sans-serif!important;font-weight:500!important;letter-spacing:-.02em!important;color:#222!important}",
    "body.path-mod-quiz.cmid-" + cmid + " .main-inner{max-width:none!important}",
    "body#page-mod-quiz-view.cmid-" + cmid + " .quizinfo,body#page-mod-quiz-view.cmid-" + cmid + " .quizattempt,body#page-mod-quiz-view.cmid-" + cmid + " table.quizattemptsummary,body#page-mod-quiz-view.cmid-" + cmid + " .quizattemptcounts{display:none!important}",
    "body#page-mod-quiz-view.cmid-" + cmid + " #region-main{max-width:none!important;width:100%}",
    "body#page-mod-quiz-view.cmid-" + cmid + " .activity-details,body#page-mod-quiz-view.cmid-" + cmid + " .activity-description{background:transparent!important;background-color:transparent!important;border:none!important;border-radius:0!important;box-shadow:none!important;padding:0!important;min-height:0!important}",
    "body#page-mod-quiz-view.cmid-" + cmid + " .activity-details{margin:22px 0 18px!important;border-top:1px solid #222!important}",
    "@keyframes f27q-breathe{0%,100%{box-shadow:0 4px 16px rgba(22,163,74,.22),0 0 0 0 rgba(34,197,94,0)}50%{box-shadow:0 6px 26px rgba(22,163,74,.46),0 0 22px 4px rgba(34,197,94,.36)}}",
    "body.path-mod-quiz.cmid-" + cmid + " .btn{background:#1A1A1A!important;color:#fff!important;border:1px solid #1A1A1A!important;border-radius:0!important;font-family:'IBM Plex Mono',ui-monospace,monospace!important;font-weight:500!important;font-size:16px!important;padding:15px 26px!important;box-shadow:0 2px 8px rgba(0,0,0,.12)!important;cursor:pointer!important}",
    "body.path-mod-quiz.cmid-" + cmid + " .btn:hover{color:#fff!important;background:#0D4F5E!important;border-color:#0D4F5E!important;transform:translateY(-2px);box-shadow:0 8px 25px rgba(0,0,0,.2)!important}",
    "body#page-mod-quiz-view.cmid-" + cmid + " #region-main .quizstartbuttondiv .btn{background:#16A34A!important;background-color:#16A34A!important;color:#FFFFFF!important;border:1px solid #16A34A!important;border-radius:0!important;min-height:54px!important;font-family:'IBM Plex Mono',ui-monospace,monospace!important;font-weight:500!important;font-size:16px!important;padding:15px 28px!important;box-shadow:0 6px 20px rgba(22,163,74,.26)!important;animation:f27q-breathe 3.2s ease-in-out infinite!important;cursor:pointer!important}",
    "body#page-mod-quiz-view.cmid-" + cmid + " #region-main .quizstartbuttondiv .btn:hover,body#page-mod-quiz-view.cmid-" + cmid + " #region-main .quizstartbuttondiv .btn:focus-visible{animation:none!important;color:#FFFFFF!important;background:#15803D!important;background-color:#15803D!important;border-color:#15803D!important;transform:translateY(-2px)!important;box-shadow:0 12px 30px rgba(21,128,61,.36)!important}",
    "@media(prefers-reduced-motion:reduce){body#page-mod-quiz-view.cmid-" + cmid + " #region-main .quizstartbuttondiv .btn{animation:none!important}}",
    "body.f27q-live .quizstartbuttondiv{display:none!important}",
    "body.path-mod-quiz.cmid-" + cmid + " .activity-navigation a,body.path-mod-quiz.cmid-" + cmid + " a.navigation-previous,body.path-mod-quiz.cmid-" + cmid + " a.navigation-next,body.path-mod-quiz.cmid-" + cmid + " a.f27q-nav,body.path-mod-quiz.cmid-" + cmid + " button.f27q-nav{display:inline-block!important;background:#fff!important;color:#1A1A1A!important;border:1px solid #D4DAE2!important;border-radius:0!important;font-family:'IBM Plex Mono',ui-monospace,monospace!important;font-weight:500!important;font-size:16px!important;line-height:1.3!important;padding:15px 24px!important;box-shadow:0 2px 8px rgba(0,0,0,.08)!important;text-decoration:none!important}",
    "body.path-mod-quiz.cmid-" + cmid + " .activity-navigation a:hover,body.path-mod-quiz.cmid-" + cmid + " a.navigation-previous:hover,body.path-mod-quiz.cmid-" + cmid + " a.navigation-next:hover,body.path-mod-quiz.cmid-" + cmid + " a.f27q-nav:hover,body.path-mod-quiz.cmid-" + cmid + " button.f27q-nav:hover{color:#1A1A1A!important;background:#F8FAFC!important;border-color:#1A1A1A!important;transform:translateY(-2px);box-shadow:0 8px 25px rgba(0,0,0,.16)!important}",
    "body.path-mod-quiz.cmid-" + cmid + " button#f27q-next{background:#1A1A1A!important;color:#fff!important;border-color:#1A1A1A!important}",
    "body.path-mod-quiz.cmid-" + cmid + " button#f27q-next:hover{background:#0D4F5E!important;border-color:#0D4F5E!important;color:#fff!important}",
    "body.path-mod-quiz.cmid-" + cmid + " button#f27q-next:disabled{opacity:.38!important;cursor:default!important;transform:none!important;box-shadow:none!important}",
    "body.path-mod-quiz.cmid-" + cmid + " select#jump-to-activity{position:absolute!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important}",
    "body.path-mod-quiz.cmid-" + cmid + " .activity-navigation,body.path-mod-quiz.cmid-" + cmid + " .urlselect{overflow:visible!important}",
    "body.path-mod-quiz.cmid-" + cmid + " .urlselect{position:relative;flex:1 1 280px}",
    ".f27q-jump{position:relative;width:100%;min-width:240px}",
    ".f27q-jump-btn{appearance:none;width:100%;text-align:left;background:#fff;color:#555;border:none;border-radius:0;box-shadow:0 2px 8px rgba(0,0,0,.1);font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:16px;font-weight:400;padding:12px 40px 12px 16px;cursor:pointer;position:relative}",
    ".f27q-jump-btn::after{content:'';position:absolute;right:16px;top:50%;width:7px;height:7px;border-right:1.5px solid #888;border-bottom:1.5px solid #888;transform:translateY(-70%) rotate(45deg)}",
    ".f27q-jump-btn[aria-expanded='true']::after{transform:translateY(-20%) rotate(225deg)}",
    ".f27q-jump-btn:hover{color:#222;transform:translateY(-2px);box-shadow:0 8px 25px rgba(0,0,0,.2)}",
    ".f27q-jump-list{position:absolute;z-index:30;left:0;right:0;top:calc(100% + 6px);background:#fff;border:none;border-radius:0;box-shadow:0 8px 25px rgba(0,0,0,.12);padding:6px 0;max-height:320px;overflow:auto}",
    ".f27q-jump-item{appearance:none;display:block;width:100%;text-align:left;background:#fff;color:#222;border:none;border-radius:0;box-shadow:none;font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:15px;line-height:1.4;padding:10px 16px;cursor:pointer}",
    ".f27q-jump-item:hover{background:#f7f7f7;color:#222}",
    "body.path-mod-quiz.cmid-" + cmid + " .drawer-primary,body.path-mod-quiz.cmid-" + cmid + " .drawercontent,body.path-mod-quiz.cmid-" + cmid + " .courseindex{background:#fff!important}",
    "body.path-mod-quiz.cmid-" + cmid + " .courseindex-item,body.path-mod-quiz.cmid-" + cmid + " .courseindex-link,body.path-mod-quiz.cmid-" + cmid + " .courseindex-section-title{font-family:'IBM Plex Mono',ui-monospace,monospace!important;border-radius:0!important}",
    "body.path-mod-quiz.cmid-" + cmid + " .courseindex-link{color:#555!important;background:transparent!important}",
    "body.path-mod-quiz.cmid-" + cmid + " .courseindex-link:hover{color:#222!important}",
    "body.path-mod-quiz.cmid-" + cmid + " .courseindex-item.pageitem,body.path-mod-quiz.cmid-" + cmid + " .courseindex-item.pageitem .courseindex-link{background:#fff!important;color:#222!important;box-shadow:0 2px 8px rgba(0,0,0,.1)!important;border-radius:0!important}",
    "body#page-mod-quiz-attempt.cmid-" + cmid + " #mod_quiz_navblock,body#page-mod-quiz-attempt.cmid-" + cmid + " .que .info,body#page-mod-quiz-attempt.cmid-" + cmid + " .que .editquestion,body#page-mod-quiz-attempt.cmid-" + cmid + " .submitbtns,body#page-mod-quiz-attempt.cmid-" + cmid + " .im-controls{display:none!important}",
    "body#page-mod-quiz-view.cmid-" + cmid + " #intro,body#page-mod-quiz-view.cmid-" + cmid + " .activity-header,body#page-mod-quiz-view.cmid-" + cmid + " .activity-information,body#page-mod-quiz-view.cmid-" + cmid + " .activity-details,body#page-mod-quiz-view.cmid-" + cmid + " .no-overflow,body#page-mod-quiz-view.cmid-" + cmid + " .quizstartbuttondiv{max-width:none!important;width:100%!important}",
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
    "#f27q-host .f27q-opts{display:grid;gap:12px;margin-top:20px}",
    "#f27q-host .f27q-opt{appearance:none;width:100%;text-align:left;font-family:'IBM Plex Mono',monospace;font-size:16px;font-weight:400;line-height:1.5;color:#1A1A1A;background:#fff;border:1px solid #D4DAE2;border-left:4px solid #D4DAE2;padding:16px 20px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.06)}",
    "#f27q-host .f27q-opt:hover:not(:disabled){transform:translateY(-2px);color:#1A1A1A;background:#F8FAFC;border-color:#1A1A1A;border-left-color:#0D4F5E;box-shadow:0 8px 22px rgba(0,0,0,.14)}",
    "#f27q-host .f27q-opt.is-picked{background:#1A1A1A;color:#fff;border-color:#1A1A1A;border-left-color:#16A34A;font-weight:500;box-shadow:0 8px 22px rgba(0,0,0,.2)}",
    "#f27q-host .f27q-navrow{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:22px;width:100%}",
    "#f27q-host .f27q-navrow.f27q-nav-one{grid-template-columns:1fr}",
    "#f27q-host .f27q-nav{appearance:none;width:100%;text-align:center;cursor:pointer}",
    "#f27q-host .f27q-opt:disabled{cursor:default}",
    "#f27q-host .f27q-opt.is-right{background:#ECFDF3;border-color:#16A34A;border-left:4px solid #16A34A;color:#14532D;font-weight:500}",
    "#f27q-host .f27q-opt.is-wrong{background:#FEF2F2;border-color:#DC2626;border-left:4px solid #DC2626;color:#7F1D1D;font-weight:500}",
    "#f27q-host .f27q-why{margin-top:18px;padding:16px 20px;border:1px solid #E2E8F0;border-left:4px solid #1E293B;background:#F8FAFC;font-family:'IBM Plex Mono',monospace;font-size:15px;line-height:1.55;color:#334155}",
    "#f27q-host .f27q-why.is-ok-box{border-left-color:#16A34A;background:#ECFDF3}",
    "#f27q-host .f27q-why.is-bad-box{border-left-color:#DC2626;background:#FEF2F2}",
    "#f27q-host .f27q-verdict{font-weight:600;margin:0 0 6px;font-size:15px}",
    "#f27q-host .is-ok{color:#15803D}",
    "#f27q-host .is-bad{color:#B91C1C}",
    "#f27q-host .f27q-checking{margin-top:14px;font-family:'IBM Plex Mono',monospace;font-size:14px;color:#475569}",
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
    } else if (document.body.id === "page-mod-quiz-attempt") {
      takeAttempt(document);
    } else if (document.body.id === "page-mod-quiz-summary") {
      document.body.classList.add("f27q-live");
      sendFinish(document);
    }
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
        post(form.getAttribute("action"), new FormData(form)).then(function (res) {
          render(res.doc);
        }).catch(fail);
      });
    }
    document.querySelectorAll("a[href*='attempt.php']").forEach(function (link) {
      if (!link.closest(".quizstartbuttondiv, .continuebutton, .quizattempt, .singlebutton")) return;
      link.addEventListener("click", function (event) {
        event.preventDefault();
        document.body.classList.add("f27q-live");
        paintWaiting("Fortsætter");
        getDoc(link.href).then(function (res) { render(res.doc); }).catch(fail);
      });
    });
  }

  function takeAttempt(doc) {
    document.body.classList.add("f27q-live");
    render(doc);
  }

  function parse(html) {
    return new DOMParser().parseFromString(html, "text/html");
  }

  function absUrl(action) {
    return new URL(action, location.href).href;
  }

  function post(action, fd) {
    hops += 1;
    if (hops > 200) return Promise.reject(new Error("For mange trin"));
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var abortTimer = ctrl ? window.setTimeout(function () { ctrl.abort(); }, 15000) : 0;
    return fetch(absUrl(action), {
      method: "POST",
      body: fd,
      credentials: "same-origin",
      redirect: "follow",
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (response) {
      if (abortTimer) window.clearTimeout(abortTimer);
      return response.text().then(function (html) {
        return { url: response.url, html: html, doc: parse(html) };
      });
    }, function (err) {
      if (abortTimer) window.clearTimeout(abortTimer);
      throw err;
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

  function render(doc) {
    window.clearTimeout(timer);
    attemptDoc = doc;
    var page = kind(doc);
    if (page === "review") return showSummary(doc);
    if (page === "summary") return sendFinish(doc);
    if (page !== "attempt") return fail(doc);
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
    var isGraded = graded(que);
    var picked = picks[question.index];
    var inputs = que.querySelectorAll(".answer input[type=radio], .answer input[type=checkbox]");
    if (picked == null) {
      inputs.forEach(function (inp, idx) { if (inp.checked) picked = idx; });
    }
    var buttons = question.options.map(function (text, index) {
      var cls = "f27q-opt";
      if (isGraded) {
        var t = tone(question.states[index]);
        if (t) cls += t;
        else if (picked === index) cls += que.classList.contains("incorrect") ? " is-wrong" : " is-right";
      } else if (picked === index) {
        cls += " is-picked";
      }
      var dis = isGraded ? " disabled" : "";
      return '<button type="button" class="' + cls + '" data-n="' + index + '"' + dis + '>' + escapeHtml(text) + "</button>";
    }).join("");
    var feedbackHtml = "";
    if (isGraded) {
      var ok = que.classList.contains("correct") || que.classList.contains("partiallycorrect");
      var why = feedbackText(que);
      feedbackHtml =
        '<div class="f27q-why ' + (ok ? "is-ok-box" : "is-bad-box") + '">' +
          '<p class="f27q-verdict ' + (ok ? "is-ok" : "is-bad") + '">' + (ok ? "Rigtigt" : "Ikke rigtigt") + "</p>" +
          (why ? "<p style=\"margin:0\">" + escapeHtml(why) + "</p>" : "") +
        "</div>";
    }
    var last = question.index >= question.total - 1;
    var prev = question.index > 0
      ? '<button type="button" class="f27q-nav" id="f27q-prev">Forrige spørgsmål</button>'
      : "";
    var navClass = prev ? "f27q-navrow" : "f27q-navrow f27q-nav-one";
    var kicker = "Spørgsmål " + (question.index + 1) + " af " + question.total;
    var canAdvance = isGraded || (!question.check && picked != null);
    host().innerHTML =
      '<article class="f27q-sheet">' +
        '<p class="f27q-kicker">' + escapeHtml(kicker) + "</p>" +
        "<h2>" + escapeHtml(plain(que.querySelector(".qtext"))) + "</h2>" +
        '<div class="f27q-opts">' + buttons + "</div>" +
        feedbackHtml +
        '<div id="f27q-status"></div>' +
        '<div class="' + navClass + '">' + prev +
          '<button type="button" class="f27q-nav" id="f27q-next"' + (canAdvance ? '' : ' disabled') + '>' + (last ? "Afslut & gem" : "Næste spørgsmål") + "</button>" +
        "</div>" +
      "</article>";
    if (!isGraded) {
      host().querySelectorAll(".f27q-opt").forEach(function (button) {
        button.addEventListener("click", function () {
          choose(question, Number(button.getAttribute("data-n")));
        });
      });
    }
    var nextButton = document.getElementById("f27q-next");
    if (nextButton) nextButton.addEventListener("click", function () { goNext(question); });
    var prevButton = document.getElementById("f27q-prev");
    if (prevButton) prevButton.addEventListener("click", function () { goPrev(question); });
  }

  function choose(question, index) {
    if (checking || graded(question.que)) return;
    var inputs = question.que.querySelectorAll(".answer input[type=radio], .answer input[type=checkbox]");
    var input = inputs[index];
    if (!input) return;
    picks[question.index] = index;
    input.checked = true;
    host().querySelectorAll(".f27q-opt").forEach(function (button) {
      button.classList.toggle("is-picked", Number(button.getAttribute("data-n")) === index);
    });
    if (!question.check) {
      var nextBtn = document.getElementById("f27q-next");
      if (nextBtn) nextBtn.disabled = false;
      return;
    }
    checking = true;
    host().querySelectorAll(".f27q-opt, #f27q-next, #f27q-prev").forEach(function (btn) { btn.disabled = true; });
    var status = document.getElementById("f27q-status");
    if (status) status.innerHTML = '<p class="f27q-checking">Tjekker svar…</p>';
    var fd = new FormData(question.form);
    fd.append(question.check.name, question.check.value);
    post(question.form.getAttribute("action"), fd).then(function (res) {
      checking = false;
      attemptDoc = res.doc;
      var page = kind(res.doc);
      if (page === "review") return showSummary(res.doc);
      if (page === "summary") return sendFinish(res.doc);
      var updated = readAll(res.doc)[question.index];
      if (updated) paintQuestion(updated);
      else render(res.doc);
    }).catch(function () {
      checking = false;
      host().querySelectorAll(".f27q-opt, #f27q-prev").forEach(function (btn) { btn.disabled = false; });
      if (status) status.innerHTML = '<p class="f27q-checking" style="color:#B91C1C">Forbindelsen svarede ikke — klik dit svar igen.</p>';
    });
  }

  function questionList() {
    return readAll(attemptDoc);
  }

  function goNext(question) {
    if (checking) return;
    if (!graded(question.que) && picks[question.index] == null) return;
    var list = questionList();
    var next = list[question.index + 1];
    if (!next) return submitAll(attemptDoc);
    paintQuestion(next);
  }

  function goPrev(question) {
    if (checking) return;
    var list = questionList();
    var prev = list[question.index - 1];
    if (prev) paintQuestion(prev);
  }

  function submitAll(doc) {
    paintWaiting("Gemmer svarene");
    var list = readAll(doc);
    if (!list.length) return showSummary(doc);
    var form = list[0].form;
    for (var i = 0; i < list.length; i++) {
      var pick = picks[list[i].index];
      var inputs = list[i].que.querySelectorAll(".answer input[type=radio], .answer input[type=checkbox]");
      if (pick != null && inputs[pick] && !inputs[pick].disabled) inputs[pick].checked = true;
    }
    var fd = new FormData(form);
    fd.set("finishattempt", "1");
    fd.set("next", "1");
    post(form.getAttribute("action"), fd).then(function (res) {
      attemptDoc = res.doc;
      var page = kind(res.doc);
      if (page === "review") return showSummary(res.doc);
      if (page === "summary") return sendFinish(res.doc);
      render(res.doc);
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
        (grade ? "<p>" + escapeHtml(grade) + ". Forsøget er gemt i Moodle. Bedømmelsen er højeste karakter.</p>" : "<p>Forsøget er gemt i Moodle. Bedømmelsen er højeste karakter.</p>") +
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

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
