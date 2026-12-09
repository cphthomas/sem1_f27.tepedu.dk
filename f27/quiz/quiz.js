(function () {
  var root = document.getElementById("quiz");
  if (!root || !window.F27_QUIZ) return;
  var bank = window.F27_QUIZ[root.getAttribute("data-quiz")];
  if (!bank) return;

  var i = 0;
  var score = 0;
  var timer = 0;
  var WAIT = 2800;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function paint(html) {
    window.clearTimeout(timer);
    root.innerHTML = html;
  }

  function showIntro() {
    var body = bank.leadHtml
      ? bank.leadHtml
      : '<p class="lead">' + esc(bank.lead || "") + "</p>";
    var fine = bank.fine ? '<p class="fine">' + esc(bank.fine) + "</p>" : "";
    paint(
      '<article class="sheet">' +
        '<p class="kicker">' + esc(bank.kicker || "Quiz") + "</p>" +
        "<h1>" + esc(bank.title) + "</h1>" +
        body +
        '<button type="button" class="go">Start</button>' +
        fine +
      "</article>"
    );
    root.querySelector(".go").addEventListener("click", function () {
      i = 0;
      score = 0;
      showQ();
    });
  }

  function showQ() {
    var q = bank.questions[i];
    var total = bank.questions.length;
    var label = bank.demo
      ? "Forhåndsvisning · " + (i + 1) + " af " + total
      : "Spørgsmål " + (i + 1) + " af " + total;
    var buttons = q.options.map(function (labelText, n) {
      return '<button type="button" class="opt" data-n="' + n + '">' + esc(labelText) + "</button>";
    }).join("");
    paint(
      '<article class="sheet">' +
        '<p class="kicker">' + esc(label) + "</p>" +
        "<h1>" + esc(q.q) + "</h1>" +
        '<div class="opts" role="group" aria-label="Svar">' + buttons + "</div>" +
        '<div class="why" hidden></div>' +
      "</article>"
    );
    root.querySelectorAll(".opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        pick(Number(btn.getAttribute("data-n")));
      });
    });
  }

  function pick(n) {
    var q = bank.questions[i];
    if (root.querySelector(".opt:disabled")) return;
    root.querySelectorAll(".opt").forEach(function (btn, idx) {
      btn.disabled = true;
      if (idx === q.correct) btn.classList.add("is-right");
      else if (idx === n) btn.classList.add("is-wrong");
    });
    if (n === q.correct) score += 1;
    var ok = n === q.correct;
    var why = root.querySelector(".why");
    why.hidden = false;
    why.innerHTML =
      '<p class="verdict ' + (ok ? "is-ok" : "is-bad") + '">' + (ok ? "Rigtigt" : "Ikke rigtigt") + "</p>" +
      "<p>" + esc(q.why) + "</p>" +
      '<div class="wait" aria-hidden="true"><span></span></div>';
    timer = window.setTimeout(next, WAIT);
  }

  function next() {
    i += 1;
    if (i >= bank.questions.length) showEnd();
    else showQ();
  }

  function showEnd() {
    paint(
      '<article class="sheet">' +
        '<p class="kicker">Færdig</p>' +
        "<h1>" + score + " af " + bank.questions.length + "</h1>" +
        '<p class="lead">' + esc(bank.done || "Så er quizzen klaret.") + "</p>" +
        '<div class="end-actions">' +
          '<button type="button" class="go" id="again">Tag den igen</button>' +
          '<p class="back"><a href="index.html">Alle quizzer</a></p>' +
        "</div>" +
      "</article>"
    );
    root.querySelector("#again").addEventListener("click", showIntro);
  }

  showIntro();
})();
