/* ==========================================================================
   EK Introprogram F27 — Samlet Forløbsmotor (intro-flow.js)
   Forbinder de 5 HTML-guides i ét sammenhængende forløb + Mindmap + Moodle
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
      title: '2. Opstartsguide, Tjekliste & FAQ',
      desc: 'Din interaktive tjekliste inden studiestart, vigtige datoer og svar på FAQ.'
    },
    {
      num: 3,
      file: 'intro-forloeb.html',
      short: '4 semestre',
      title: '3. De 4 semestre, uge-rytme & eksamen',
      desc: 'Fag, fast uge-rytme, OLA, valgfag, praktik og hvordan eksamen fungerer.'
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
      title: '5. Mød os',
      desc: 'Hils på dine undervisere og studievejleder, før du præsenterer dig selv.'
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
      title: '1. semester — uge-rytme, filnavne, OLA & eksamen',
      desc: 'Test dig selv på ugens faste rytme, filnavne og OLA.',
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
      title: 'Spørgeskema om tider til teamsamarbejde',
      desc: 'Vælg hvornår du bedst kan mødes, så vi kan danne dit team.',
      url: 'https://online.cphbusiness.dk/mod/questionnaire/view.php?id=12053',
      wide: true
    }
  ];

  const STORAGE_VISITED = 'ek_f27_intro_visited_v1';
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

  function arrowSvg(dir) {
    return dir === 'prev'
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>';
  }

  function init() {
    document.documentElement.classList.add('ekf-active');

    const currentIdx = getCurrentIndex();
    const currentStep = STEPS[currentIdx];
    const prevStep = currentIdx > 0 ? STEPS[currentIdx - 1] : null;
    const nextStep = currentIdx < STEPS.length - 1 ? STEPS[currentIdx + 1] : null;

    // Mark current step as visited
    const visited = loadJson(STORAGE_VISITED);
    visited[currentStep.num] = true;
    saveJson(STORAGE_VISITED, visited);

    // Apply entrance animation based on travel direction, then clean up so body has no lingering transform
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

    // Hide legacy "/0_intro" box on 0_undervisere.html if present
    document.querySelectorAll('a[href="/0_intro"]').forEach((a) => {
      const li = a.closest('li.timeline-item');
      if (li) li.classList.add('ekf-hide-legacy');
    });

    // 1. Build Transition Veil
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
      // Force reflow before activating
      void veil.offsetWidth;
      veil.classList.add('is-active');

      window.setTimeout(() => {
        window.location.href = targetStep.file;
      }, 260);
    }

    // 2. Build Sticky Top Journey Rail
    const pct = Math.round(((currentIdx) / (STEPS.length - 1)) * 100);
    const rail = document.createElement('nav');
    rail.className = 'ekf-rail';
    rail.setAttribute('aria-label', 'Introprogram forløb');

    rail.innerHTML = `
      <div class="ekf-rail-inner">
        <a class="ekf-brand-mini" href="${STEPS[0].file}" data-ekf-step="1" title="Start ved Trin 1">
          <span class="ekf-brand-box">EK</span>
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
              const isDone = !isCurrent && Boolean(visited[s.num]);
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
          <button type="button" class="ekf-btn-rail is-map" id="ekf-open-map" aria-expanded="false">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
            Forløbskort
          </button>
          <a class="ekf-btn-rail" href="${MOODLE_SECTION_URL}" title="Tilbage til Introprogram på Moodle">
            Moodle ↗
          </a>
        </div>
      </div>
      <div class="ekf-scroll-progress"><div class="ekf-scroll-progress-bar" id="ekf-scroll-bar"></div></div>
    `;
    document.body.insertBefore(rail, document.body.firstChild);

    // Animate thread fill smoothly on load
    requestAnimationFrame(() => {
      const fill = document.getElementById('ekf-thread-fill');
      if (fill) fill.style.width = `${pct}%`;
    });

    // Live scroll reading progress bar
    const scrollBar = document.getElementById('ekf-scroll-bar');
    function updateScroll() {
      if (!scrollBar) return;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 100;
      scrollBar.style.width = `${ratio}%`;
    }
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    // 3. Build Floating Smart Edge Arrows (Desktop)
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
      // On Step 5, right edge arrow points to Step 6 on Moodle (Præsenter dig selv)
      const forumTask = MOODLE_TASKS[0];
      const nextEdge = document.createElement('a');
      nextEdge.className = 'ekf-edge-nav is-next';
      nextEdge.href = forumTask.url;
      nextEdge.innerHTML = `
        <span class="ekf-edge-icon">${arrowSvg('next')}</span>
        <span class="ekf-edge-meta">
          <small>Videre på Moodle · Trin 6</small>
          <strong>Præsenter dig selv</strong>
        </span>
      `;
      document.body.appendChild(nextEdge);
    }

    // 4. Build Bottom Journey Dock (or Step 5 Moodle Launchpad)
    const moodleClicked = loadJson(STORAGE_MOODLE);
    const dock = document.createElement('section');
    dock.className = 'ekf-dock';
    dock.setAttribute('aria-label', 'Næste skridt i introprogrammet');

    const pipsHtml = STEPS.map((s, i) => {
      const cls = i === currentIdx ? 'is-current' : visited[s.num] ? 'is-done' : '';
      return `<span class="ekf-pip ${cls}" title="${s.title}"></span>`;
    }).join('');

    if (nextStep) {
      dock.innerHTML = `
        <div class="ekf-dock-card">
          <div class="ekf-dock-top">
            <span class="ekf-dock-kicker">INTROPROGRAM · TRIN ${currentStep.num} AF ${STEPS.length} GENNEMGÅET</span>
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
                : `<button type="button" class="ekf-btn-sec" data-ekf-open-map>⊞ Se hele forløbskortet</button>`
              }
              <a class="ekf-btn-sec" href="${MOODLE_SECTION_URL}">Tilbage til Moodle ↗</a>
            </div>
          </div>
        </div>
      `;
    } else {
      // Step 5 (Mød os) — Full Moodle Launchpad!
      const forumTask = MOODLE_TASKS[0];
      const otherTasks = MOODLE_TASKS.slice(1);
      dock.innerHTML = `
        <div class="ekf-dock-card">
          <div class="ekf-dock-top">
            <span class="ekf-dock-kicker">DU ER IGENNEM ALLE 5 INTRO-GUIDES · KLAR TIL MOODLE</span>
            <div class="ekf-dock-pips">${pipsHtml}</div>
          </div>
          <h2 class="ekf-launchpad-title">Næste skridt: Præsentér dig selv &amp; tag de 4 quizzer</h2>
          <p class="ekf-launchpad-sub">
            Start med at sige hej til dine medstuderende på Moodle, tag derefter de fire korte quizzer (ubegrænsede forsøg), og udfyld spørgeskemaet om tider til teamsamarbejde.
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
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="ekf-btn-sec" data-ekf-open-map>⊞ Åbn forløbskort</button>
              <a class="ekf-btn-sec" href="${MOODLE_SECTION_URL}">Tilbage til Moodle Introprogram ↗</a>
            </div>
          </div>
        </div>
      `;
    }
    document.body.appendChild(dock);

    // 5. Build Interactive Mindmap / Forløbskort Overlay
    const visitedCount = STEPS.filter((s) => visited[s.num]).length;
    const mapOverlay = document.createElement('div');
    mapOverlay.className = 'ekf-map-overlay';
    mapOverlay.id = 'ekf-map-overlay';
    mapOverlay.setAttribute('role', 'dialog');
    mapOverlay.setAttribute('aria-modal', 'true');
    mapOverlay.setAttribute('aria-label', 'Introprogram Forløbskort');

    mapOverlay.innerHTML = `
      <div class="ekf-map-shell">
        <div class="ekf-map-header">
          <div>
            <h2>Forløbskort — Introprogram F27</h2>
            <p>Du har besøgt <strong>${visitedCount} af ${STEPS.length}</strong> guides. Klik på et punkt for at glide direkte dertil, eller hop videre til Moodle.</p>
          </div>
          <button type="button" class="ekf-map-close" id="ekf-close-map">LUK [ESC]</button>
        </div>

        <div class="ekf-map-section-label">DEL 1 · DE 5 INTRO-GUIDES (GLID IGENNEM I RÆKKEFØLGE)</div>
        <div class="ekf-map-flow-row">
          ${STEPS.map((s, i) => {
            const isCurrent = i === currentIdx;
            const isDone = !isCurrent && Boolean(visited[s.num]);
            const cls = isCurrent ? 'is-current' : isDone ? 'is-done' : '';
            const statusTxt = isCurrent ? 'DU ER HER' : isDone ? 'BESØGT ✓' : 'NÆSTE';
            return `
              <a class="ekf-map-node ${cls}" href="${s.file}" data-ekf-step="${s.num}">
                <div>
                  <div class="ekf-map-node-head">
                    <span class="ekf-map-num">TRIN 0${s.num}</span>
                    <span class="ekf-map-status">${statusTxt}</span>
                  </div>
                  <h3>${s.title.replace(/^\d+\.\s*/, '')}</h3>
                  <p>${s.desc}</p>
                </div>
                <div class="ekf-map-node-go">
                  <span>${isCurrent ? 'Aktuel side' : 'Glid hertil'}</span>
                  <span>${isCurrent ? '●' : '→'}</span>
                </div>
              </a>
            `;
          }).join('')}
        </div>

        <svg class="ekf-map-bridge" viewBox="0 0 1000 58" preserveAspectRatio="none" aria-hidden="true">
          <path class="ekf-bridge-line" d="M 900 0 L 900 28 L 166 28 L 166 58" />
          <path class="ekf-bridge-line" d="M 500 28 L 500 58" />
          <path class="ekf-bridge-line" d="M 834 28 L 834 58" />
        </svg>

        <div class="ekf-map-section-label">DEL 2 · AKTIVITETER &amp; QUIZZER PÅ MOODLE</div>
        <div class="ekf-map-moodle-row">
          ${MOODLE_TASKS.map((t) => {
            const isClicked = Boolean(moodleClicked[t.id]);
            return `
              <a class="ekf-moodle-item ${isClicked ? 'is-clicked' : ''}" href="${t.url}" target="_blank" rel="noopener" data-ekf-moodle="${t.id}">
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

        <div class="ekf-dock-footer-bar" style="margin-top:24px;">
          <span style="font-family:'IBM Plex Mono',monospace; font-size:12px; color:#94a3b8;">
            GENVEJE: ← / → SKIFT TRIN · M ÅBN/LUK FORLØBSKORT · ESC LUK
          </span>
          <a class="ekf-btn-sec" href="${MOODLE_SECTION_URL}">Gå til Moodle Introprogram ↗</a>
        </div>
      </div>
    `;
    document.body.appendChild(mapOverlay);

    // Map overlay controls
    const openMapBtn = document.getElementById('ekf-open-map');
    const closeMapBtn = document.getElementById('ekf-close-map');

    function setMapOpen(open) {
      mapOverlay.classList.toggle('is-open', open);
      if (openMapBtn) openMapBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (openMapBtn) openMapBtn.addEventListener('click', () => setMapOpen(true));
    if (closeMapBtn) closeMapBtn.addEventListener('click', () => setMapOpen(false));
    document.querySelectorAll('[data-ekf-open-map]').forEach((btn) => {
      btn.addEventListener('click', () => setMapOpen(true));
    });
    mapOverlay.addEventListener('click', (e) => {
      if (e.target === mapOverlay) setMapOpen(false);
    });

    // Intercept all internal step links for kinetic spatial glide
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-ekf-step]');
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const num = Number(link.dataset.ekfStep);
      const target = STEPS.find((s) => s.num === num);
      if (!target) return;
      e.preventDefault();
      if (target.num === currentStep.num) {
        setMapOpen(false);
        return;
      }
      glideToStep(target);
    });

    // Track Moodle task clicks in localStorage
    document.addEventListener('click', (e) => {
      const mLink = e.target.closest('a[data-ekf-moodle]');
      if (!mLink) return;
      const id = mLink.dataset.ekfMoodle;
      const state = loadJson(STORAGE_MOODLE);
      state[id] = true;
      saveJson(STORAGE_MOODLE, state);
      mLink.classList.add('is-clicked');
    });

    // Keyboard shortcuts: Left / Right arrow to glide, M for map, Esc to close
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'Escape' && mapOverlay.classList.contains('is-open')) {
        setMapOpen(false);
        return;
      }
      if ((e.key === 'm' || e.key === 'M') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setMapOpen(!mapOverlay.classList.contains('is-open'));
        return;
      }
      if (mapOverlay.classList.contains('is-open')) return;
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
