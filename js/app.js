(function () {
  "use strict";

  const STORAGE_KEY = "my_english_study_v1";
  const DATA = window.STUDY_DATA;
  if (!DATA || !Array.isArray(DATA.units)) {
    throw new Error("STUDY_DATA failed to load.");
  }

  const VERBS_BANK = window.STUDY_VERBS_BANK || [];
  const WORD_BANK = window.STUDY_WORD_BANK || [];
  const verbByBase = new Map();
  for (const row of VERBS_BANK) {
    if (!verbByBase.has(row[0])) verbByBase.set(row[0], row);
  }
  const ALL_LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");

  const lessonWordByText = new Map();
  const allWords = DATA.units.flatMap((unit) =>
    unit.words.map((w) => {
      const item = {
        ...w,
        unitId: unit.id,
        unitNumber: unit.number,
        unitTitle: unit.title,
        level: unit.level
      };
      if (!lessonWordByText.has(w.word.toLowerCase())) lessonWordByText.set(w.word.toLowerCase(), item);
      return item;
    })
  );

  function getTodayKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function createDefaultState() {
    return {
      activeView: "home",
      activeLevel: "all",
      theme: "emerald",
      themeVersion: 2,
      activeUnitId: DATA.units[0].id,
      activeUnitTab: "words",
      speechRate: 1,
      voiceName: "",
      completedTabs: {},
      readingAnswers: {},
      quizScores: {},
      knownWords: {},
      reviewWords: {},
      dailyChecklist: { date: getTodayKey(), done: {} },
      streakDays: 0,
      lastStudyDate: "",
      notebook: []
    };
  }

  const PAGE_BY_VIEW = {
    home: "index.html",
    unit: "lessons.html",
    flashcards: "flashcards.html",
    reference: "reference.html",
    verbs: "verbs.html",
    wordbank: "words.html",
    notebook: "notebook.html",
    book: "book.html"
  };

  function getBodyPage() {
    return (document.body && document.body.dataset && document.body.dataset.page) || "";
  }

  function navigateToView(viewName, extraQuery) {
    const current = getBodyPage();
    if (current && current !== viewName && PAGE_BY_VIEW[viewName] && window.location) {
      window.location.href = PAGE_BY_VIEW[viewName] + (extraQuery || "");
      return true;
    }
    return false;
  }

  function loadState() {
    const defaults = createDefaultState();
    let merged = defaults;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        merged = { ...defaults, ...parsed };
        if (!parsed.themeVersion || parsed.themeVersion < 2) {
          if (!parsed.theme || parsed.theme === "ocean") {
            merged.theme = "emerald";
          }
        }
        merged.themeVersion = 2;
      }
      if (!merged.dailyChecklist || merged.dailyChecklist.date !== getTodayKey()) {
        merged.dailyChecklist = { date: getTodayKey(), done: {} };
      }
    } catch (_) {
      merged = defaults;
    }
    const pageView = getBodyPage();
    if (pageView && PAGE_BY_VIEW[pageView]) {
      merged.activeView = pageView;
    }
    try {
      if (window.location && window.location.search) {
        const params = new URLSearchParams(window.location.search);
        const unitParam = params.get("unit");
        if (unitParam && DATA.units.some((u) => u.id === unitParam)) {
          merged.activeUnitId = unitParam;
          merged.activeUnitTab = "words";
        }
      }
    } catch (_) {
      // Ignore query parse failures in restricted environments.
    }
    return merged;
  }

  let state = loadState();
  let flashcardFilter = "all";
  let flashcardIndex = 0;
  let flashcardFlipped = false;
  let activeSpeechResult = {};
  let verbSearchQuery = "";
  let homeQuickQuery = "";
  let spotlightOffset = 0;
  let verbsBankState = { type: "all", sort: "common", letter: "all", query: "", limit: 250 };
  let wordBankState = { filter: "all", letter: "all", query: "", limit: 250 };

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage errors if running in strict private mode.
    }
  }

  function recordStudyActivity() {
    const today = getTodayKey();
    if (state.lastStudyDate === today) return;
    if (!state.lastStudyDate) {
      state.streakDays = 1;
    } else {
      const prev = new Date(state.lastStudyDate + "T00:00:00");
      const curr = new Date(today + "T00:00:00");
      const diffDays = Math.round((curr - prev) / 86400000);
      state.streakDays = diffDays === 1 ? state.streakDays + 1 : 1;
    }
    state.lastStudyDate = today;
    saveState();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function uiIcon(name, size = 15, extraClass = "") {
    const cls = extraClass ? `ui-icon ${extraClass}` : "ui-icon";
    const attr = `class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
    const paths = {
      volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
      turtle: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
      sparkle: '<path d="M12 3l1.9 5.2L19 10l-5.1 1.8L12 17l-1.9-5.2L5 10l5.1-1.8Z"/>',
      book: '<path d="M2 4.5h6.5A3.5 3.5 0 0 1 12 8v12a2.5 2.5 0 0 0-2.5-2.5H2z"/><path d="M22 4.5h-6.5A3.5 3.5 0 0 0 12 8v12a2.5 2.5 0 0 1 2.5-2.5H22z"/>',
      layers: '<rect width="16" height="12" x="4" y="8" rx="2"/><path d="M7 4h10"/>',
      flame: '<path d="M12 3c.5 3.5-2.5 5-2.5 8a4.5 4.5 0 0 0 9 0c0-3-2-5.5-2-7.5-1.5 1-2.5 2-4.5-.5Z"/>',
      database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
      repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
      shuffle: '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/>',
      mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
      download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
      upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
      printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
      award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>'
    };
    return `<svg ${attr}>${paths[name] || ""}</svg>`;
  }

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2600);
  }

  // --- Audio / Web Speech API ---
  let availableVoices = [];

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices() || [];
    availableVoices = voices.filter((v) => /^en([-_]|$)/i.test(v.lang));
    const select = document.getElementById("voiceSelect");
    if (!select) return;
    const current = state.voiceName;
    const options = ['<option value="">Default English Voice</option>'].concat(
      availableVoices.map((v) => {
        const selected = v.name === current ? " selected" : "";
        return `<option value="${escapeHtml(v.name)}"${selected}>${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`;
      })
    );
    select.innerHTML = options.join("");
  }

  function speakText(text) {
    if (!text) return;
    if (!("speechSynthesis" in window)) {
      showToast("Voice audio is not supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = state.speechRate;
    if (state.voiceName) {
      const match = availableVoices.find((v) => v.name === state.voiceName);
      if (match) utter.voice = match;
    }
    window.speechSynthesis.speak(utter);
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  // --- Progress Helpers ---
  function getUnitTabDone(unitId, tab) {
    return Boolean(state.completedTabs[unitId] && state.completedTabs[unitId][tab]);
  }

  function markUnitTabDone(unitId, tab) {
    if (!state.completedTabs[unitId]) state.completedTabs[unitId] = {};
    state.completedTabs[unitId][tab] = true;
    recordStudyActivity();
    saveState();
  }

  function getOverallProgress() {
    const tabs = ["words", "grammar", "reading", "speaking", "quiz"];
    const totalSteps = DATA.units.length * tabs.length;
    let doneCount = 0;
    for (const unit of DATA.units) {
      for (const t of tabs) {
        if (getUnitTabDone(unit.id, t)) doneCount += 1;
      }
    }
    return {
      doneCount,
      totalSteps,
      percent: totalSteps ? Math.round((doneCount / totalSteps) * 100) : 0
    };
  }

  function getCurrentUnit() {
    return DATA.units.find((u) => u.id === state.activeUnitId) || DATA.units[0];
  }

  // --- Rendering ---
  function updateChrome() {
    if (document.documentElement) {
      document.documentElement.setAttribute("data-theme", state.theme || "emerald");
    }
    const themeSelect = document.getElementById("themeSelect");
    if (themeSelect) themeSelect.value = state.theme || "emerald";

    const prog = getOverallProgress();
    const fill = document.getElementById("sidebarProgressFill");
    const text = document.getElementById("sidebarProgressText");
    const streak = document.getElementById("sidebarStreakText");
    const track = document.querySelector(".progress-track");

    if (fill) fill.style.width = `${prog.percent}%`;
    if (text) text.textContent = `${prog.percent}%`;
    if (track) track.setAttribute("aria-valuenow", String(prog.percent));
    if (streak) {
      streak.textContent =
        state.streakDays > 0
          ? `Study streak: ${state.streakDays} day${state.streakDays === 1 ? "" : "s"}`
          : "Start your first lesson today";
    }

    document.querySelectorAll(".nav-item[data-view], .mobile-nav-btn[data-view]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === state.activeView);
    });

    const speedBtn = document.getElementById("speedToggleBtn");
    if (speedBtn) {
      const isSlow = state.speechRate < 1;
      speedBtn.classList.toggle("is-slow", isSlow);
      speedBtn.innerHTML = isSlow
        ? `${uiIcon("turtle", 15)}<span>Slow Speed (0.7x)</span>`
        : `${uiIcon("volume", 15)}<span>Normal Speed</span>`;
    }

    const titleEl = document.getElementById("pageTitle");
    const subEl = document.getElementById("pageSubtitle");
    const unit = getCurrentUnit();

    const titles = {
      home: ["Today's Study", "Seang Book English — English-only study from Beginner (A1) to Advanced (C1)"],
      unit: [`Unit ${unit.number}: ${unit.title}`, `${unit.levelLabel} • ${unit.subtitle}`],
      flashcards: ["Word Flashcards", "Click a card to see the meaning and listen"],
      reference: ["Tenses & Verbs Reference", "All 12 English tenses, 54 irregular verbs, and question words"],
      verbs: ["V1 V2 V3 Verbs", `All ${VERBS_BANK.length.toLocaleString()} English verbs (Base, Past, Past Participle, -ing)`],
      wordbank: ["14,500+ English Words", `Browse and search ${WORD_BANK.length.toLocaleString()} English words in one page`],
      notebook: ["My Personal Notebook", "Save your own English words and practice sentences"],
      book: ["Seang Book English", "Read all 26 units (A1–C1) & reference charts, or print as PDF"]
    };
    const [t, s] = titles[state.activeView] || titles.home;
    if (titleEl) titleEl.textContent = t;
    if (subEl) subEl.textContent = s;
  }

  function getLevelUnits() {
    if (!state.activeLevel || state.activeLevel === "all") return DATA.units;
    return DATA.units.filter((u) => u.level === state.activeLevel);
  }

  function renderLevelPills() {
    const levels = DATA.levels || [{ id: "all", label: "All Units" }];
    return `
      <div class="level-filter-bar" aria-label="Filter by level">
        ${levels
          .map(
            (lvl) => `
            <button type="button" class="level-pill ${state.activeLevel === lvl.id ? "is-active" : ""}" data-action="select-level" data-level="${escapeHtml(lvl.id)}">
              ${escapeHtml(lvl.label)}
            </button>
          `
          )
          .join("")}
      </div>
    `;
  }

  function buildHomeQuickResults(query) {
    const q = (query || "").trim().toLowerCase();
    if (!q) {
      return `
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">
          <button type="button" class="btn btn-soft btn-sm" data-action="go-view" data-view="verbs">${uiIcon("repeat", 14)} Open All ${VERBS_BANK.length.toLocaleString()} V1 · V2 · V3 Verbs</button>
          <button type="button" class="btn btn-soft btn-sm" data-action="go-view" data-view="wordbank">${uiIcon("sparkle", 14)} Open All ${WORD_BANK.length.toLocaleString()} Words Page</button>
        </div>
      `;
    }

    const matches = [];
    const seen = new Set();

    for (const v of VERBS_BANK) {
      if (v[0].includes(q) || v[1].includes(q) || v[2].includes(q)) {
        seen.add(v[0]);
        matches.push({ word: v[0], verb: v, lesson: lessonWordByText.get(v[0]) || null });
        if (matches.length >= 8) break;
      }
    }
    if (matches.length < 8) {
      for (let i = 0; i < WORD_BANK.length; i++) {
        const w = WORD_BANK[i];
        if (!seen.has(w) && w.includes(q)) {
          seen.add(w);
          matches.push({ word: w, verb: verbByBase.get(w) || null, lesson: lessonWordByText.get(w) || null, rank: i + 1 });
          if (matches.length >= 8) break;
        }
      }
    }

    if (!matches.length) {
      return `<p style="margin:8px 0 0;color:var(--text-muted)">No word or verb matched "${escapeHtml(query)}".</p>`;
    }

    return matches
      .map((m) => {
        const vHtml = m.verb
          ? `<span class="v-pill v1-pill">V1 ${escapeHtml(m.verb[0])}</span> <span class="v-pill v2-pill">V2 ${escapeHtml(m.verb[1])}</span> <span class="v-pill v3-pill">V3 ${escapeHtml(m.verb[2])}</span>`
          : "";
        const meaningHtml = m.lesson
          ? `<div style="font-size:0.86rem;color:var(--text-muted);margin-top:4px">Unit ${m.lesson.unitNumber}: ${escapeHtml(m.lesson.meaning)}</div>`
          : m.rank
          ? `<div style="font-size:0.84rem;color:var(--text-muted);margin-top:4px">Word rank #${m.rank}</div>`
          : "";
        return `
          <div class="quick-result-item">
            <div>
              <strong>${escapeHtml(m.word)}</strong> ${vHtml}
              ${meaningHtml}
            </div>
            <div style="display:flex;gap:6px">
              <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(m.verb ? `${m.verb[0]}, ${m.verb[1]}, ${m.verb[2]}` : m.word)}" aria-label="Listen">${uiIcon("volume", 14)}</button>
              <button type="button" class="btn btn-secondary btn-sm" data-action="save-bank-word" data-word="${escapeHtml(m.word)}" aria-label="Save to notebook">+</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function getDailySeed() {
    const parts = getTodayKey().split("-").map(Number);
    return (parts[0] * 372 + parts[1] * 31 + parts[2]) + spotlightOffset;
  }

  function getCompletedUnitsCount() {
    const tabs = ["words", "grammar", "reading", "speaking", "quiz"];
    return DATA.units.filter((u) => tabs.every((t) => getUnitTabDone(u.id, t))).length;
  }

  function renderHome() {
    const unit = getCurrentUnit();
    const prog = getOverallProgress();
    const knownCount = Object.keys(state.knownWords).length;
    const completedUnits = getCompletedUnitsCount();
    const filteredUnits = getLevelUnits();
    const seed = getDailySeed();
    const dailyWord = allWords[seed % allWords.length];
    const irregVerbs = (DATA.reference && DATA.reference.irregularVerbs) || [];
    const dailyVerb = irregVerbs.length ? irregVerbs[(seed * 3) % irregVerbs.length] : null;

    const checklistHtml = DATA.dailySteps
      .map((step) => {
        const done = Boolean(state.dailyChecklist.done[step.id]);
        return `
          <button type="button" class="check-item ${done ? "is-done" : ""}" data-action="toggle-daily" data-step-id="${escapeHtml(step.id)}">
            <span class="check-box" aria-hidden="true">${done ? "✓" : ""}</span>
            <div>
              <div class="check-title">${escapeHtml(step.title)}</div>
              <div class="check-desc">${escapeHtml(step.description)}</div>
            </div>
          </button>
        `;
      })
      .join("");

    const unitsHtml = filteredUnits
      .map((u) => {
        const tabs = ["words", "grammar", "reading", "speaking", "quiz"];
        const doneTabs = tabs.filter((t) => getUnitTabDone(u.id, t)).length;
        const isComplete = doneTabs === tabs.length;
        const dots = tabs
          .map((t) => `<span class="mini-dot ${getUnitTabDone(u.id, t) ? "is-done" : ""}"></span>`)
          .join("");
        return `
          <button type="button" class="unit-card lvl-${escapeHtml(u.level)}" data-action="open-unit" data-unit-id="${escapeHtml(u.id)}">
            <div class="unit-card-top">
              <span class="unit-badge lvl-${escapeHtml(u.level)}">Unit ${u.number} • ${escapeHtml(u.levelLabel)}</span>
              <span class="unit-status ${isComplete ? "is-complete" : ""}">
                ${isComplete ? "Completed ✓" : `${doneTabs} / 5 parts`}
              </span>
            </div>
            <h3 class="unit-card-title">${escapeHtml(u.title)}</h3>
            <p class="unit-card-sub">${escapeHtml(u.subtitle)}</p>
            <div class="mini-dots" aria-hidden="true">${dots}</div>
          </button>
        `;
      })
      .join("");

    const dailyVerbCard = dailyVerb
      ? `
        <div class="spotlight-card">
          <div class="spotlight-top">
            <span class="unit-badge">Verb Spotlight</span>
            <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(`${dailyVerb.base}, ${dailyVerb.past}, ${dailyVerb.participle}. ${dailyVerb.example}`)}">${uiIcon("volume", 14)} Listen</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:2px">
            <span class="v-pill v1-pill">V1 ${escapeHtml(dailyVerb.base)}</span>
            <span class="v-pill v2-pill">V2 ${escapeHtml(dailyVerb.past)}</span>
            <span class="v-pill v3-pill">V3 ${escapeHtml(dailyVerb.participle)}</span>
          </div>
          <div style="font-size:0.94rem;color:var(--text-muted)">"${escapeHtml(dailyVerb.example)}"</div>
        </div>
      `
      : "";

    return `
      <section class="hero-card">
        <div>
          <span class="hero-eyebrow">Your Personal English Space</span>
          <h2 class="hero-title">Welcome! Ready for 15 minutes of English?</h2>
          <p class="hero-text">
            You finished <strong>${prog.doneCount} of ${prog.totalSteps}</strong> lesson parts and learned
            <strong>${knownCount}</strong> words so far. Take it slowly and speak out loud!
          </p>
        </div>
        <div>
          <button type="button" class="btn btn-hero" data-action="open-unit" data-unit-id="${escapeHtml(unit.id)}">
            Continue Unit ${unit.number}: ${escapeHtml(unit.title)} →
          </button>
        </div>
      </section>

      <section class="stats-grid" aria-label="Your study stats">
        <button type="button" class="stat-card stat-button stat-indigo" data-action="go-view" data-view="unit">
          <div class="stat-head">
            <div class="stat-value">${completedUnits} / ${DATA.units.length}</div>
            <span class="stat-icon">${uiIcon("book", 16)}</span>
          </div>
          <div class="stat-label">Units Completed</div>
        </button>
        <button type="button" class="stat-card stat-button stat-emerald" data-action="go-view" data-view="flashcards">
          <div class="stat-head">
            <div class="stat-value">${knownCount} / ${allWords.length}</div>
            <span class="stat-icon">${uiIcon("layers", 16)}</span>
          </div>
          <div class="stat-label">Lesson Words Known</div>
        </button>
        <div class="stat-card stat-amber">
          <div class="stat-head">
            <div class="stat-value">${state.streakDays || 0} Day${state.streakDays === 1 ? "" : "s"}</div>
            <span class="stat-icon">${uiIcon("flame", 16)}</span>
          </div>
          <div class="stat-label">Study Streak</div>
        </div>
        <button type="button" class="stat-card stat-button stat-sky" data-action="go-view" data-view="wordbank">
          <div class="stat-head">
            <div class="stat-value">${WORD_BANK.length.toLocaleString()}</div>
            <span class="stat-icon">${uiIcon("database", 16)}</span>
          </div>
          <div class="stat-label">Words + ${VERBS_BANK.length.toLocaleString()} Verbs</div>
        </button>
      </section>

      <section class="quick-finder-card">
        <h2 style="margin:0;font-size:1.1rem">Quick Word &amp; V1 · V2 · V3 Finder</h2>
        <p style="margin:2px 0 0;color:var(--text-muted);font-size:0.88rem">
          Search any of ${WORD_BANK.length.toLocaleString()} words or ${VERBS_BANK.length.toLocaleString()} verbs right here:
        </p>
        <div class="search-field is-wide">
          ${uiIcon("search", 16, "search-field-icon")}
          <input id="homeQuickSearchInput" class="ref-search-input quick-finder-input" type="search" value="${escapeHtml(homeQuickQuery)}" placeholder="Type any word or verb (e.g. went, achieve)..." />
        </div>
        <div id="homeQuickResults" class="quick-finder-results">${buildHomeQuickResults(homeQuickQuery)}</div>
      </section>

      <section class="card" style="margin-bottom:20px">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">
          <h2 style="margin:0;font-size:1.1rem">Today's Spotlight Practice</h2>
          <button type="button" class="btn btn-secondary btn-sm" data-action="shuffle-spotlight">${uiIcon("shuffle", 14)} Try Another</button>
        </div>
        <div class="spotlight-grid">
          <div class="spotlight-card">
            <div class="spotlight-top">
              <span class="unit-badge lvl-${escapeHtml(dailyWord.level)}">Unit ${dailyWord.unitNumber} • ${escapeHtml(dailyWord.part)}</span>
              <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(`${dailyWord.word}. ${dailyWord.example}`)}">${uiIcon("volume", 14)} Listen</button>
            </div>
            <div class="spotlight-word">${escapeHtml(dailyWord.word)}</div>
            <div style="font-size:0.94rem">${escapeHtml(dailyWord.meaning)}</div>
            <div style="font-size:0.88rem;color:var(--text-muted)">"${escapeHtml(dailyWord.example)}"</div>
          </div>
          ${dailyVerbCard}
        </div>
      </section>

      <div class="card">
        <h2 style="margin-top:0">Today's 4-Step Study Plan</h2>
        <p style="margin-top:0;color:var(--text-muted)">Click each step when you finish it today:</p>
        <div class="checklist-grid">${checklistHtml}</div>
      </div>

      <h2 class="section-heading">
        <span>All ${DATA.units.length} Units (Beginner A1 to Advanced C1)</span>
        <button type="button" class="btn btn-secondary btn-sm" data-action="go-view" data-view="book">${uiIcon("book", 14)} Open Full Book View</button>
      </h2>
      ${renderLevelPills()}
      <div class="units-grid">${unitsHtml}</div>
    `;
  }

  function renderUnit() {
    const unit = getCurrentUnit();
    const tabs = [
      { id: "words", label: "1. Words" },
      { id: "grammar", label: "2. Grammar" },
      { id: "reading", label: "3. Reading" },
      { id: "speaking", label: "4. Speaking" },
      { id: "quiz", label: "5. Quiz" }
    ];

    const unitPills = getLevelUnits()
      .map(
        (u) => `
        <button type="button" class="unit-pill ${u.id === unit.id ? "is-active" : ""}" data-action="select-unit" data-unit-id="${escapeHtml(u.id)}">
          Unit ${u.number}
        </button>
      `
      )
      .join("");

    const tabButtons = tabs
      .map((t) => {
        const isActive = state.activeUnitTab === t.id;
        const isDone = getUnitTabDone(unit.id, t.id);
        return `
          <button type="button" class="tab-btn ${isActive ? "is-active" : ""}" data-action="select-tab" data-tab="${t.id}">
            <span>${t.label}</span>
            ${isDone ? '<span class="tab-done-mark" aria-label="Done">✓</span>' : ""}
          </button>
        `;
      })
      .join("");

    let bodyHtml = "";
    if (state.activeUnitTab === "words") bodyHtml = renderWordsTab(unit);
    else if (state.activeUnitTab === "grammar") bodyHtml = renderGrammarTab(unit);
    else if (state.activeUnitTab === "reading") bodyHtml = renderReadingTab(unit);
    else if (state.activeUnitTab === "speaking") bodyHtml = renderSpeakingTab(unit);
    else bodyHtml = renderQuizTab(unit);

    const currentIdx = tabs.findIndex((t) => t.id === state.activeUnitTab);
    const nextTab = tabs[currentIdx + 1];
    const nextUnit = DATA.units[unit.number]; // unit.number is 1-based

    const footerRight = nextTab
      ? `<button type="button" class="btn btn-primary" data-action="complete-and-next" data-unit-id="${escapeHtml(unit.id)}" data-current-tab="${state.activeUnitTab}" data-next-tab="${nextTab.id}">
           Mark Done &amp; Go to ${nextTab.label} →
         </button>`
      : nextUnit
      ? `<button type="button" class="btn btn-primary" data-action="open-unit" data-unit-id="${escapeHtml(nextUnit.id)}">
           Start Unit ${nextUnit.number}: ${escapeHtml(nextUnit.title)} →
         </button>`
      : `<button type="button" class="btn btn-primary" data-action="go-view" data-view="home">
           Back to Today's Study ✓
         </button>`;

    return `
      ${renderLevelPills()}
      <div class="unit-switcher" aria-label="Switch unit">${unitPills}</div>
      <div class="unit-banner">
        <span class="unit-badge lvl-${escapeHtml(unit.level)}">Unit ${unit.number} • ${escapeHtml(unit.levelLabel)} • ~${unit.minutes} min</span>
        <h2>${escapeHtml(unit.title)}</h2>
        <p class="unit-goal"><strong>Goal:</strong> ${escapeHtml(unit.goal)}</p>
      </div>
      <div class="tab-bar" role="tablist">${tabButtons}</div>
      ${bodyHtml}
      <div class="unit-footer-nav">
        <button type="button" class="btn btn-secondary" data-action="mark-tab-done" data-unit-id="${escapeHtml(unit.id)}" data-tab="${state.activeUnitTab}">
          ${getUnitTabDone(unit.id, state.activeUnitTab) ? "Completed ✓" : "Mark This Part Done ✓"}
        </button>
        ${footerRight}
      </div>
    `;
  }

  function isWordInNotebook(wordText) {
    return state.notebook.some((n) => n.text.toLowerCase() === wordText.toLowerCase());
  }

  function renderInteractivePad(unit) {
    if (!unit.interactivePad) return "";
    const pad = unit.interactivePad;
    const btns = pad.items
      .map(
        (item) => `
        <button type="button" class="pad-btn" data-action="speak" data-text="${escapeHtml(item.speakText)}">
          <span class="pad-btn-label">${uiIcon("volume", 13)} ${escapeHtml(item.label)}</span>
          <span class="pad-btn-sub">${escapeHtml(item.sub)}</span>
        </button>
      `
      )
      .join("");
    return `
      <section class="sound-pad">
        <h3>${escapeHtml(pad.title)}</h3>
        <p class="sound-pad-hint">${escapeHtml(pad.hint)}</p>
        <div class="pad-grid">${btns}</div>
      </section>
    `;
  }

  function renderWordsTab(unit) {
    const cards = unit.words
      .map((w) => {
        const isKnown = Boolean(state.knownWords[w.id]);
        const saved = isWordInNotebook(w.word);
        return `
          <article class="word-card">
            <div class="word-top">
              <div>
                <span class="word-main">${escapeHtml(w.word)}</span>
                <span class="word-part">${escapeHtml(w.part)}</span>
              </div>
              <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(w.word)}">${uiIcon("volume", 13)} Word</button>
            </div>
            <div class="word-meaning">${escapeHtml(w.meaning)}</div>
            <div class="word-example-box">
              <span>${escapeHtml(w.example)}</span>
              <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(w.example)}" aria-label="Listen to example">${uiIcon("volume", 13)}</button>
            </div>
            <div class="word-tip"><strong>Tip:</strong> ${escapeHtml(w.tip)}</div>
            <div class="word-actions">
              <button type="button" class="btn btn-sm ${isKnown ? "btn-soft" : "btn-secondary"}" data-action="toggle-known" data-word-id="${escapeHtml(w.id)}">
                ${isKnown ? "I Know This ✓" : "Mark as Known"}
              </button>
              <button type="button" class="btn btn-sm btn-secondary" data-action="save-word-note" data-word-id="${escapeHtml(w.id)}" ${saved ? "disabled" : ""}>
                ${saved ? "In Notebook ✓" : "+ Save to Notebook"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    return `${renderInteractivePad(unit)}<div class="words-grid">${cards}</div>`;
  }

  function renderGrammarTab(unit) {
    const g = unit.grammar;
    const pointsHtml = g.points
      .map((p) => {
        const exHtml = p.examples
          .map(
            (ex) => `
            <li class="example-row">
              <span>${escapeHtml(ex)}</span>
              <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(ex)}">${uiIcon("volume", 13)} Listen</button>
            </li>
          `
          )
          .join("");
        return `
          <div class="grammar-point">
            <h3>${escapeHtml(p.heading)}</h3>
            <p style="margin:0 0 6px">${escapeHtml(p.explanation)}</p>
            <div class="pattern-box">${escapeHtml(p.pattern)}</div>
            <ul class="example-list">${exHtml}</ul>
          </div>
        `;
      })
      .join("");

    const mistakesHtml = g.mistakes
      .map(
        (m) => `
        <div class="mistake-row">
          <div class="mistake-wrong">✗ Wrong: ${escapeHtml(m.wrong)}</div>
          <div class="mistake-right">✓ Right: ${escapeHtml(m.right)}</div>
          <div class="mistake-why">${escapeHtml(m.why)}</div>
        </div>
      `
      )
      .join("");

    return `
      <div class="card">
        <h2 style="margin-top:0">${escapeHtml(g.title)}</h2>
        <p style="color:var(--text-muted);margin-top:0">${escapeHtml(g.summary)}</p>
        ${pointsHtml}
        <h3 style="margin:22px 0 8px">Common Mistakes to Avoid</h3>
        <div class="mistakes-box">${mistakesHtml}</div>
      </div>
    `;
  }

  function renderReadingTab(unit) {
    const r = unit.reading;
    const fullStory = r.text.join(" ");
    const savedAnswers = state.readingAnswers[unit.id] || {};

    const linesHtml = r.text
      .map(
        (line) => `
        <div class="story-line">
          <p>${escapeHtml(line)}</p>
          <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(line)}" aria-label="Listen to line">${uiIcon("volume", 13)}</button>
        </div>
      `
      )
      .join("");

    const questionsHtml = r.questions
      .map((item, qIdx) => {
        const chosen = savedAnswers[qIdx];
        const hasChosen = typeof chosen === "number";
        const optionsHtml = item.options
          .map((opt, optIdx) => {
            let cls = "quiz-option";
            if (hasChosen) {
              if (optIdx === item.answer) cls += " is-correct";
              else if (optIdx === chosen) cls += " is-wrong";
            }
            return `
              <button type="button" class="${cls}" data-action="answer-reading" data-unit-id="${escapeHtml(unit.id)}" data-q-idx="${qIdx}" data-opt-idx="${optIdx}">
                ${escapeHtml(opt)}
              </button>
            `;
          })
          .join("");
        return `
          <div class="quiz-question">
            <p class="quiz-q-text">${qIdx + 1}. ${escapeHtml(item.q)}</p>
            <div class="quiz-options">${optionsHtml}</div>
            ${hasChosen ? `<div class="quiz-feedback">${escapeHtml(item.why)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    return `
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px">
          <h2 style="margin:0">${escapeHtml(r.title)}</h2>
          <button type="button" class="btn btn-soft btn-sm" data-action="speak" data-text="${escapeHtml(fullStory)}">
            ${uiIcon("volume", 14)} Listen to Full Story
          </button>
        </div>
        <div class="story-paper">${linesHtml}</div>
        <h3 style="margin:22px 0 8px">Check Your Reading</h3>
        ${questionsHtml}
      </div>
    `;
  }

  function renderSpeakingTab(unit) {
    const sp = unit.speaking;
    const fullDialogue = sp.dialogue.map((d) => d.line).join(". ");
    const hasSpeechRec = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

    const dialogueHtml = sp.dialogue
      .map(
        (d) => `
        <div class="dialogue-row">
          <div>
            <span class="speaker-tag">${escapeHtml(d.speaker)}</span>
            <div class="dialogue-text">${escapeHtml(d.line)}</div>
          </div>
          <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(d.line)}">${uiIcon("volume", 13)} Listen</button>
        </div>
      `
      )
      .join("");

    const promptsHtml = sp.soloPrompts
      .map((prompt, idx) => {
        const heard = activeSpeechResult[idx];
        return `
          <div class="prompt-card">
            <div>
              <strong>Say this about yourself:</strong>
              <div style="font-size:1.05rem;margin-top:4px">${escapeHtml(prompt)}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(prompt.replace(/________/g, "..."))}">${uiIcon("volume", 13)} Hear Pattern</button>
              ${
                hasSpeechRec
                  ? `<button type="button" class="btn btn-secondary btn-sm" data-action="check-speech" data-prompt-idx="${idx}">${uiIcon("mic", 14)} Test Microphone</button>`
                  : ""
              }
            </div>
            ${heard ? `<div class="mic-result" style="width:100%"><strong>You said:</strong> "${escapeHtml(heard)}"</div>` : ""}
          </div>
        `;
      })
      .join("");

    return `
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">
          <div>
            <h2 style="margin:0">${escapeHtml(sp.title)}</h2>
            <p style="margin:4px 0 0;color:var(--text-muted)">${escapeHtml(sp.scene)}</p>
          </div>
          <button type="button" class="btn btn-soft btn-sm" data-action="speak" data-text="${escapeHtml(fullDialogue)}">
            ${uiIcon("volume", 14)} Listen to Whole Conversation
          </button>
        </div>

        <p style="margin:14px 0 0;color:var(--text-muted);font-size:0.92rem">
          <strong>Tip:</strong> Switch to <strong>Slow Speed (0.7x)</strong> at the top if you want slower speaking, then repeat each line out loud!
        </p>

        <div class="dialogue-list">${dialogueHtml}</div>

        <h3 style="margin:22px 0 8px">Practice Speaking Alone</h3>
        <div class="solo-prompts">${promptsHtml}</div>
      </div>
    `;
  }

  function renderQuizTab(unit) {
    const saved = state.quizScores[unit.id] || { answers: {} };
    const answers = saved.answers || {};
    let correctCount = 0;
    let answeredCount = 0;

    const qHtml = unit.quiz
      .map((item, qIdx) => {
        const chosen = answers[qIdx];
        const hasChosen = typeof chosen === "number";
        if (hasChosen) {
          answeredCount += 1;
          if (chosen === item.answer) correctCount += 1;
        }
        const optionsHtml = item.options
          .map((opt, optIdx) => {
            let cls = "quiz-option";
            if (hasChosen) {
              if (optIdx === item.answer) cls += " is-correct";
              else if (optIdx === chosen) cls += " is-wrong";
            }
            return `
              <button type="button" class="${cls}" data-action="answer-quiz" data-unit-id="${escapeHtml(unit.id)}" data-q-idx="${qIdx}" data-opt-idx="${optIdx}">
                ${escapeHtml(opt)}
              </button>
            `;
          })
          .join("");
        return `
          <div class="quiz-question">
            <p class="quiz-q-text">${qIdx + 1}. ${escapeHtml(item.q)}</p>
            <div class="quiz-options">${optionsHtml}</div>
            ${hasChosen ? `<div class="quiz-feedback">${escapeHtml(item.why)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    const isPerfect = answeredCount === unit.quiz.length && correctCount === unit.quiz.length;

    return `
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">
          <div>
            <h2 style="margin:0">Unit ${unit.number} Quick Quiz</h2>
            <p style="margin:4px 0 0;color:var(--text-muted)">
              Score: <strong>${correctCount} / ${unit.quiz.length}</strong> (${answeredCount} answered)
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-action="reset-quiz" data-unit-id="${escapeHtml(unit.id)}">
            Try Quiz Again
          </button>
        </div>
        ${isPerfect ? `<div class="quiz-perfect-banner">${uiIcon("award", 16)} Perfect Score! ${correctCount} / ${unit.quiz.length} — Great job!</div>` : ""}
        ${qHtml}
      </div>
    `;
  }

  function getFilteredFlashcards() {
    if (flashcardFilter === "review") {
      const list = allWords.filter((w) => state.reviewWords[w.id]);
      return list.length ? list : allWords;
    }
    if (flashcardFilter === "all") return allWords;
    if (flashcardFilter.startsWith("level:")) {
      const lvl = flashcardFilter.slice(6);
      return allWords.filter((w) => w.level === lvl);
    }
    return allWords.filter((w) => w.unitId === flashcardFilter);
  }

  function renderFlashcards() {
    const cards = getFilteredFlashcards();
    if (flashcardIndex >= cards.length) flashcardIndex = 0;
    const card = cards[flashcardIndex];
    const isKnown = Boolean(state.knownWords[card.id]);
    const reviewCount = Object.keys(state.reviewWords).length;

    const filterOptions = [
      `<option value="all"${flashcardFilter === "all" ? " selected" : ""}>All Words (${allWords.length})</option>`,
      `<option value="review"${flashcardFilter === "review" ? " selected" : ""}>Words to Review (${reviewCount})</option>`,
      `<option value="level:beginner"${flashcardFilter === "level:beginner" ? " selected" : ""}>Level 1: Beginner A1</option>`,
      `<option value="level:elementary"${flashcardFilter === "level:elementary" ? " selected" : ""}>Level 2: Elementary A2</option>`,
      `<option value="level:intermediate"${flashcardFilter === "level:intermediate" ? " selected" : ""}>Level 3: Intermediate B1</option>`,
      `<option value="level:upper-intermediate"${flashcardFilter === "level:upper-intermediate" ? " selected" : ""}>Level 4: Upper-Int B2</option>`,
      `<option value="level:advanced"${flashcardFilter === "level:advanced" ? " selected" : ""}>Level 5: Advanced C1</option>`
    ].concat(
      DATA.units.map(
        (u) => `<option value="${escapeHtml(u.id)}"${flashcardFilter === u.id ? " selected" : ""}>Unit ${u.number}: ${escapeHtml(u.title)}</option>`
      )
    );

    const pct = Math.round(((flashcardIndex + 1) / cards.length) * 100);

    return `
      <div class="flashcard-controls card">
        <div>
          <label for="flashFilter" style="font-weight:600;margin-right:8px">Choose Words:</label>
          <select id="flashFilter" style="padding:8px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--bg)">
            ${filterOptions.join("")}
          </select>
        </div>
        <div style="color:var(--text-muted);font-weight:600">
          Card ${flashcardIndex + 1} of ${cards.length}
        </div>
      </div>

      <div class="flashcard-stage">
        <div class="flash-progress-wrap">
          <div class="progress-track" style="background:var(--border)"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="flashcard-box ${flashcardFlipped ? "is-flipped" : ""}" data-action="flip-card" role="button" tabindex="0" aria-label="Flashcard. Click to flip.">
          <span class="unit-badge lvl-${escapeHtml(card.level)}">Unit ${card.unitNumber} • ${escapeHtml(card.part)}</span>
          <div class="flashcard-word">${escapeHtml(card.word)}</div>
          ${
            flashcardFlipped
              ? `
                <div class="flashcard-meaning">${escapeHtml(card.meaning)}</div>
                <div class="flashcard-example">"${escapeHtml(card.example)}"</div>
                <div style="margin-top:12px;font-size:0.85rem;color:var(--text-muted)">Click card to hide answer</div>
              `
              : `<div style="margin-top:12px;color:var(--text-muted)">Click this card to see meaning &amp; example</div>`
          }
        </div>

        <div class="flashcard-actions">
          <button type="button" class="btn btn-secondary" data-action="prev-card">← Previous</button>
          <button type="button" class="btn btn-soft" data-action="speak" data-text="${escapeHtml(flashcardFlipped ? `${card.word}. ${card.example}` : card.word)}">
            ${uiIcon("volume", 15)} Listen
          </button>
          <button type="button" class="btn btn-secondary" data-action="mark-review" data-word-id="${escapeHtml(card.id)}">
            Study Again Later
          </button>
          <button type="button" class="btn btn-primary" data-action="mark-card-known" data-word-id="${escapeHtml(card.id)}">
            ${isKnown ? "Known ✓ (Next)" : "I Know This ✓"}
          </button>
          <button type="button" class="btn btn-secondary" data-action="next-card">Next →</button>
        </div>
      </div>
    `;
  }

  function renderNotebook() {
    const notesHtml = state.notebook.length
      ? state.notebook
          .map(
            (n) => `
            <div class="note-item">
              <div style="flex:1;min-width:220px">
                <span class="unit-badge">${n.type === "sentence" ? "My Sentence" : "My Word"}</span>
                <div style="font-size:1.1rem;font-weight:700;margin-top:6px">${escapeHtml(n.text)}</div>
                ${n.meaning ? `<div style="color:var(--text-muted);margin-top:3px">${escapeHtml(n.meaning)}</div>` : ""}
                ${n.example ? `<div style="margin-top:6px;font-style:italic">"${escapeHtml(n.example)}"</div>` : ""}
              </div>
              <div style="display:flex;align-items:flex-start;gap:8px">
                <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(n.example ? `${n.text}. ${n.example}` : n.text)}">${uiIcon("volume", 13)} Listen</button>
                <button type="button" class="btn btn-secondary btn-sm" data-action="delete-note" data-note-id="${escapeHtml(n.id)}">Delete</button>
              </div>
            </div>
          `
          )
          .join("")
      : `<div class="card" style="text-align:center;color:var(--text-muted)">
           Your notebook is empty. Write your first English word or daily sentence above!
         </div>`;

    return `
      <div class="card">
        <h2 style="margin-top:0">Add a New Word or Practice Sentence</h2>
        <form id="notebookForm" class="notebook-form">
          <div class="form-row">
            <label for="noteType">Type</label>
            <select id="noteType">
              <option value="word">New English Word</option>
              <option value="sentence">My Daily English Sentence</option>
            </select>
          </div>
          <div class="form-row">
            <label for="noteText">Word or Sentence (in English)</label>
            <input id="noteText" type="text" required placeholder="Example: morning, or I cooked rice today." />
          </div>
          <div class="form-row">
            <label for="noteMeaning">Simple English Meaning (optional)</label>
            <input id="noteMeaning" type="text" placeholder="Example: the early part of the day" />
          </div>
          <div class="form-row">
            <label for="noteExample">Example Sentence (optional)</label>
            <input id="noteExample" type="text" placeholder="Example: I drink tea in the morning." />
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center">
            <button type="submit" class="btn btn-primary">Save to My Notebook</button>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-secondary btn-sm" data-action="export-data">${uiIcon("download", 14)} Save Backup File</button>
              <label class="btn btn-secondary btn-sm" style="cursor:pointer">
                ${uiIcon("upload", 14)} Load Backup
                <input id="importFileInput" type="file" accept=".json,application/json" style="display:none" />
              </label>
            </div>
          </div>
        </form>
      </div>

      <h2 class="section-heading">Saved Items (${state.notebook.length})</h2>
      <div class="notebook-list">${notesHtml}</div>
    `;
  }

  function buildIrregularVerbRows(query) {
    const ref = DATA.reference || {};
    const verbs = ref.irregularVerbs || [];
    const q = (query || "").trim().toLowerCase();
    const matched = q
      ? verbs.filter(
          (v) =>
            v.base.toLowerCase().includes(q) ||
            v.past.toLowerCase().includes(q) ||
            v.participle.toLowerCase().includes(q)
        )
      : verbs;

    if (!matched.length) {
      return `<tr><td colspan="4" style="text-align:center;color:var(--text-muted)">No verbs match "${escapeHtml(query)}".</td></tr>`;
    }
    return matched
      .map(
        (v) => `
        <tr>
          <td><strong>${escapeHtml(v.base)}</strong></td>
          <td>${escapeHtml(v.past)}</td>
          <td>${escapeHtml(v.participle)}</td>
          <td>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <span>${escapeHtml(v.example)}</span>
              <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(`${v.base}, ${v.past}, ${v.participle}. ${v.example}`)}" aria-label="Listen">${uiIcon("volume", 13)}</button>
            </div>
          </td>
        </tr>
      `
      )
      .join("");
  }

  function renderReference() {
    const ref = DATA.reference || {};
    const tensesHtml = (ref.tenses || [])
      .map(
        (t) => `
        <tr>
          <td>
            <strong>${escapeHtml(t.name)}</strong><br />
            <span class="unit-badge">${escapeHtml(t.level)}</span>
          </td>
          <td>${escapeHtml(t.use)}<br /><small style="color:var(--text-muted)">Signals: ${escapeHtml(t.signals)}</small></td>
          <td><code>${escapeHtml(t.formula)}</code></td>
          <td>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <span>${escapeHtml(t.example)}</span>
              <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(t.example)}" aria-label="Listen">${uiIcon("volume", 13)}</button>
            </div>
          </td>
        </tr>
      `
      )
      .join("");

    const questionsHtml = (ref.questionWords || [])
      .map(
        (qw) => `
        <tr>
          <td><strong>${escapeHtml(qw.word)}</strong></td>
          <td>${escapeHtml(qw.meaning)}</td>
          <td>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <span>${escapeHtml(qw.example)}</span>
              <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(qw.example)}" aria-label="Listen">${uiIcon("volume", 13)}</button>
            </div>
          </td>
        </tr>
      `
      )
      .join("");

    return `
      <div class="card">
        <h2 style="margin-top:0">1. All 12 English Tenses Chart</h2>
        <p style="margin-top:0;color:var(--text-muted)">Use this chart anytime you want to compare Present, Past, and Future forms.</p>
        <div class="ref-table-wrap">
          <table class="ref-table">
            <thead>
              <tr><th>Tense</th><th>When to Use</th><th>Formula</th><th>Example</th></tr>
            </thead>
            <tbody>${tensesHtml}</tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">
          <div>
            <h2 style="margin:0">2. ${(ref.irregularVerbs || []).length} Essential Irregular Verbs</h2>
            <p style="margin:4px 0 0;color:var(--text-muted)">Type a verb to search, or click Listen to hear all three forms.</p>
          </div>
          <div class="search-field">
            ${uiIcon("search", 16, "search-field-icon")}
            <input id="verbSearchInput" class="ref-search-input" type="search" value="${escapeHtml(verbSearchQuery)}" placeholder="Search verb (e.g. go, went, write)..." />
          </div>
        </div>
        <div class="ref-table-wrap">
          <table class="ref-table">
            <thead>
              <tr><th>Base (1st)</th><th>Past Simple (2nd)</th><th>Past Participle (3rd)</th><th>Example Sentence</th></tr>
            </thead>
            <tbody id="verbTableBody">${buildIrregularVerbRows(verbSearchQuery)}</tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2 style="margin-top:0">3. Question Words Guide</h2>
        <div class="ref-table-wrap">
          <table class="ref-table">
            <thead>
              <tr><th>Question Word</th><th>Use</th><th>Example</th></tr>
            </thead>
            <tbody>${questionsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderAlphaPills(activeLetter, actionName) {
    const btns = [`<button type="button" class="alpha-btn ${activeLetter === "all" ? "is-active" : ""}" data-action="${actionName}" data-letter="all">All</button>`]
      .concat(
        ALL_LETTERS.map(
          (ch) =>
            `<button type="button" class="alpha-btn ${activeLetter === ch ? "is-active" : ""}" data-action="${actionName}" data-letter="${ch}">${ch.toUpperCase()}</button>`
        )
      )
      .join("");
    return `<div class="alpha-bar" aria-label="Filter by starting letter">${btns}</div>`;
  }

  function getFilteredVerbsBank() {
    const q = verbsBankState.query.trim().toLowerCase();
    const sourceList = verbsBankState.type === "top100" ? VERBS_BANK.slice(0, 100) : VERBS_BANK;
    let list = sourceList.filter((v) => {
      if (verbsBankState.type === "irregular" && v[4] !== 1) return false;
      if (verbsBankState.type === "regular" && v[4] !== 0) return false;
      if (verbsBankState.letter !== "all" && !v[0].startsWith(verbsBankState.letter)) return false;
      if (q) {
        return v[0].includes(q) || v[1].includes(q) || v[2].includes(q) || v[3].includes(q);
      }
      return true;
    });
    if (verbsBankState.sort === "az") {
      list = [...list].sort((a, b) => a[0].localeCompare(b[0]));
    }
    return list;
  }

  function buildVerbsBankBody() {
    const list = getFilteredVerbsBank();
    const shown = verbsBankState.limit === Infinity ? list : list.slice(0, verbsBankState.limit);
    const rowsHtml = shown.length
      ? shown
          .map((v) => {
            const [v1, v2, v3, ving, irreg] = v;
            const speakLine = `${v1}, ${v2.replace(/\s*\/\s*/g, " or ")}, ${v3.replace(/\s*\/\s*/g, " or ")}`;
            const tag = irreg
              ? '<span class="verb-tag-irreg">Irregular</span>'
              : '<span class="verb-tag-reg">Regular</span>';
            return `
              <tr>
                <td><span class="v-pill v1-pill">${escapeHtml(v1)}</span></td>
                <td><span class="v-pill v2-pill">${escapeHtml(v2)}</span></td>
                <td><span class="v-pill v3-pill">${escapeHtml(v3)}</span></td>
                <td><span class="v-pill ving-pill">${escapeHtml(ving)}</span></td>
                <td>${tag}</td>
                <td>
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(speakLine)}" aria-label="Listen">${uiIcon("volume", 13)}</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-action="save-bank-word" data-word="${escapeHtml(v1)}" aria-label="Save">+</button>
                  </div>
                </td>
              </tr>
            `;
          })
          .join("")
      : `<tr><td colspan="6" style="text-align:center;color:var(--text-muted)">No verbs match your search.</td></tr>`;

    const remaining = list.length - shown.length;
    const footerControls =
      remaining > 0
        ? `
          <div class="bank-load-bar">
            <span style="color:var(--text-muted);font-size:0.9rem">
              Showing <strong>${shown.length.toLocaleString()}</strong> of <strong>${list.length.toLocaleString()}</strong> matching verbs
            </span>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-secondary btn-sm" data-action="more-verbs">+ Show 1,000 More</button>
              <button type="button" class="btn btn-primary btn-sm" data-action="all-verbs">Show All ${list.length.toLocaleString()} on This Page</button>
            </div>
          </div>
        `
        : `<div class="bank-load-bar"><span style="color:var(--text-muted);font-size:0.9rem">Showing all <strong>${list.length.toLocaleString()}</strong> matching verbs on this page.</span></div>`;

    return `
      <div class="ref-table-wrap">
        <table class="ref-table">
          <thead>
            <tr><th>V1 (Base)</th><th>V2 (Past)</th><th>V3 (Participle)</th><th>V-ing</th><th>Type</th><th>Audio / Save</th></tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      ${footerControls}
    `;
  }

  function renderVerbsBank() {
    const irregTotal = VERBS_BANK.filter((v) => v[4] === 1).length;
    const regTotal = VERBS_BANK.length - irregTotal;

    return `
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
          <div>
            <h2 style="margin:0">V1 · V2 · V3 English Verbs (${VERBS_BANK.length.toLocaleString()} Verbs)</h2>
            <p style="margin:4px 0 0;color:var(--text-muted)">
              Color-coded V1 (Present), V2 (Past), V3 (Participle), and V-ing. Tap the sound button to hear all forms!
            </p>
          </div>
          <div class="search-field">
            ${uiIcon("search", 16, "search-field-icon")}
            <input id="verbsSearchInput" class="ref-search-input" type="search" value="${escapeHtml(verbsBankState.query)}" placeholder="Search V1, V2, V3 (e.g. go, went, gone)..." />
          </div>
        </div>

        <div class="v-guide-grid">
          <div class="v-guide-box"><span class="v-pill v1-pill">V1 Base</span><div style="margin-top:4px;color:var(--text-muted)">Today / Every day: <em>I <strong>go</strong></em></div></div>
          <div class="v-guide-box"><span class="v-pill v2-pill">V2 Past</span><div style="margin-top:4px;color:var(--text-muted)">Yesterday: <em>I <strong>went</strong></em></div></div>
          <div class="v-guide-box"><span class="v-pill v3-pill">V3 Participle</span><div style="margin-top:4px;color:var(--text-muted)">Have / Has: <em>I have <strong>gone</strong></em></div></div>
          <div class="v-guide-box"><span class="v-pill ving-pill">V-ing</span><div style="margin-top:4px;color:var(--text-muted)">Right now: <em>I am <strong>going</strong></em></div></div>
        </div>

        <div class="level-filter-bar" style="margin-top:14px;margin-bottom:0">
          <button type="button" class="level-pill ${verbsBankState.type === "all" ? "is-active" : ""}" data-action="verbs-type" data-type="all">All (${VERBS_BANK.length.toLocaleString()})</button>
          <button type="button" class="level-pill ${verbsBankState.type === "top100" ? "is-active" : ""}" data-action="verbs-type" data-type="top100">Top 100 Essential</button>
          <button type="button" class="level-pill ${verbsBankState.type === "irregular" ? "is-active" : ""}" data-action="verbs-type" data-type="irregular">Irregular (${irregTotal})</button>
          <button type="button" class="level-pill ${verbsBankState.type === "regular" ? "is-active" : ""}" data-action="verbs-type" data-type="regular">Regular (${regTotal.toLocaleString()})</button>
          <button type="button" class="level-pill ${verbsBankState.sort === "common" ? "is-active" : ""}" data-action="verbs-sort" data-sort="common">Sort: Most Common</button>
          <button type="button" class="level-pill ${verbsBankState.sort === "az" ? "is-active" : ""}" data-action="verbs-sort" data-sort="az">Sort: A–Z</button>
        </div>

        ${renderAlphaPills(verbsBankState.letter, "verbs-letter")}
        <div id="verbsPageBody">${buildVerbsBankBody()}</div>
      </div>
    `;
  }

  function getFilteredWordBank() {
    const q = wordBankState.query.trim().toLowerCase();
    const maxRank =
      wordBankState.filter === "top1000" ? 1000 : wordBankState.filter === "top5000" ? 5000 : WORD_BANK.length;
    const res = [];
    for (let i = 0; i < maxRank && i < WORD_BANK.length; i++) {
      const w = WORD_BANK[i];
      if (wordBankState.filter === "verbs" && !verbByBase.has(w)) continue;
      if (wordBankState.letter !== "all" && !w.startsWith(wordBankState.letter)) continue;
      if (q && !w.includes(q)) continue;
      res.push({
        rank: i + 1,
        word: w,
        verb: verbByBase.get(w) || null,
        lesson: lessonWordByText.get(w) || null
      });
    }
    return res;
  }

  function buildWordBankBody() {
    const list = getFilteredWordBank();
    const shown = wordBankState.limit === Infinity ? list : list.slice(0, wordBankState.limit);
    const rowsHtml = shown.length
      ? shown
          .map((item) => {
            const parts = [];
            if (item.lesson) {
              parts.push(`<span>${escapeHtml(item.lesson.meaning)}</span>`);
            }
            if (item.verb) {
              parts.push(
                `<span class="v-pill v1-pill">V1 ${escapeHtml(item.verb[0])}</span> ` +
                  `<span class="v-pill v2-pill">V2 ${escapeHtml(item.verb[1])}</span> ` +
                  `<span class="v-pill v3-pill">V3 ${escapeHtml(item.verb[2])}</span>`
              );
            }
            if (!parts.length) {
              parts.push(`<span style="color:var(--text-muted);font-size:0.84rem">common English word</span>`);
            }
            return `
              <tr>
                <td style="color:var(--text-muted);width:74px">#${item.rank}</td>
                <td><strong style="font-size:1.03rem">${escapeHtml(item.word)}</strong></td>
                <td><div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">${parts.join("")}</div></td>
                <td>
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    <button type="button" class="listen-btn" data-action="speak" data-text="${escapeHtml(item.word)}" aria-label="Listen">${uiIcon("volume", 13)}</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-action="save-bank-word" data-word="${escapeHtml(item.word)}" aria-label="Save">+</button>
                  </div>
                </td>
              </tr>
            `;
          })
          .join("")
      : `<tr><td colspan="4" style="text-align:center;color:var(--text-muted)">No words match your search.</td></tr>`;

    const remaining = list.length - shown.length;
    const footerControls =
      remaining > 0
        ? `
          <div class="bank-load-bar">
            <span style="color:var(--text-muted);font-size:0.9rem">
              Showing <strong>${shown.length.toLocaleString()}</strong> of <strong>${list.length.toLocaleString()}</strong> words
            </span>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-secondary btn-sm" data-action="more-wordbank">+ Show 1,000 More</button>
              <button type="button" class="btn btn-primary btn-sm" data-action="all-wordbank">Show All ${list.length.toLocaleString()} on This Page</button>
            </div>
          </div>
        `
        : `<div class="bank-load-bar"><span style="color:var(--text-muted);font-size:0.9rem">Showing all <strong>${list.length.toLocaleString()}</strong> matching words on this page.</span></div>`;

    return `
      <div class="ref-table-wrap">
        <table class="ref-table">
          <thead>
            <tr><th>Rank</th><th>Word</th><th>Meaning / V1 · V2 · V3 Forms</th><th>Audio / Save</th></tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      ${footerControls}
    `;
  }

  function renderWordBank() {
    return `
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
          <div>
            <h2 style="margin:0">${WORD_BANK.length.toLocaleString()} English Words in One Page</h2>
            <p style="margin:4px 0 0;color:var(--text-muted)">
              Ordered from #1 most common words onward. Verbs show color-coded V1 · V2 · V3 forms!
            </p>
          </div>
          <div class="search-field">
            ${uiIcon("search", 16, "search-field-icon")}
            <input id="wordBankSearchInput" class="ref-search-input" type="search" value="${escapeHtml(wordBankState.query)}" placeholder="Search ${WORD_BANK.length.toLocaleString()} words..." />
          </div>
        </div>

        <div class="level-filter-bar" style="margin-top:14px;margin-bottom:0">
          <button type="button" class="level-pill ${wordBankState.filter === "all" ? "is-active" : ""}" data-action="wordbank-filter" data-filter="all">All (${WORD_BANK.length.toLocaleString()})</button>
          <button type="button" class="level-pill ${wordBankState.filter === "top1000" ? "is-active" : ""}" data-action="wordbank-filter" data-filter="top1000">Top 1,000 Core</button>
          <button type="button" class="level-pill ${wordBankState.filter === "top5000" ? "is-active" : ""}" data-action="wordbank-filter" data-filter="top5000">Top 5,000</button>
          <button type="button" class="level-pill ${wordBankState.filter === "verbs" ? "is-active" : ""}" data-action="wordbank-filter" data-filter="verbs">Verbs with V1/V2/V3</button>
        </div>

        ${renderAlphaPills(wordBankState.letter, "wordbank-letter")}
        <div id="wordBankPageBody">${buildWordBankBody()}</div>
      </div>
    `;
  }

  function renderBook() {
    const chaptersHtml = getLevelUnits()
      .map((u) => {
        const wordRows = u.words
          .map(
            (w) => `
            <tr>
              <td><strong>${escapeHtml(w.word)}</strong> <small>(${escapeHtml(w.part)})</small></td>
              <td>${escapeHtml(w.meaning)}</td>
              <td>${escapeHtml(w.example)}</td>
            </tr>
          `
          )
          .join("");

        const grammarPts = u.grammar.points
          .map(
            (p) => `
            <p><strong>${escapeHtml(p.heading)}:</strong> ${escapeHtml(p.explanation)}<br />
            <em>Pattern:</em> ${escapeHtml(p.pattern)}</p>
            <ul>${p.examples.map((ex) => `<li>${escapeHtml(ex)}</li>`).join("")}</ul>
          `
          )
          .join("");

        const dialogueLines = u.speaking.dialogue
          .map((d) => `<p style="margin:4px 0"><strong>${escapeHtml(d.speaker)}:</strong> ${escapeHtml(d.line)}</p>`)
          .join("");

        return `
          <article class="book-chapter" id="book-${escapeHtml(u.id)}">
            <span class="unit-badge">${escapeHtml(u.levelLabel)}</span>
            <h2 style="margin-top:8px">Unit ${u.number}: ${escapeHtml(u.title)}</h2>
            <p><strong>Goal:</strong> ${escapeHtml(u.goal)}</p>

            <h3>1. Key Words</h3>
            <table class="book-word-table">
              <thead>
                <tr><th>Word</th><th>Simple Meaning</th><th>Example</th></tr>
              </thead>
              <tbody>${wordRows}</tbody>
            </table>

            <h3>2. Grammar: ${escapeHtml(u.grammar.title)}</h3>
            <p>${escapeHtml(u.grammar.summary)}</p>
            ${grammarPts}

            <h3>3. Reading Story: ${escapeHtml(u.reading.title)}</h3>
            ${u.reading.text.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}

            <h3>4. Conversation: ${escapeHtml(u.speaking.title)}</h3>
            ${dialogueLines}
          </article>
        `;
      })
      .join("");

    return `
      <div class="card no-print" style="margin-bottom:18px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
        <div>
          <h2 style="margin:0">Seang Book English (All ${DATA.units.length} Units)</h2>
          <p style="margin:4px 0 0;color:var(--text-muted)">
            Filter by level or read every unit cleanly, then click Print to save a PDF book.
          </p>
        </div>
        <button type="button" class="btn btn-primary" data-action="print-book">${uiIcon("printer", 15)} Print / Save as PDF Book</button>
      </div>
      <div class="no-print">${renderLevelPills()}</div>
      ${chaptersHtml}
      <article class="book-chapter" id="book-reference">
        <span class="unit-badge">Appendix • A1–C1</span>
        <h2 style="margin-top:8px">Complete Reference: 12 Tenses &amp; Irregular Verbs</h2>
        <h3>All 12 English Tenses</h3>
        <table class="book-word-table">
          <thead><tr><th>Tense</th><th>Use</th><th>Formula</th><th>Example</th></tr></thead>
          <tbody>
            ${((DATA.reference && DATA.reference.tenses) || [])
              .map(
                (t) => `<tr><td><strong>${escapeHtml(t.name)}</strong> (${escapeHtml(t.level)})</td><td>${escapeHtml(t.use)}</td><td>${escapeHtml(t.formula)}</td><td>${escapeHtml(t.example)}</td></tr>`
              )
              .join("")}
          </tbody>
        </table>
        <h3>54 Essential Irregular Verbs</h3>
        <table class="book-word-table">
          <thead><tr><th>Base</th><th>Past</th><th>Past Participle</th><th>Example</th></tr></thead>
          <tbody>
            ${((DATA.reference && DATA.reference.irregularVerbs) || [])
              .map(
                (v) => `<tr><td><strong>${escapeHtml(v.base)}</strong></td><td>${escapeHtml(v.past)}</td><td>${escapeHtml(v.participle)}</td><td>${escapeHtml(v.example)}</td></tr>`
              )
              .join("")}
          </tbody>
        </table>
      </article>
    `;
  }

  function render() {
    updateChrome();
    const main = document.getElementById("mainContent");
    if (!main) return;

    if (state.activeView === "home") main.innerHTML = renderHome();
    else if (state.activeView === "unit") main.innerHTML = renderUnit();
    else if (state.activeView === "flashcards") main.innerHTML = renderFlashcards();
    else if (state.activeView === "reference") main.innerHTML = renderReference();
    else if (state.activeView === "verbs") main.innerHTML = renderVerbsBank();
    else if (state.activeView === "wordbank") main.innerHTML = renderWordBank();
    else if (state.activeView === "notebook") main.innerHTML = renderNotebook();
    else if (state.activeView === "book") main.innerHTML = renderBook();
  }

  // --- Mobile Sidebar ---
  function setSidebarOpen(open) {
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (sidebar) sidebar.classList.toggle("is-open", open);
    if (backdrop) backdrop.classList.toggle("is-open", open);
  }

  // --- Event Listeners ---
  function attachEvents() {
    document.querySelectorAll(".nav-item[data-view], .mobile-nav-btn[data-view]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const targetView = btn.dataset.view;
        setSidebarOpen(false);
        if (btn.tagName === "A" && btn.getAttribute("href")) {
          // Follow real HTML page navigation directly.
          return;
        }
        e.preventDefault();
        state.activeView = targetView;
        saveState();
        if (!navigateToView(targetView)) {
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });

    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      if (typeof window.addEventListener === "function") {
        window.addEventListener("scroll", () => {
          scrollTopBtn.hidden = (window.scrollY || 0) < 380;
        });
      }
    }

    const menuBtn = document.getElementById("menuToggleBtn");
    const closeBtn = document.getElementById("closeSidebarBtn");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (menuBtn) menuBtn.addEventListener("click", () => setSidebarOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setSidebarOpen(false));
    if (backdrop) backdrop.addEventListener("click", () => setSidebarOpen(false));

    const speedBtn = document.getElementById("speedToggleBtn");
    if (speedBtn) {
      speedBtn.addEventListener("click", () => {
        state.speechRate = state.speechRate < 1 ? 1 : 0.72;
        saveState();
        updateChrome();
        showToast(state.speechRate < 1 ? "Audio speed set to Slow (0.7x)" : "Audio speed set to Normal");
      });
    }

    const stopBtn = document.getElementById("stopAudioBtn");
    if (stopBtn) stopBtn.addEventListener("click", stopSpeaking);

    const voiceSelect = document.getElementById("voiceSelect");
    if (voiceSelect) {
      voiceSelect.addEventListener("change", (e) => {
        state.voiceName = e.target.value;
        saveState();
      });
    }

    const themeSelect = document.getElementById("themeSelect");
    if (themeSelect) {
      themeSelect.addEventListener("change", (e) => {
        state.theme = e.target.value;
        saveState();
        updateChrome();
        showToast("Theme updated!");
      });
    }

    const main = document.getElementById("mainContent");
    if (!main) return;

    main.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const action = target.dataset.action;

      if (action === "speak") {
        speakText(target.dataset.text || "");
      } else if (action === "shuffle-spotlight") {
        spotlightOffset += 1;
        render();
      } else if (action === "select-level") {
        state.activeLevel = target.dataset.level;
        const visible = getLevelUnits();
        if (visible.length && !visible.some((u) => u.id === state.activeUnitId)) {
          state.activeUnitId = visible[0].id;
          state.activeUnitTab = "words";
        }
        saveState();
        render();
      } else if (action === "toggle-daily") {
        const id = target.dataset.stepId;
        state.dailyChecklist.done[id] = !state.dailyChecklist.done[id];
        recordStudyActivity();
        saveState();
        render();
      } else if (action === "open-unit") {
        state.activeUnitId = target.dataset.unitId;
        state.activeUnitTab = "words";
        state.activeView = "unit";
        activeSpeechResult = {};
        saveState();
        if (!navigateToView("unit", `?unit=${encodeURIComponent(state.activeUnitId)}`)) {
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } else if (action === "select-unit") {
        state.activeUnitId = target.dataset.unitId;
        state.activeUnitTab = "words";
        activeSpeechResult = {};
        saveState();
        render();
      } else if (action === "select-tab") {
        state.activeUnitTab = target.dataset.tab;
        activeSpeechResult = {};
        saveState();
        render();
      } else if (action === "mark-tab-done") {
        markUnitTabDone(target.dataset.unitId, target.dataset.tab);
        showToast("Great job! Part marked as done.");
        render();
      } else if (action === "complete-and-next") {
        markUnitTabDone(target.dataset.unitId, target.dataset.currentTab);
        state.activeUnitTab = target.dataset.nextTab;
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (action === "toggle-known") {
        const wid = target.dataset.wordId;
        if (state.knownWords[wid]) delete state.knownWords[wid];
        else {
          state.knownWords[wid] = true;
          delete state.reviewWords[wid];
        }
        recordStudyActivity();
        saveState();
        render();
      } else if (action === "save-word-note") {
        const wid = target.dataset.wordId;
        const wordObj = allWords.find((w) => w.id === wid);
        if (wordObj && !isWordInNotebook(wordObj.word)) {
          state.notebook.unshift({
            id: `note-${Date.now()}`,
            type: "word",
            text: wordObj.word,
            meaning: wordObj.meaning,
            example: wordObj.example,
            createdAt: getTodayKey()
          });
          saveState();
          showToast(`Saved "${wordObj.word}" to My Personal Notebook.`);
          render();
        }
      } else if (action === "answer-reading") {
        const uid = target.dataset.unitId;
        const qIdx = Number(target.dataset.qIdx);
        const optIdx = Number(target.dataset.optIdx);
        if (!state.readingAnswers[uid]) state.readingAnswers[uid] = {};
        state.readingAnswers[uid][qIdx] = optIdx;
        markUnitTabDone(uid, "reading");
        saveState();
        render();
      } else if (action === "answer-quiz") {
        const uid = target.dataset.unitId;
        const qIdx = Number(target.dataset.qIdx);
        const optIdx = Number(target.dataset.optIdx);
        if (!state.quizScores[uid]) state.quizScores[uid] = { answers: {} };
        state.quizScores[uid].answers[qIdx] = optIdx;
        const unit = DATA.units.find((u) => u.id === uid);
        if (unit && Object.keys(state.quizScores[uid].answers).length === unit.quiz.length) {
          markUnitTabDone(uid, "quiz");
        } else {
          recordStudyActivity();
          saveState();
        }
        render();
      } else if (action === "reset-quiz") {
        const uid = target.dataset.unitId;
        state.quizScores[uid] = { answers: {} };
        saveState();
        render();
      } else if (action === "check-speech") {
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) return;
        const pIdx = Number(target.dataset.promptIdx);
        const rec = new SpeechRec();
        rec.lang = "en-US";
        rec.interimResults = false;
        showToast("Listening... Speak your sentence now.");
        rec.onresult = (ev) => {
          activeSpeechResult[pIdx] = ev.results[0][0].transcript;
          markUnitTabDone(state.activeUnitId, "speaking");
          render();
        };
        rec.onerror = () => {
          showToast("Could not hear clearly. Please try again.");
        };
        rec.start();
      } else if (action === "flip-card") {
        flashcardFlipped = !flashcardFlipped;
        render();
      } else if (action === "next-card") {
        const cards = getFilteredFlashcards();
        flashcardIndex = (flashcardIndex + 1) % cards.length;
        flashcardFlipped = false;
        render();
      } else if (action === "prev-card") {
        const cards = getFilteredFlashcards();
        flashcardIndex = (flashcardIndex - 1 + cards.length) % cards.length;
        flashcardFlipped = false;
        render();
      } else if (action === "mark-review") {
        const wid = target.dataset.wordId;
        state.reviewWords[wid] = true;
        delete state.knownWords[wid];
        const cards = getFilteredFlashcards();
        flashcardIndex = (flashcardIndex + 1) % cards.length;
        flashcardFlipped = false;
        saveState();
        showToast("Added to 'Words to Review'.");
        render();
      } else if (action === "mark-card-known") {
        const wid = target.dataset.wordId;
        state.knownWords[wid] = true;
        delete state.reviewWords[wid];
        const cards = getFilteredFlashcards();
        flashcardIndex = (flashcardIndex + 1) % cards.length;
        flashcardFlipped = false;
        recordStudyActivity();
        saveState();
        render();
      } else if (action === "delete-note") {
        const nid = target.dataset.noteId;
        state.notebook = state.notebook.filter((n) => n.id !== nid);
        saveState();
        render();
      } else if (action === "export-data") {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `my-english-study-backup-${getTodayKey()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast("Backup file downloaded.");
      } else if (action === "go-view") {
        const nextView = target.dataset.view;
        state.activeView = nextView;
        saveState();
        if (!navigateToView(nextView)) {
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } else if (action === "print-book") {
        window.print();
      } else if (action === "verbs-type") {
        verbsBankState.type = target.dataset.type;
        verbsBankState.limit = 200;
        render();
      } else if (action === "verbs-sort") {
        verbsBankState.sort = target.dataset.sort;
        verbsBankState.limit = 200;
        render();
      } else if (action === "verbs-letter") {
        verbsBankState.letter = target.dataset.letter;
        verbsBankState.limit = 200;
        render();
      } else if (action === "more-verbs") {
        verbsBankState.limit += 1000;
        const body = document.getElementById("verbsPageBody");
        if (body) body.innerHTML = buildVerbsBankBody();
      } else if (action === "all-verbs") {
        verbsBankState.limit = Infinity;
        const body = document.getElementById("verbsPageBody");
        if (body) body.innerHTML = buildVerbsBankBody();
      } else if (action === "wordbank-filter") {
        wordBankState.filter = target.dataset.filter;
        wordBankState.limit = 250;
        render();
      } else if (action === "wordbank-letter") {
        wordBankState.letter = target.dataset.letter;
        wordBankState.limit = 250;
        render();
      } else if (action === "more-wordbank") {
        wordBankState.limit += 1000;
        const body = document.getElementById("wordBankPageBody");
        if (body) body.innerHTML = buildWordBankBody();
      } else if (action === "all-wordbank") {
        wordBankState.limit = Infinity;
        const body = document.getElementById("wordBankPageBody");
        if (body) body.innerHTML = buildWordBankBody();
      } else if (action === "save-bank-word") {
        const w = (target.dataset.word || "").trim();
        if (w && !isWordInNotebook(w)) {
          const vInfo = verbByBase.get(w);
          state.notebook.unshift({
            id: `note-${Date.now()}`,
            type: "word",
            text: w,
            meaning: vInfo ? `Verb forms: V1 ${vInfo[0]} / V2 ${vInfo[1]} / V3 ${vInfo[2]}` : "Saved from Word Bank",
            example: "",
            createdAt: getTodayKey()
          });
          recordStudyActivity();
          saveState();
          showToast(`Saved "${w}" to My Personal Notebook.`);
        } else if (w) {
          showToast(`"${w}" is already in your notebook.`);
        }
      }
    });

    main.addEventListener("input", (e) => {
      if (e.target.id === "verbSearchInput") {
        verbSearchQuery = e.target.value;
        const tbody = document.getElementById("verbTableBody");
        if (tbody) tbody.innerHTML = buildIrregularVerbRows(verbSearchQuery);
      } else if (e.target.id === "homeQuickSearchInput") {
        homeQuickQuery = e.target.value;
        const box = document.getElementById("homeQuickResults");
        if (box) box.innerHTML = buildHomeQuickResults(homeQuickQuery);
      } else if (e.target.id === "verbsSearchInput") {
        verbsBankState.query = e.target.value;
        verbsBankState.limit = 250;
        const body = document.getElementById("verbsPageBody");
        if (body) body.innerHTML = buildVerbsBankBody();
      } else if (e.target.id === "wordBankSearchInput") {
        wordBankState.query = e.target.value;
        wordBankState.limit = 250;
        const body = document.getElementById("wordBankPageBody");
        if (body) body.innerHTML = buildWordBankBody();
      }
    });

    main.addEventListener("change", (e) => {
      if (e.target.id === "flashFilter") {
        flashcardFilter = e.target.value;
        flashcardIndex = 0;
        flashcardFlipped = false;
        render();
      } else if (e.target.id === "importFileInput") {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const imported = JSON.parse(String(reader.result));
            state = { ...createDefaultState(), ...imported };
            saveState();
            showToast("Backup loaded!");
            render();
          } catch (_) {
            showToast("Invalid backup file.");
          }
        };
        reader.readAsText(file);
      }
    });

    main.addEventListener("submit", (e) => {
      if (e.target.id !== "notebookForm") return;
      e.preventDefault();
      const type = document.getElementById("noteType").value;
      const text = document.getElementById("noteText").value.trim();
      const meaning = document.getElementById("noteMeaning").value.trim();
      const example = document.getElementById("noteExample").value.trim();
      if (!text) return;

      state.notebook.unshift({
        id: `note-${Date.now()}`,
        type,
        text,
        meaning,
        example,
        createdAt: getTodayKey()
      });
      recordStudyActivity();
      saveState();
      showToast("Saved to your personal notebook!");
      render();
    });

    main.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.dataset.action === "flip-card") {
        e.preventDefault();
        flashcardFlipped = !flashcardFlipped;
        render();
      }
    });
  }

  // --- Boot ---
  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
  attachEvents();
  render();
})();
