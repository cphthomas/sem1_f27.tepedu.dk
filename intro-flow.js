/* ==========================================================================
   EK Introprogram F27 — Samlet Forløbsmotor (intro-flow.js)
   Forbinder de 5 HTML-guides med grønne checkmarks (først ved forladt side),
   glidende sideskift, kompakt fremskridts-toast og direkte Moodle-links.
   ========================================================================== */
(function () {
  'use strict';

  const MOODLE_SECTION_URL = 'https://online.cphbusiness.dk/course/section.php?id=1469';

  const STEPS = [
    {
      num: 1,
      file: 'video-intro.html',
      short: 'Velkomst',
      title: '1. Velkomst & Introfilm',
      desc: 'Start her: kort introduktion til studiet, Moodle og de 3 explainer-videoer.'
    },
    {
      num: 2,
      file: 'intro-start.html',
      short: 'Opstart',
      title: '2. Opstartsguide & FAQ',
      desc: 'Vigtige genveje, semesterkalender og svar på de oftest stillede spørgsmål.'
    },
    {
      num: 3,
      file: 'intro-forloeb.html',
      short: '4 semestre',
      title: '3. De 4 semestre, uge-rytme & eksamen',
      desc: 'Fag, 14-dages fredag→fredag uge-rytme, valgfag, praktik og hvordan eksamen fungerer.'
    },
    {
      num: 4,
      file: 'intro-vaerktoejer.html',
      short: 'Værktøjer',
      title: '4. Værktøjer, Filnavne & Trivsel',
      desc: 'EK Zoom, Office 365/Teams, enkel filnavngivning, studievaner og IT-hjælp.'
    },
    {
      num: 5,
      file: '0_undervisere.html',
      short: 'Mød os',
      title: '5. Mød os & Tjekliste',
      desc: 'Hils på dine undervisere og studievejleder, tjek at du har husket det hele, og hop videre til Moodle.'
    }
  ];

  const MOODLE_TASKS = [
    {
      id: 'forum',
      badge: 'TRIN 6 · FORUM',
      title: '6. Præsenter dig selv for dine medstuderende',
      desc: 'Sig hej i præsentationsforummet på Moodle — så dit hold og team lærer dig at kende.',
      url: 'https://online.cphbusiness.dk/mod/forum/view.php?id=12283',
      primary: true
    },
    {
      id: 'quiz1',
      badge: 'QUIZ 1',
      title: '1. semester — uge-rytme, filnavne, afleveringer & eksamen',
      desc: 'Test dig selv på ugens faste rytme, filnavne og eksamenskrav.',
      url: 'https://online.cphbusiness.dk/mod/quiz/view.php?id=12255'
    },
    {
      id: 'quiz2',
      badge: 'QUIZ 2',
      title: 'Kalender, datoer, bøger & Karakterer — klar til uge 5',
      desc: 'Tjek at du har styr på datoer, bøger og opstart i uge 5.',
      url: 'https://online.cphbusiness.dk/mod/quiz/view.php?id=12284'
    },
    {
      id: 'quiz3',
      badge: 'QUIZ 3',
      title: 'Værktøjer, LiveLearning, AI, trivsel & kontakt',
      desc: 'EK Zoom, Teams, AI-niveauer og hvor du får hjælp.',
      url: 'https://online.cphbusiness.dk/mod/quiz/view.php?id=12282'
    },
    {
      id: 'quiz4',
      badge: 'QUIZ 4',
      title: 'Kommende semestre — fag, brancheretning, valgfag & praktik',
      desc: 'Overblik over 2., 3. og 4. semester og din praktik.',
      url: 'https://online.cphbusiness.dk/mod/quiz/view.php?id=12256'
    },
    {
      id: 'survey',
      badge: 'SPØRGESKEMA',
      title: 'Spørgeskema om tider til teamsamarbejde (frist 27. jan.)',
      desc: 'Svar senest onsdag 27. januar 2027, så dit team er på plads inden uge 5.',
      url: 'https://online.cphbusiness.dk/mod/questionnaire/view.php?id=12053',
      wide: true
    }
  ];

  // v2: markerer FØRST en side som gennemført, når man forlader den
  const STORAGE_COMPLETED = 'ek_f27_intro_completed_v2';
  const STORAGE_MOODLE = 'ek_f27_intro_moodle_v1';
  const STORAGE_DIR = 'ek_f27_glide_dir';

  function getCurrentIndex() {
    const path = (window.location.pathname || '').toLowerCase();
    const file = path.split('/').pop() || '';
    const idx = STEPS.findIndex((s) => s.file.toLowerCase() === file);
    return idx >= 0 ? idx : 0;
  }

  function loadJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || '{}') || {};
    } catch {
      return {};
    }
  }

  function saveJson(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }

  function markCurrentStepCompleted(stepNum) {
    const completed = loadJson(STORAGE_COMPLETED);
    completed[stepNum] = true;
    saveJson(STORAGE_COMPLETED, completed);
  }

  function arrowSvg(dir) {
    return dir === 'prev'
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>';
  }

  function init() {
    document.documentElement.classList.add('ekf-active');

    const currentIdx = getCurrentIndex();
    const currentStep = STEPS[currentIdx];
    const prevStep = currentIdx > 0 ? STEPS[currentIdx - 1] : null;
    const nextStep = currentIdx < STEPS.length - 1 ? STEPS[currentIdx + 1] : null;

    // Læs allerede forladte/gennemførte sider (uden at markere den aktuelle side endnu)
    const completed = loadJson(STORAGE_COMPLETED);

    // Marker først den aktuelle side som gennemført, når brugeren forlader den
    window.addEventListener('pagehide', () => {
      markCurrentStepCompleted(currentStep.num);
    });

    // Indgangsanimation afhængigt af retning (rydder transform op bagefter)
    try {
      const dir = sessionStorage.getItem(STORAGE_DIR);
      sessionStorage.removeItem(STORAGE_DIR);
      const cls = dir === 'next' ? 'ekf-enter-next' : dir === 'prev' ? 'ekf-enter-prev' : 'ekf-enter-fade';
      document.body.classList.add(cls);
      document.body.addEventListener('animationend', () => {
        document.body.classList.remove('ekf-enter-next', 'ekf-enter-prev', 'ekf-enter-fade');
      }, { once: true });
    } catch {
      document.body.classList.add('ekf-enter-fade');
    }

    // Skjul evt. gammelt /0_intro-link på 0_undervisere.html
    document.querySelectorAll('a[href="/0_intro"]').forEach((a) => {
      const li = a.closest('li.timeline-item');
      if (li) li.classList.add('ekf-hide-legacy');
    });

    // 1. Overgangsslør til glidende sideskift
    const veil = document.createElement('div');
    veil.className = 'ekf-veil';
    veil.setAttribute('aria-hidden', 'true');
    veil.innerHTML = `
      <div class="ekf-veil-box">
        <div class="ekf-veil-kicker" id="ekf-veil-kicker">GLIDER VIDERE</div>
        <div class="ekf-veil-title" id="ekf-veil-title">Indlæser...</div>
        <div class="ekf-veil-bar"><div class="ekf-veil-bar-fill"></div></div>
      </div>
    `;
    document.body.appendChild(veil);

    function glideToStep(targetStep) {
      if (!targetStep || targetStep.num === currentStep.num) return;
      // Når brugeren forlader denne side for at gå videre, markeres den som gennemført
      markCurrentStepCompleted(currentStep.num);

      const dir = targetStep.num > currentStep.num ? 'next' : 'prev';
      try {
        sessionStorage.setItem(STORAGE_DIR, dir);
      } catch {
        // ignore
      }

      const kicker = veil.querySelector('#ekf-veil-kicker');
      const title = veil.querySelector('#ekf-veil-title');
      if (kicker) kicker.textContent = `TRIN ${currentStep.num} → TRIN ${targetStep.num} AF ${STEPS.length}`;
      if (title) title.textContent = targetStep.title;

      veil.classList.toggle('dir-prev', dir === 'prev');
      void veil.offsetWidth;
      veil.classList.add('is-active');

      window.setTimeout(() => {
        window.location.href = targetStep.file;
      }, 260);
    }

    // 2. Ren hvid Sticky Topbar (uden Forløbskort-knap)
    const pct = Math.round((currentIdx / (STEPS.length - 1)) * 100);
    const rail = document.createElement('nav');
    rail.className = 'ekf-rail';
    rail.setAttribute('aria-label', 'Introprogram forløb');

    rail.innerHTML = `
      <div class="ekf-rail-inner">
        <a class="ekf-brand-mini" href="${STEPS[0].file}" data-ekf-step="1" title="Start ved Trin 1">
          <img class="ekf-brand-logo" src="/ek-logo.png" alt="EK" />
          <span class="ekf-brand-meta">
            <strong>INTROPROGRAM</strong>
            <span>Finansøkonom · F27</span>
          </span>
        </a>

        <div class="ekf-thread">
          <div class="ekf-thread-track">
            <div class="ekf-thread-fill" id="ekf-thread-fill" style="width: 0%"></div>
          </div>
          <div class="ekf-nodes">
            ${STEPS.map((s, i) => {
              const isCurrent = i === currentIdx;
              const isDone = !isCurrent && Boolean(completed[s.num]);
              const cls = isCurrent ? 'is-current' : isDone ? 'is-done' : '';
              return `
                <a class="ekf-node ${cls}" href="${s.file}" data-ekf-step="${s.num}" title="${s.title}">
                  <span class="ekf-node-num">${isDone ? '✓' : s.num}</span>
                  <span class="ekf-node-label">${s.short}</span>
                </a>
              `;
            }).join('')}
          </div>
        </div>

        <div class="ekf-rail-actions">
          <span class="ekf-step-counter">TRIN ${currentStep.num} / ${STEPS.length}</span>
          <a class="ekf-btn-rail" href="${MOODLE_SECTION_URL}" title="Tilbage til Introprogram på Moodle">
            Moodle ↗
          </a>
        </div>
      </div>
    `;
    document.body.insertBefore(rail, document.body.firstChild);

    requestAnimationFrame(() => {
      const fill = document.getElementById('ekf-thread-fill');
      if (fill) fill.style.width = `${pct}%`;
    });

    // 3. Svævende side-pile (Desktop)
    if (prevStep) {
      const prevEdge = document.createElement('a');
      prevEdge.className = 'ekf-edge-nav is-prev';
      prevEdge.href = prevStep.file;
      prevEdge.dataset.ekfStep = String(prevStep.num);
      prevEdge.innerHTML = `
        <span class="ekf-edge-icon">${arrowSvg('prev')}</span>
        <span class="ekf-edge-meta">
          <small>Forrige · Trin ${prevStep.num}</small>
          <strong>${prevStep.short}</strong>
        </span>
      `;
      document.body.appendChild(prevEdge);
    }

    if (nextStep) {
      const nextEdge = document.createElement('a');
      nextEdge.className = 'ekf-edge-nav is-next';
      nextEdge.href = nextStep.file;
      nextEdge.dataset.ekfStep = String(nextStep.num);
      nextEdge.innerHTML = `
        <span class="ekf-edge-icon">${arrowSvg('next')}</span>
        <span class="ekf-edge-meta">
          <small>Næste · Trin ${nextStep.num}</small>
          <strong>${nextStep.short}</strong>
        </span>
      `;
      document.body.appendChild(nextEdge);
    } else {
      const forumTask = MOODLE_TASKS[0];
      const nextEdge = document.createElement('a');
      nextEdge.className = 'ekf-edge-nav is-next';
      nextEdge.href = forumTask.url;
      nextEdge.target = '_blank';
      nextEdge.rel = 'noopener';
      nextEdge.innerHTML = `
        <span class="ekf-edge-icon">${arrowSvg('next')}</span>
        <span class="ekf-edge-meta">
          <small>Videre på Moodle · Trin 6</small>
          <strong>Præsenter dig selv</strong>
        </span>
      `;
      document.body.appendChild(nextEdge);
    }

    // 4. Bundsektion (Næste trin eller Step 5 Moodle Launchpad)
    const moodleClicked = loadJson(STORAGE_MOODLE);
    const dock = document.createElement('section');
    dock.className = 'ekf-dock';
    dock.setAttribute('aria-label', 'Næste skridt i introprogrammet');

    const pipsHtml = STEPS.map((s, i) => {
      const cls = i === currentIdx ? 'is-current' : completed[s.num] ? 'is-done' : '';
      return `<span class="ekf-pip ${cls}" title="${s.title}"></span>`;
    }).join('');

    if (nextStep) {
      dock.innerHTML = `
        <div class="ekf-dock-card">
          <div class="ekf-dock-top">
            <span class="ekf-dock-kicker">INTROPROGRAM · TRIN ${currentStep.num} AF ${STEPS.length}</span>
            <div class="ekf-dock-pips">${pipsHtml}</div>
          </div>
          <div class="ekf-dock-grid">
            <a class="ekf-next-cta" href="${nextStep.file}" data-ekf-step="${nextStep.num}">
              <div class="ekf-next-text">
                <small>Næste guide i forløbet → Trin ${nextStep.num} af ${STEPS.length}</small>
                <strong>${nextStep.title}</strong>
                <span>${nextStep.desc}</span>
              </div>
              <span class="ekf-next-arrow">${arrowSvg('next')}</span>
            </a>
            <div class="ekf-dock-secondary">
              ${prevStep
                ? `<a class="ekf-btn-sec" href="${prevStep.file}" data-ekf-step="${prevStep.num}">← Forrige: ${prevStep.short}</a>`
                : ''
              }
              <a class="ekf-btn-sec" href="${MOODLE_SECTION_URL}">Tilbage til Moodle ↗</a>
            </div>
          </div>
        </div>
      `;
    } else {
      const forumTask = MOODLE_TASKS[0];
      const otherTasks = MOODLE_TASKS.slice(1);
      dock.innerHTML = `
        <div class="ekf-dock-card">
          <div class="ekf-dock-top">
            <span class="ekf-dock-kicker">TRIN 5 AF 5 · KLAR TIL MOODLE-AKTIVITETERNE</span>
            <div class="ekf-dock-pips">${pipsHtml}</div>
          </div>
          <h2 class="ekf-launchpad-title">Næste skridt: Præsentér dig selv &amp; tag de 4 quizzer</h2>
          <p class="ekf-launchpad-sub">
            Alle links herunder åbner i en ny fane, så du kan blive her og klikke dig igennem præsentationsforummet, alle 4 quizzer (ubegrænsede forsøg) og spørgeskemaet om tider til teamsamarbejde.
          </p>

          <a class="ekf-next-cta" href="${forumTask.url}" target="_blank" rel="noopener" data-ekf-moodle="${forumTask.id}">
            <div class="ekf-next-text">
              <small>${forumTask.badge} · ÅBNER DIREKTE PÅ MOODLE</small>
              <strong>${forumTask.title}</strong>
              <span>${forumTask.desc}</span>
            </div>
            <span class="ekf-next-arrow">${arrowSvg('next')}</span>
          </a>

          <div class="ekf-moodle-grid">
            ${otherTasks.map((t) => {
              const isClicked = Boolean(moodleClicked[t.id]);
              return `
                <a class="ekf-moodle-item ${t.wide ? 'is-wide' : ''} ${isClicked ? 'is-clicked' : ''}" href="${t.url}" target="_blank" rel="noopener" data-ekf-moodle="${t.id}">
                  <div class="ekf-moodle-item-left">
                    <span class="ekf-moodle-badge">${isClicked ? '✓ ' + t.badge : t.badge}</span>
                    <div>
                      <strong>${t.title}</strong>
                      <span>${t.desc}</span>
                    </div>
                  </div>
                  <span class="ekf-moodle-ext">↗</span>
                </a>
              `;
            }).join('')}
          </div>

          <div class="ekf-dock-footer-bar">
            <a class="ekf-btn-sec" href="${prevStep.file}" data-ekf-step="${prevStep.num}">← Forrige: ${prevStep.short}</a>
            <a class="ekf-btn-sec" href="${MOODLE_SECTION_URL}">Tilbage til Moodle Introprogram ↗</a>
          </div>
        </div>
      `;
    }
    const tjekliste = document.getElementById('tjekliste');
    if (tjekliste && !nextStep) {
      dock.style.padding = '0';
      dock.style.margin = '28px 0';
      dock.style.maxWidth = 'none';
      tjekliste.parentNode.insertBefore(dock, tjekliste);
    } else {
      document.body.appendChild(dock);
    }

    // 5. Lille, diskret fremskridts-toast der popper op og forsvinder hurtigt selv
    const doneCount = STEPS.filter((s, i) => i !== currentIdx && Boolean(completed[s.num])).length;
    const toast = document.createElement('div');
    toast.className = 'ekf-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML = `
      <div class="ekf-toast-head">
        <span class="ekf-toast-kicker">DIT FREMSKRIDT · TRIN ${currentStep.num} / ${STEPS.length}</span>
        <span class="ekf-toast-count">${doneCount > 0 ? `${doneCount} gennemført ✓` : 'Startet'}</span>
      </div>
      <p class="ekf-toast-title">${currentStep.title}</p>
      <div class="ekf-toast-pips">
        ${STEPS.map((s, i) => {
          const cls = i === currentIdx ? 'is-current' : completed[s.num] ? 'is-done' : '';
          return `<span class="ekf-toast-pip ${cls}"></span>`;
        }).join('')}
      </div>
      <div class="ekf-toast-timer"><div class="ekf-toast-timer-fill"></div></div>
    `;
    document.body.appendChild(toast);

    const hideToast = () => toast.classList.remove('is-visible');
    toast.addEventListener('click', hideToast);
    window.setTimeout(() => toast.classList.add('is-visible'), 220);
    window.setTimeout(hideToast, 3600);

    // 6. Vertikal Mindmap-fremdriftsbar i venstre side (driver brugeren gennem siden)
    const rawSections = Array.from(
      document.querySelectorAll('section.hero, section.ekf-explainer-card, section.card, section.ekf-dock, section.stage')
    ).filter((el) => el.offsetParent !== null && el.getBoundingClientRect().height > 40);

    if (rawSections.length >= 2) {
      const spine = document.createElement('aside');
      spine.className = 'ekf-spine';
      spine.setAttribute('aria-label', 'Fremdrift på siden');

      const sectionMeta = rawSections.map((el, idx) => {
        let label = '';
        if (el.classList.contains('hero')) label = 'Overblik';
        else if (el.classList.contains('ekf-explainer-card')) label = 'Explainer-video';
        else if (el.classList.contains('stage')) label = 'Introfilm';
        else if (el.classList.contains('ekf-dock')) label = nextStep ? `Næste: ${nextStep.short}` : 'Videre til Moodle';
        else {
          const h = el.querySelector('h2, h1');
          label = h ? h.textContent.trim().replace(/^\d+\.\s*/, '') : `Del ${idx + 1}`;
        }
        if (label.length > 22) label = label.slice(0, 21).trim() + '…';
        return { el, label, idx };
      });

      spine.innerHTML = `
        <div class="ekf-spine-pct" id="ekf-spine-pct">0%</div>
        <div class="ekf-spine-track-wrap">
          <div class="ekf-spine-rail"><div class="ekf-spine-fill" id="ekf-spine-fill"></div></div>
          ${sectionMeta.map((m, i) => `
            <button type="button" class="ekf-spine-item" data-spine-idx="${i}">
              <span class="ekf-spine-dot">${i + 1}</span>
              <span class="ekf-spine-label">${m.label}</span>
            </button>
          `).join('')}
        </div>
      `;
      document.body.appendChild(spine);

      const spineItems = Array.from(spine.querySelectorAll('.ekf-spine-item'));
      const spineFill = document.getElementById('ekf-spine-fill');
      const spinePct = document.getElementById('ekf-spine-pct');

      spineItems.forEach((btn, i) => {
        btn.addEventListener('click', () => {
          const target = sectionMeta[i].el;
          const y = target.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        });
      });

      function updateSpine() {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pctScroll = docH > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / docH) * 100))) : 100;
        if (spinePct) spinePct.textContent = `${pctScroll}%`;
        if (spineFill) spineFill.style.height = `${pctScroll}%`;

        const triggerY = window.scrollY + window.innerHeight * 0.36;
        let activeIdx = 0;
        sectionMeta.forEach((m, i) => {
          const top = m.el.getBoundingClientRect().top + window.scrollY;
          if (triggerY >= top) activeIdx = i;
        });

        spineItems.forEach((btn, i) => {
          const dot = btn.querySelector('.ekf-spine-dot');
          const isPassed = i < activeIdx || pctScroll >= 98;
          const isActive = i === activeIdx && pctScroll < 98;
          btn.classList.toggle('is-passed', isPassed);
          btn.classList.toggle('is-active', isActive);
          if (dot) dot.textContent = isPassed ? '✓' : String(i + 1);
        });
      }

      window.addEventListener('scroll', updateSpine, { passive: true });
      window.addEventListener('resize', updateSpine, { passive: true });
      updateSpine();
    }

    // Opsnap klik på interne trin-links til glidende sideskift
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-ekf-step]');
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const num = Number(link.dataset.ekfStep);
      const target = STEPS.find((s) => s.num === num);
      if (!target) return;
      e.preventDefault();
      if (target.num === currentStep.num) return;
      glideToStep(target);
    });

    // Husk klikkede Moodle-aktiviteter og sæt grønt checkmark
    document.addEventListener('click', (e) => {
      const mLink = e.target.closest('a[data-ekf-moodle]');
      if (!mLink) return;
      const id = mLink.dataset.ekfMoodle;
      const state = loadJson(STORAGE_MOODLE);
      state[id] = true;
      saveJson(STORAGE_MOODLE, state);
      mLink.classList.add('is-clicked');
      const badge = mLink.querySelector('.ekf-moodle-badge');
      if (badge && !badge.textContent.startsWith('✓')) {
        badge.textContent = '✓ ' + badge.textContent;
      }
    });

    // Piletaster ← / → til at glide mellem trin
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight' && nextStep && !e.metaKey && !e.ctrlKey && !e.altKey) {
        glideToStep(nextStep);
      } else if (e.key === 'ArrowLeft' && prevStep && !e.metaKey && !e.ctrlKey && !e.altKey) {
        glideToStep(prevStep);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
