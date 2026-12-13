(function () {
  if (window.__f27QuizBoot) return;
  window.__f27QuizBoot = 1;
  var body = document.body;
  if (!body || (body.className || "").indexOf("course-64") < 0) return;
  var isQuiz = location.pathname.indexOf("/mod/quiz/") !== -1;
  var isQuest = location.pathname.indexOf("/mod/questionnaire/") !== -1;
  if (!isQuiz && !isQuest) return;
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
    "body.path-mod-quiz.course-64 .btn{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:54px!important;background:#1A1A1A!important;color:#fff!important;border:1px solid #1A1A1A!important;border-radius:0!important;font-family:'IBM Plex Mono',ui-monospace,monospace!important;font-weight:500!important;font-size:16px!important;line-height:1.3!important;padding:15px 28px!important;box-shadow:0 2px 8px rgba(0,0,0,.12)!important;cursor:pointer!important}",
    "body.path-mod-quiz.course-64 .btn:hover{color:#fff!important;background:#0D4F5E!important;border-color:#0D4F5E!important;transform:translateY(-2px);box-shadow:0 8px 25px rgba(0,0,0,.2)!important}",
    "body#page-mod-quiz-view.course-64 #region-main .quizstartbuttondiv .btn{display:inline-flex!important;align-items:center!important;justify-content:center!important;background:#16A34A!important;background-color:#16A34A!important;color:#FFFFFF!important;border:1px solid #16A34A!important;border-radius:0!important;min-height:54px!important;font-family:'IBM Plex Mono',ui-monospace,monospace!important;font-weight:500!important;font-size:16px!important;line-height:1.3!important;padding:15px 28px!important;box-shadow:0 6px 20px rgba(22,163,74,.26)!important;animation:f27-qn-breathe 3.2s ease-in-out infinite!important;cursor:pointer!important}",
    "body#page-mod-quiz-view.course-64 #region-main .quizstartbuttondiv .btn:hover,body#page-mod-quiz-view.course-64 #region-main .quizstartbuttondiv .btn:focus-visible{animation:none!important;color:#FFFFFF!important;background:#15803D!important;background-color:#15803D!important;border-color:#15803D!important;transform:translateY(-2px)!important;box-shadow:0 12px 30px rgba(21,128,61,.36)!important}",
    "@media(prefers-reduced-motion:reduce){body#page-mod-quiz-view.course-64 #region-main .quizstartbuttondiv .btn{animation:none!important}}",
    "body.f27q-live .quizstartbuttondiv{display:none!important}",
    "body.path-mod-quiz.course-64 .activity-navigation a,body.path-mod-quiz.course-64 a.navigation-previous,body.path-mod-quiz.course-64 a.navigation-next,body.path-mod-quiz.course-64 a.f27q-nav,body.path-mod-quiz.course-64 button.f27q-nav,body.path-mod-questionnaire.course-64 .activity-navigation a,body.path-mod-questionnaire.course-64 a.navigation-previous,body.path-mod-questionnaire.course-64 a.navigation-next,body.path-mod-questionnaire.course-64 a.f27q-nav,body.path-mod-questionnaire.course-64 button.f27q-nav{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:54px!important;background:#fff!important;color:#1A1A1A!important;border:none!important;border-radius:0!important;font-family:'IBM Plex Mono',ui-monospace,monospace!important;font-weight:500!important;font-size:16px!important;line-height:1.3!important;padding:15px 28px!important;box-shadow:0 2px 8px rgba(0,0,0,.1)!important;text-decoration:none!important}",
    "body.path-mod-quiz.course-64 .activity-navigation a:hover,body.path-mod-quiz.course-64 a.navigation-previous:hover,body.path-mod-quiz.course-64 a.navigation-next:hover,body.path-mod-quiz.course-64 a.f27q-nav:hover,body.path-mod-quiz.course-64 button.f27q-nav:hover,body.path-mod-questionnaire.course-64 .activity-navigation a:hover,body.path-mod-questionnaire.course-64 a.navigation-previous:hover,body.path-mod-questionnaire.course-64 a.navigation-next:hover,body.path-mod-questionnaire.course-64 a.f27q-nav:hover,body.path-mod-questionnaire.course-64 button.f27q-nav:hover{color:#1A1A1A!important;background:#FFFFFF!important;transform:translateY(-2px);box-shadow:0 8px 25px rgba(0,0,0,.2)!important}",
    "body.path-mod-quiz.course-64 button#f27q-next{background:#1A1A1A!important;color:#fff!important;border-color:#1A1A1A!important}",
    "body.path-mod-quiz.course-64 button#f27q-next:hover{background:#0D4F5E!important;border-color:#0D4F5E!important;color:#fff!important}",
    "body.path-mod-quiz.course-64 button#f27q-next:disabled{opacity:.38!important;cursor:default!important;transform:none!important;box-shadow:none!important}",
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
    "#f27q-host .f27q-opts{display:grid;gap:12px;margin-top:20px}",
    "#f27q-host .f27q-opt{appearance:none;width:100%;text-align:left;font-family:'IBM Plex Mono',monospace;font-size:16px;font-weight:400;line-height:1.5;color:#1A1A1A;background:#fff;border:1px solid #D4DAE2;border-left:4px solid #D4DAE2;padding:16px 20px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.06)}",
    "#f27q-host .f27q-opt:hover:not(:disabled){transform:translateY(-2px);color:#1A1A1A;background:#F8FAFC;border-color:#1A1A1A;border-left-color:#0D4F5E;box-shadow:0 8px 22px rgba(0,0,0,.14)}",
    "#f27q-host .f27q-opt.is-picked{background:#1A1A1A;color:#fff;border-color:#1A1A1A;border-left-color:#16A34A;font-weight:500;box-shadow:0 8px 22px rgba(0,0,0,.2)}",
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
    "#f27q-host .f27q-go{appearance:none;border:1px solid #1A1A1A;background:#1A1A1A;color:#fff;font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:16px;padding:15px 26px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.12)}",
    "#f27q-host .f27q-go:hover{transform:translateY(-2px);background:#0D4F5E;border-color:#0D4F5E;color:#fff;box-shadow:0 8px 25px rgba(0,0,0,.2)}",
    "#f27q-host .f27q-fine{color:#888;font-size:14px}",
    "/* F27 Moodle Questionnaire (2027 design + green-to-red 5-point Likert + 1-button submit) */",
    "body.path-mod-questionnaire.course-64,body.path-mod-questionnaire.course-64 #page,body.path-mod-questionnaire.course-64 #region-main,body.path-mod-questionnaire.course-64 #page-header{background:#fff!important}",
    "body.path-mod-questionnaire.course-64 *{border-radius:0!important}",
    "body.path-mod-questionnaire.course-64 #page-header h1{font-family:'Space Grotesk',sans-serif!important;font-weight:600!important;letter-spacing:-.02em!important;color:#1A1A1A!important}",
    "body.path-mod-questionnaire.course-64 .qn-container{background:#fff!important;border:1px solid #E2E8F0!important;border-top:3px solid #1E293B!important;padding:22px 24px!important;margin:0 0 18px!important;box-shadow:0 2px 10px rgba(15,23,42,.05)!important}",
    "body.path-mod-questionnaire.course-64 .qn-container.f27-cond-hidden{display:none!important}",
    "body.path-mod-questionnaire.course-64 .qn-question,body.path-mod-questionnaire.course-64 .qn-question p{font-family:'Space Grotesk',sans-serif!important;font-size:18px!important;font-weight:600!important;line-height:1.35!important;color:#1A1A1A!important;margin:0 0 14px!important}",
    "body.path-mod-questionnaire.course-64 .qn-answer{padding:0!important;margin:0!important}",
    "body.path-mod-questionnaire.course-64 .f27-qgrid{display:grid!important;gap:10px!important;margin-top:6px!important}",
    "body.path-mod-questionnaire.course-64 .f27-qgrid.f27-likert{grid-template-columns:repeat(5,minmax(0,1fr))!important}",
    "body.path-mod-questionnaire.course-64 .f27-qgrid.f27-scale7{grid-template-columns:repeat(7,minmax(0,1fr))!important}",
    "body.path-mod-questionnaire.course-64 .f27-qgrid.f27-yesno{grid-template-columns:repeat(2,minmax(0,220px))!important}",
    "body.path-mod-questionnaire.course-64 .f27-qgrid.f27-list{grid-template-columns:repeat(auto-fit,minmax(210px,1fr))!important}",
    "@media(max-width:960px){body.path-mod-questionnaire.course-64 .f27-qgrid.f27-scale7{grid-template-columns:repeat(2,minmax(0,1fr))!important}}",
    "@media(max-width:760px){body.path-mod-questionnaire.course-64 .f27-qgrid.f27-likert,body.path-mod-questionnaire.course-64 .f27-qgrid.f27-scale7{grid-template-columns:1fr!important}}",
    "body.path-mod-questionnaire.course-64 .f27-qbtn{position:relative!important;display:flex!important;align-items:center!important;justify-content:center!important;text-align:center!important;min-height:54px!important;padding:14px 14px!important;background:var(--f27-t,#FFFFFF)!important;color:#1A1A1A!important;border:1px solid #D4DAE2!important;border-top:4px solid var(--f27-a,#94A3B8)!important;font-family:'IBM Plex Mono',ui-monospace,monospace!important;font-size:13.5px!important;font-weight:500!important;line-height:1.3!important;cursor:pointer!important;box-shadow:0 2px 8px rgba(15,23,42,.06)!important;transition:transform .16s ease,box-shadow .16s ease,background .16s ease,border-color .16s ease,color .16s ease!important;margin:0!important}",
    "body.path-mod-questionnaire.course-64 .f27-qgrid.f27-list .f27-qbtn{justify-content:flex-start!important;text-align:left!important;padding:14px 18px!important;border-top:1px solid #D4DAE2!important;border-left:4px solid var(--f27-a,#94A3B8)!important}",
    "body.path-mod-questionnaire.course-64 .f27-qbtn input[type=radio],body.path-mod-questionnaire.course-64 .f27-qbtn input[type=checkbox]{position:absolute!important;opacity:0!important;width:1px!important;height:1px!important;pointer-events:none!important}",
    "body.path-mod-questionnaire.course-64 .f27-qbtn:hover{transform:translateY(-2px)!important;border-color:var(--f27-a,#1A1A1A)!important;box-shadow:0 8px 22px rgba(15,23,42,.14)!important}",
    "body.path-mod-questionnaire.course-64 .f27-qbtn.is-checked{background:var(--f27-a,#1A1A1A)!important;color:#FFFFFF!important;border-color:var(--f27-a,#1A1A1A)!important;font-weight:600!important;box-shadow:0 8px 22px rgba(15,23,42,.2)!important}",
    "body.path-mod-questionnaire.course-64 .f27-qbtn.is-readonly{cursor:default!important}",
    "body.path-mod-questionnaire.course-64 .f27-qbtn.is-readonly:hover{transform:none!important;box-shadow:0 2px 8px rgba(15,23,42,.06)!important}",
    "body.path-mod-questionnaire.course-64 .f27-qbtn.is-readonly.is-unpicked{opacity:.48!important;box-shadow:none!important}",
    "body.path-mod-questionnaire.course-64 .f27-qbtn.is-readonly.is-checked{opacity:1!important;box-shadow:0 8px 22px rgba(15,23,42,.22)!important}",
    "body.path-mod-questionnaire.course-64 .f27-qbtn .f27-tick{display:inline-block;margin-right:6px;font-weight:700}",
    "body.path-mod-questionnaire.course-64 .f27-resp-text{padding:14px 18px;border:1px solid #D4DAE2;border-left:4px solid #1E293B;background:#F8FAFC;font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:14.5px;line-height:1.55;color:#1A1A1A;white-space:pre-wrap}",
    "body.path-mod-questionnaire.course-64 .qn-answer textarea{width:100%!important;min-height:110px!important;padding:14px 16px!important;border:1px solid #CBD5E1!important;font-family:'IBM Plex Mono',ui-monospace,monospace!important;font-size:14.5px!important;color:#1A1A1A!important;background:#fff!important}",
    "body.path-mod-questionnaire.course-64 .qn-answer textarea:focus{outline:none!important;border-color:#1A1A1A!important;box-shadow:0 4px 16px rgba(15,23,42,.08)!important}",
    "body.path-mod-questionnaire.course-64 input[name='resume'],body.path-mod-questionnaire.course-64 button[name='resume'],body.path-mod-questionnaire.course-64 input[type='reset'],body.path-mod-questionnaire.course-64 button[type='reset'],body.path-mod-questionnaire.course-64 a.btn-secondary[href*='preview.php']{display:none!important}",
    "body.path-mod-questionnaire.course-64 select#jump-to-activity{position:absolute!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important}",
    "body.path-mod-questionnaire.course-64 .activity-navigation,body.path-mod-questionnaire.course-64 .urlselect{overflow:visible!important}",
    "body.path-mod-questionnaire.course-64 .urlselect{position:relative;flex:1 1 280px}",
    "body.path-mod-questionnaire.course-64 #region-main .f27-qn-submit,body.path-mod-questionnaire.course-64 #region-main .continuebutton .btn,body.path-mod-questionnaire.course-64 #region-main .singlebutton .btn,body.path-mod-questionnaire.course-64 .notice .btn{appearance:none!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:54px!important;background:#1A1A1A!important;background-color:#1A1A1A!important;color:#FFFFFF!important;border:1px solid #1A1A1A!important;border-radius:0!important;font-family:'IBM Plex Mono',ui-monospace,monospace!important;font-size:16px!important;font-weight:500!important;line-height:1.3!important;padding:15px 28px!important;cursor:pointer!important;box-shadow:0 2px 8px rgba(0,0,0,.12)!important;text-decoration:none!important;transition:transform .16s ease,background .16s ease,box-shadow .16s ease!important}",
    "body.path-mod-questionnaire.course-64 #region-main .f27-qn-submit:hover,body.path-mod-questionnaire.course-64 #region-main .continuebutton .btn:hover,body.path-mod-questionnaire.course-64 #region-main .singlebutton .btn:hover,body.path-mod-questionnaire.course-64 .notice .btn:hover{background:#0D4F5E!important;background-color:#0D4F5E!important;border-color:#0D4F5E!important;color:#FFFFFF!important;transform:translateY(-2px)!important;box-shadow:0 8px 25px rgba(0,0,0,.2)!important}",
    "@keyframes f27-qn-breathe{0%,100%{box-shadow:0 4px 16px rgba(22,163,74,.22),0 0 0 0 rgba(34,197,94,0)}50%{box-shadow:0 6px 26px rgba(22,163,74,.46),0 0 22px 4px rgba(34,197,94,.36)}}",
    "body.path-mod-questionnaire.course-64 #region-main .f27-qn-actions{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:14px!important;margin:14px 0 18px!important}",
    "body.path-mod-questionnaire.course-64 #region-main a.f27-qn-start,body.path-mod-questionnaire.course-64 #region-main a[href*='complete.php'].btn{appearance:none!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:10px!important;min-height:54px!important;background:#16A34A!important;background-color:#16A34A!important;color:#FFFFFF!important;border:1px solid #16A34A!important;border-radius:0!important;font-family:'IBM Plex Mono',ui-monospace,monospace!important;font-size:16px!important;font-weight:500!important;line-height:1.3!important;padding:15px 28px!important;margin:0!important;cursor:pointer!important;text-decoration:none!important;box-shadow:0 6px 20px rgba(22,163,74,.26)!important;animation:f27-qn-breathe 3.2s ease-in-out infinite!important;transition:transform .18s ease,background .18s ease,border-color .18s ease,box-shadow .18s ease!important}",
    "body.path-mod-questionnaire.course-64 #region-main a.f27-qn-start:hover,body.path-mod-questionnaire.course-64 #region-main a[href*='complete.php'].btn:hover,body.path-mod-questionnaire.course-64 #region-main a.f27-qn-start:focus-visible{animation:none!important;background:#15803D!important;background-color:#15803D!important;border-color:#15803D!important;color:#FFFFFF!important;transform:translateY(-2px)!important;box-shadow:0 12px 30px rgba(21,128,61,.36)!important}",
    "body.path-mod-questionnaire.course-64 #region-main a.f27-qn-secondary{appearance:none!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:10px!important;min-height:54px!important;background:#FFFFFF!important;background-color:#FFFFFF!important;color:#1A1A1A!important;border:none!important;border-radius:0!important;font-family:'IBM Plex Mono',ui-monospace,monospace!important;font-size:16px!important;font-weight:500!important;line-height:1.3!important;padding:15px 28px!important;margin:0!important;cursor:pointer!important;text-decoration:none!important;box-shadow:0 2px 8px rgba(0,0,0,.1)!important;transition:transform .18s ease,background .18s ease,color .18s ease,box-shadow .18s ease!important}",
    "body.path-mod-questionnaire.course-64 #region-main a.f27-qn-secondary:hover,body.path-mod-questionnaire.course-64 #region-main a.f27-qn-secondary:focus-visible{background:#1A1A1A!important;background-color:#1A1A1A!important;color:#FFFFFF!important;transform:translateY(-2px)!important;box-shadow:0 8px 25px rgba(0,0,0,.2)!important}",
    "body#page-mod-questionnaire-myreport.course-64 #region-main .navitem a[href*='action=summary'],body#page-mod-questionnaire-myreport.course-64 #region-main .navitem a[href*='action=vresp']{display:none!important}",
    "@media(prefers-reduced-motion:reduce){body.path-mod-questionnaire.course-64 #region-main a.f27-qn-start,body.path-mod-questionnaire.course-64 #region-main a[href*='complete.php'].btn{animation:none!important}}"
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
    if (isQuest) {
      enhanceQuestionnaire();
      return;
    }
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

  function likertTone(labelText) {
    var t = (labelText || "").toLowerCase().trim();
    if (t === "helt enig") return { a: "#16A34A", t: "#ECFDF3" };
    if (t === "delvist enig") return { a: "#65A30D", t: "#F7FEE7" };
    if (t === "hverken enig eller uenig" || t === "neutral") return { a: "#CA8A04", t: "#FEFCE8" };
    if (t === "delvist uenig") return { a: "#EA580C", t: "#FFF7ED" };
    if (t === "helt uenig") return { a: "#DC2626", t: "#FEF2F2" };
    return null;
  }

  function greenToRedTone(index, total) {
    var scale5 = [
      { a: "#16A34A", t: "#ECFDF3" },
      { a: "#65A30D", t: "#F7FEE7" },
      { a: "#CA8A04", t: "#FEFCE8" },
      { a: "#EA580C", t: "#FFF7ED" },
      { a: "#DC2626", t: "#FEF2F2" }
    ];
    var scale7 = [
      { a: "#15803D", t: "#DCFCE7" },
      { a: "#16A34A", t: "#ECFDF3" },
      { a: "#65A30D", t: "#F7FEE7" },
      { a: "#CA8A04", t: "#FEFCE8" },
      { a: "#D97706", t: "#FFFBEB" },
      { a: "#EA580C", t: "#FFF7ED" },
      { a: "#DC2626", t: "#FEF2F2" }
    ];
    if (total === 7) return scale7[index] || scale7[6];
    if (total === 5) return scale5[index] || scale5[4];
    var mapped = Math.round((index / Math.max(1, total - 1)) * 4);
    return scale5[mapped] || scale5[2];
  }

  function enhanceQuestionnaire() {
    // Student view: hide redundant secondary-navigation tab bar ("Spørgeskema | Besvar spørgsmålene..."), keep teacher tabs intact
    var secNav = document.querySelector(".secondary-navigation");
    if (secNav && !secNav.querySelector('a[href*="modedit.php"], a[href*="questions.php"], a[href*="preview.php"], a[href*="/report.php"]')) {
      secNav.style.display = "none";
    }
    // Highlight start CTA ("Besvar spørgsmålene...") & secondary CTA ("Vis din(e) besvarelse(r)") on view.php
    var isMyReport = location.pathname.indexOf("/mod/questionnaire/myreport.php") !== -1;
    var startLink = document.querySelector('#region-main a[href*="complete.php"]');
    if (startLink && !startLink.closest(".navitem")) {
      startLink.classList.add("f27-qn-start");
      if (startLink.parentElement) startLink.parentElement.classList.add("f27-qn-actions");
    }
    if (!isMyReport) {
      var reportLink = document.querySelector('#region-main a[href*="myreport.php"]');
      if (reportLink && !reportLink.closest(".navitem")) {
        reportLink.classList.add("f27-qn-secondary");
        if (reportLink.parentElement) reportLink.parentElement.classList.add("f27-qn-actions");
      }
    } else {
      // Student response view (myreport.php): hide redundant "Resumé" & "Individuelle svar", keep one clean "Vis svar" button
      var navItems = Array.from(document.querySelectorAll("#region-main .navitem"));
      navItems.forEach(function (item) {
        var link = item.querySelector("a");
        if (!link) return;
        var href = link.getAttribute("href") || "";
        var txt = (link.textContent || "").trim();
        if (/action=(summary|vresp)\b/i.test(href) || /^(resumé|resume|individuelle svar)$/i.test(txt)) {
          item.remove();
        } else if (/action=vall\b/i.test(href) || /alle dine svar/i.test(txt)) {
          link.textContent = "Vis svar";
          link.classList.remove("btn-link", "px-2");
          link.classList.add("f27-qn-secondary");
          if (item.parentElement) item.parentElement.classList.add("f27-qn-actions");
        }
      });
    }
    // 1-button submit label on complete.php & preview.php + remove Nulstil/Reset button
    var submitBtn = document.querySelector('#region-main input[name="submit"], #region-main button[name="submit"]');
    if (submitBtn) {
      if (submitBtn.tagName === "INPUT") submitBtn.value = "Send svar";
      else submitBtn.textContent = "Send svar";
      submitBtn.classList.add("f27-qn-submit");
      var wrap = submitBtn.parentElement;
      if (wrap) {
        Array.from(wrap.querySelectorAll('a, button, input[type="reset"], input[name="resume"]')).forEach(function (el) {
          if (el === submitBtn) return;
          var txt = (el.textContent || el.value || "").replace(/\s+/g, " ").trim();
          if (/^(nulstil|reset)$/i.test(txt) || el.type === "reset" || el.name === "resume") {
            el.remove();
          }
        });
      }
    }
    var containers = Array.from(document.querySelectorAll(".qn-container"));
    containers.forEach(function (qn) {
      var ans = qn.querySelector(".qn-answer");
      if (!ans) return;
      var inputs = Array.from(ans.querySelectorAll('input[type="radio"], input[type="checkbox"]'));
      if (!inputs.length) {
        // Read-only response view (myreport.php / report.php?action=vresp)
        var respBox = ans.querySelector(".questionnaire_response");
        if (!respBox) return;
        var spans = Array.from(respBox.querySelectorAll("span.selected, span.unselected"));
        if (!spans.length) {
          var rawTxt = respBox.textContent.replace(/\s+/g, " ").trim();
          if (rawTxt) {
            ans.innerHTML = "";
            var txtDiv = document.createElement("div");
            txtDiv.className = "f27-resp-text";
            txtDiv.textContent = rawTxt;
            ans.appendChild(txtDiv);
          }
          return;
        }
        var rItems = spans.map(function (sp) {
          var clone = sp.cloneNode(true);
          clone.querySelectorAll(".accesshide, [aria-hidden='true']").forEach(function (n) { n.remove(); });
          var t = clone.textContent.replace(/^\s*✓\s*/, "").replace(/\s+/g, " ").trim();
          return { text: t, selected: sp.classList.contains("selected") };
        }).filter(function (it) { return !!it.text; });
        if (!rItems.length) return;

        var rLikert = rItems.length === 5 && rItems.every(function (it) { return !!likertTone(it.text); });
        var rTime = !rLikert && rItems.length >= 3 && rItems.length <= 7 && rItems.every(function (it) { return /\btimer?\b/i.test(it.text); });
        var rYesNo = rItems.length === 2 && rItems.every(function (it) { return /^(ja|nej|yes|no)$/i.test(it.text); });

        var rGrid = document.createElement("div");
        var rMode = rLikert ? "f27-likert"
          : (rTime ? (rItems.length === 7 ? "f27-scale7" : (rItems.length === 5 ? "f27-likert" : "f27-list"))
          : (rYesNo ? "f27-yesno" : "f27-list"));
        rGrid.className = "f27-qgrid " + rMode;

        rItems.forEach(function (it, idx) {
          var card = document.createElement("div");
          card.className = "f27-qbtn is-readonly " + (it.selected ? "is-checked" : "is-unpicked");
          var toneObj = rLikert ? likertTone(it.text) : (rTime ? greenToRedTone(idx, rItems.length) : null);
          if (toneObj) {
            card.style.setProperty("--f27-a", toneObj.a);
            card.style.setProperty("--f27-t", toneObj.t);
          } else if (rYesNo) {
            var isY = /^(ja|yes)$/i.test(it.text);
            card.style.setProperty("--f27-a", isY ? "#16A34A" : "#475569");
            card.style.setProperty("--f27-t", isY ? "#ECFDF3" : "#F8FAFC");
          } else {
            card.style.setProperty("--f27-a", "#1E293B");
            card.style.setProperty("--f27-t", "#FFFFFF");
          }
          if (it.selected) {
            var tick = document.createElement("span");
            tick.className = "f27-tick";
            tick.textContent = "✓";
            card.appendChild(tick);
          }
          var lblSpan = document.createElement("span");
          lblSpan.textContent = it.text;
          card.appendChild(lblSpan);
          rGrid.appendChild(card);
        });
        ans.innerHTML = "";
        ans.appendChild(rGrid);
        return;
      }

      var items = inputs.map(function (inp) {
        var lbl = inp.id ? ans.querySelector('label[for="' + cssEscape(inp.id) + '"]') : null;
        if (!lbl && inp.parentElement && inp.parentElement.tagName === "LABEL") lbl = inp.parentElement;
        var text = lbl ? lbl.textContent.replace(/\s+/g, " ").trim() : (inp.value || "");
        return { inp: inp, lbl: lbl, text: text };
      });

      var isLikert = items.length === 5 && items.every(function (it) { return !!likertTone(it.text); });
      var isTimeScale = !isLikert && items.length >= 3 && items.length <= 7 && items.every(function (it) { return /\btimer?\b/i.test(it.text); });
      var isYesNo = items.length === 2 && items.every(function (it) { return /^(ja|nej|yes|no)$/i.test(it.text); });

      var grid = document.createElement("div");
      var gridMode = isLikert ? "f27-likert"
        : (isTimeScale ? (items.length === 7 ? "f27-scale7" : (items.length === 5 ? "f27-likert" : "f27-list"))
        : (isYesNo ? "f27-yesno" : "f27-list"));
      grid.className = "f27-qgrid " + gridMode;

      function syncChecked() {
        grid.querySelectorAll(".f27-qbtn").forEach(function (btn) {
          var el = btn.querySelector("input");
          btn.classList.toggle("is-checked", !!(el && el.checked));
        });
      }

      items.forEach(function (it, idx) {
        var btn = document.createElement("label");
        btn.className = "f27-qbtn";
        var toneObj = isLikert ? likertTone(it.text) : (isTimeScale ? greenToRedTone(idx, items.length) : null);
        if (toneObj) {
          btn.style.setProperty("--f27-a", toneObj.a);
          btn.style.setProperty("--f27-t", toneObj.t);
        } else if (isYesNo) {
          var isYes = /^(ja|yes)$/i.test(it.text);
          btn.style.setProperty("--f27-a", isYes ? "#16A34A" : "#475569");
          btn.style.setProperty("--f27-t", isYes ? "#ECFDF3" : "#F8FAFC");
        } else {
          btn.style.setProperty("--f27-a", "#1E293B");
          btn.style.setProperty("--f27-t", "#FFFFFF");
        }
        btn.appendChild(it.inp);
        var span = document.createElement("span");
        span.textContent = it.text;
        btn.appendChild(span);
        if (it.inp.checked) btn.classList.add("is-checked");
        it.inp.addEventListener("change", syncChecked);
        btn.addEventListener("click", function () {
          window.setTimeout(syncChecked, 0);
        });
        grid.appendChild(btn);
      });

      // Replace legacy radio markup with clean grid while keeping original inputs inside form
      ans.innerHTML = "";
      ans.appendChild(grid);
    });

    // Conditional follow-up: any question starting with "Hvis nej" only shows when previous question is "Nej"
    containers.forEach(function (qn, idx) {
      if (idx === 0) return;
      var qTxt = (qn.querySelector(".qn-question")?.textContent || "").replace(/\s+/g, " ").trim();
      if (!/^hvis nej\b/i.test(qTxt)) return;
      var prev = containers[idx - 1];
      if (!prev || !prev.querySelector('input[type="radio"]')) return;
      function updateCond() {
        var checked = prev.querySelector('input[type="radio"]:checked');
        var chosenLbl = checked && checked.parentElement ? checked.parentElement.textContent.trim() : "";
        var show = /^(nej|no)$/i.test(chosenLbl);
        qn.classList.toggle("f27-cond-hidden", !show);
        if (!show) {
          qn.querySelectorAll('input[type="radio"], input[type="checkbox"]').forEach(function (el) {
            el.checked = false;
            if (el.parentElement) el.parentElement.classList.remove("is-checked");
          });
        }
      }
      prev.addEventListener("change", updateCond);
      updateCond();
    });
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
          '<button type="button" class="f27q-nav" id="f27q-next"' + (picked == null ? ' disabled' : '') + '>' + (last ? "Afslut & gem" : "Næste spørgsmål") + "</button>" +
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
    var nextBtn = document.getElementById("f27q-next");
    if (nextBtn) nextBtn.disabled = false;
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
