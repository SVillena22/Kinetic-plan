/* =========================================================
   KINETIC v2 — Lógica Principal (Vanilla JS, Cero Dependencias)
   ========================================================= */

(function () {
  "use strict";

  const DATA = window.KINETIC_DATA;
  const STICKMAN = window.KINETIC_STICKMAN;

  if (!DATA || !STICKMAN) {
    console.error("Faltan módulos KINETIC_DATA o KINETIC_STICKMAN.");
    return;
  }

  const STORAGE_KEY = DATA.STORAGE_KEY;

  /* ---------- UTILIDADES ---------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayIndex() {
    // 0 = Lunes ... 6 = Domingo
    return (new Date().getDay() + 6) % 7;
  }

  function isoDate(d) {
    const dt = d ? new Date(d) : new Date();
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const day = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function startOfWeekIso() {
    const now = new Date();
    const diff = (now.getDay() + 6) % 7;
    const mon = new Date(now);
    mon.setHours(0, 0, 0, 0);
    mon.setDate(now.getDate() - diff);
    return isoDate(mon);
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, "0")}`;
  }

  function formatShortDate(iso) {
    if (!iso) return "";
    const parts = iso.split("-");
    if (parts.length !== 3) return iso;
    return `${parts[2]}/${parts[1]}`;
  }

  function getDayById(id) {
    return DATA.DAYS.find((d) => d.id === id) || DATA.DAYS[0];
  }

  function getVideoInfo(videoId) {
    const base = DATA.VIDEOS[videoId] || DATA.VIDEOS.warmup_mob;
    const customUrl = state.customVideos && state.customVideos[videoId];
    return {
      id: videoId,
      url: customUrl || base.url,
      defaultUrl: base.url,
      isCustom: Boolean(customUrl),
      title: base.title,
      channel: base.channel,
      duration: base.duration
    };
  }

  /* ---------- ESTADO & PERSISTENCIA ---------- */
  function defaultState() {
    const levels = {};
    Object.keys(DATA.LADDERS).forEach((k) => {
      levels[k] = 1;
    });
    return {
      levels,
      customVideos: {},
      history: [],
      lastPerf: {},
      activeSession: null,
      sound: true
    };
  }

  function loadState() {
    const def = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        ...def,
        ...parsed,
        levels: { ...def.levels, ...(parsed.levels || {}) },
        customVideos: { ...(parsed.customVideos || {}) },
        lastPerf: { ...(parsed.lastPerf || {}) },
        history: Array.isArray(parsed.history) ? parsed.history : []
      };
    } catch (e) {
      return def;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast("No se pudo guardar en memoria local");
    }
  }

  let state = loadState();

  /* ---------- ESTADO DE INTERFAZ (NO PERSISTENTE) ---------- */
  const ui = {
    tab: "routine", // "routine" | "ladders" | "progress"
    viewDayId: null, // null = lista de días, string = vista de día
    toastTimer: null
  };

  /* ---------- TEMPORIZADOR UNIFICADO (SIN AUTO-INICIO) ---------- */
  const PRESETS = {
    work: [10, 15, 20, 30, 45, 60],
    rest: [45, 60, 90, 120, 150, 180]
  };

  const timer = {
    stepKey: "",
    mode: "rest", // "work" (Temporizador) | "rest" (Descanso)
    workSelected: 30,
    restSelected: 90,
    remaining: 90,
    running: false,
    intervalId: null
  };

  function stopTimerInterval() {
    if (timer.intervalId) {
      clearInterval(timer.intervalId);
      timer.intervalId = null;
    }
    timer.running = false;
  }

  function syncTimerForStep(stepKey, defaultMode, workDef, restDef) {
    if (timer.stepKey === stepKey) return;
    stopTimerInterval();
    timer.stepKey = stepKey;
    timer.mode = defaultMode || "rest";
    timer.workSelected = workDef || 30;
    timer.restSelected = restDef || 90;
    timer.remaining = timer.mode === "work" ? timer.workSelected : timer.restSelected;
  }

  function beepDone() {
    if (navigator.vibrate) {
      try {
        navigator.vibrate([120, 80, 120]);
      } catch (e) {}
    }
    if (!state.sound) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [0, 0.18].forEach((delay, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = i === 0 ? 740 : 980;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + delay + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + 0.15);
      });
    } catch (e) {}
  }

  function updateTimerDOM() {
    const box = document.querySelector("[data-timer-box]");
    if (!box) return;
    box.classList.toggle("is-running", timer.running);

    const disp = box.querySelector("[data-timer-display]");
    if (disp) disp.textContent = formatTime(timer.remaining);

    const toggleBtn = box.querySelector('[data-action="timer-toggle"]');
    if (toggleBtn) {
      toggleBtn.textContent = timer.running ? "Pausar" : "Iniciar";
      toggleBtn.className = `btn btn-sm ${timer.running ? "btn-secondary" : "btn-primary"}`;
    }

    const activeVal = timer.mode === "work" ? timer.workSelected : timer.restSelected;
    box.querySelectorAll('[data-action="timer-preset"]').forEach((btn) => {
      const v = Number(btn.getAttribute("data-val"));
      btn.classList.toggle("active", v === activeVal);
    });
  }

  function startTimer() {
    if (timer.running) return;
    if (timer.remaining <= 0) {
      timer.remaining = timer.mode === "work" ? timer.workSelected : timer.restSelected;
    }
    timer.running = true;
    const endAt = Date.now() + timer.remaining * 1000;
    updateTimerDOM();

    timer.intervalId = setInterval(() => {
      const left = Math.ceil((endAt - Date.now()) / 1000);
      if (left <= 0) {
        timer.remaining = 0;
        stopTimerInterval();
        updateTimerDOM();
        beepDone();
        showToast(timer.mode === "work" ? "Tiempo cumplido" : "Descanso terminado");
      } else if (left !== timer.remaining) {
        timer.remaining = left;
        updateTimerDOM();
      }
    }, 200);
  }

  /* ---------- TOAST ---------- */
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(ui.toastTimer);
    ui.toastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 2300);
  }

  /* ---------- RESOLVER PASOS Y ESCALERAS ---------- */
  function resolveStep(rawStep) {
    if (rawStep.mode !== "ladder") return rawStep;
    const ladder = DATA.LADDERS[rawStep.ladderId];
    const curNum = state.levels[rawStep.ladderId] || 1;
    const lvl = ladder.levels.find((l) => l.level === curNum) || ladder.levels[0];
    return {
      ...lvl,
      id: rawStep.id,
      phase: rawStep.phase,
      mode: "ladder",
      ladderId: ladder.id,
      ladderName: ladder.name,
      ladderTotal: ladder.levels.length,
      videoId: lvl.videoId || ladder.videoId,
      trackWeight: false
    };
  }

  function ensureActiveSession(dayId) {
    if (state.activeSession && state.activeSession.dayId === dayId) {
      return state.activeSession;
    }
    state.activeSession = {
      dayId,
      stepIndex: 0,
      startedAt: Date.now(),
      checks: {},
      setsData: {},
      poolChecks: {},
      poolNotes: ""
    };
    saveState();
    return state.activeSession;
  }

  function getSetsForStep(step) {
    const sess = state.activeSession;
    if (!sess) return [];
    const key = step.mode === "ladder" ? `${step.id}_L${step.level}` : step.id;
    if (!sess.setsData[key] || !Array.isArray(sess.setsData[key])) {
      const prev = state.lastPerf[key];
      const count = step.sets || 3;
      sess.setsData[key] = Array.from({ length: count }, (_, i) => {
        const prevRow = prev && prev.sets && prev.sets[i];
        return {
          val: prevRow && prevRow.val ? prevRow.val : "",
          weight: prevRow && prevRow.weight ? prevRow.weight : "",
          done: false
        };
      });
    }
    return sess.setsData[key];
  }

  function stepStorageKey(step) {
    return step.mode === "ladder" ? `${step.id}_L${step.level}` : step.id;
  }

  function isStepComplete(rawStep, sess) {
    if (!sess) return false;
    const step = resolveStep(rawStep);
    if (step.mode === "checklist") {
      return step.items.every((it) => Boolean(sess.checks[it.id]));
    }
    const key = stepStorageKey(step);
    const rows = sess.setsData[key];
    return Boolean(rows && rows.length > 0 && rows.every((r) => r.done));
  }

  function checkLadderGoalMet(step, rows) {
    if (step.mode !== "ladder") return false;
    if (step.level >= step.ladderTotal) return false;
    if (!rows || rows.length < step.sets) return false;
    const allDone = rows.every((r) => r.done);
    if (!allDone) return false;
    if (!step.goalNum) return false;
    return rows.every((r) => {
      const n = parseFloat(String(r.val || "").replace(",", "."));
      return !Number.isNaN(n) && n >= step.goalNum;
    });
  }

  /* ---------- COMPLETADO DE SEMANA ---------- */
  function completedDaysThisWeek() {
    const mon = startOfWeekIso();
    const set = new Set();
    state.history.forEach((h) => {
      if (h.date >= mon && h.dayId) set.add(h.dayId);
    });
    return set;
  }

  /* ---------- RENDER: BARRA DE REANUDAR ---------- */
  function renderResumeBanner() {
    const banner = document.getElementById("resume-banner");
    if (!banner) return;
    const sess = state.activeSession;
    const inActiveDay = ui.tab === "routine" && sess && ui.viewDayId === sess.dayId;

    if (!sess || inActiveDay) {
      banner.classList.add("hidden");
      banner.innerHTML = "";
      return;
    }

    const day = getDayById(sess.dayId);
    banner.classList.remove("hidden");
    banner.innerHTML = `
      <div>
        <strong>Entreno en curso:</strong> ${esc(day.name)}
      </div>
      <div class="row">
        <button type="button" class="btn btn-primary btn-xs" data-action="resume-session">Continuar ›</button>
      </div>
    `;
  }

  /* ---------- RENDER: BARRA INFERIOR ---------- */
  function renderNav() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === ui.tab);
    });
  }

  /* ---------- RENDER: LISTA DE DÍAS ---------- */
  function renderDayList() {
    const tIdx = todayIndex();
    const weekDone = completedDaysThisWeek();
    const doneCount = weekDone.size;

    const cards = DATA.DAYS.map((day, idx) => {
      const isToday = idx === tIdx;
      const isDone = weekDone.has(day.id);
      const isRest = day.type === "rest";
      const isActive = state.activeSession && state.activeSession.dayId === day.id;

      let pct = 0;
      if (isActive && day.type === "workout") {
        const comp = day.steps.filter((s) => isStepComplete(s, state.activeSession)).length;
        pct = Math.round((comp / day.steps.length) * 100);
      } else if (isActive && day.type === "pool") {
        const allItems = day.poolBlocks.flatMap((b) => b.items);
        const comp = allItems.filter((it) => state.activeSession.poolChecks[it.id]).length;
        pct = Math.round((comp / allItems.length) * 100);
      } else if (isDone) {
        pct = 100;
      }

      const badges = [];
      if (isToday) badges.push(`<span class="pill pill-accent">HOY</span>`);
      if (isActive) badges.push(`<span class="pill pill-warn">EN CURSO · ${pct}%</span>`);
      else if (isDone) badges.push(`<span class="pill pill-accent">✓ HECHO</span>`);
      if (day.type === "pool") badges.push(`<span class="pill pill-info">PISCINA</span>`);

      return `
        <button type="button" class="day-card ${isToday ? "is-today" : ""} ${isDone ? "is-done" : ""} ${isRest ? "is-rest" : ""}" data-action="open-day" data-day="${day.id}">
          <div class="row-between">
            <div class="row wrap">
              <span class="eyebrow mono">${day.short}</span>
              ${badges.join("")}
            </div>
            <span class="xs mono dim">${esc(day.duration)}</span>
          </div>
          <div class="day-title">${esc(day.name)}</div>
          <div class="day-desc">${esc(day.focus)}</div>
          ${pct > 0 ? `<div class="day-progress-bar"><span style="width:${pct}%"></span></div>` : ""}
        </button>
      `;
    }).join("");

    return `
      <div class="intro-box">
        <div>
          <div class="eyebrow">Plan de Vacaciones · 6 días</div>
          <div class="small muted">Esta semana: <strong class="mono" style="color:var(--text)">${doneCount}/6</strong> entrenamientos</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-action="open-day" data-day="${DATA.DAYS[tIdx].id}">
          Ir a hoy ›
        </button>
      </div>
      <div class="stack">${cards}</div>
    `;
  }

  /* ---------- RENDER: DÍA DE DESCANSO ---------- */
  function renderRestDay(day) {
    return `
      <div class="row-between">
        <button type="button" class="btn btn-ghost btn-sm" data-action="back-days">‹ Volver</button>
        <span class="pill">DESCANSO</span>
      </div>
      <div class="card stack">
        <div>
          <div class="eyebrow">${esc(day.short)} · RECUPERACIÓN</div>
          <h2 class="title-lg" style="margin-top:4px">${esc(day.name)} — ${esc(day.focus)}</h2>
        </div>
        <p class="small muted" style="margin:0">${esc(day.summary)}</p>
        <ul class="guide-list">
          ${day.tips.map((t) => `<li>${esc(t)}</li>`).join("")}
        </ul>
        <button type="button" class="btn btn-secondary btn-block" data-action="open-settings">
          Abrir Ajustes y Exportar Respaldo
        </button>
      </div>
    `;
  }

  /* ---------- RENDER: PISCINA + MODO CAPTURA ---------- */
  function renderPoolDay(day) {
    const sess = ensureActiveSession(day.id);
    const vInfo = getVideoInfo(day.videoId);
    const allItems = day.poolBlocks.flatMap((b) => b.items);
    const doneItems = allItems.filter((it) => sess.poolChecks[it.id]).length;
    const pct = Math.round((doneItems / allItems.length) * 100);

    const blocksHtml = day.poolBlocks.map((block) => {
      const itemsHtml = block.items.map((it) => {
        const checked = Boolean(sess.poolChecks[it.id]);
        return `
          <div class="check-item ${checked ? "is-checked" : ""}">
            <button type="button" class="check-box" data-action="toggle-pool-check" data-id="${it.id}" aria-label="Marcar bloque">
              ${checked ? "✓" : ""}
            </button>
            <div class="check-body">
              <div class="check-title">${esc(it.name)}</div>
              <div class="check-sub mono">${esc(it.spec)}</div>
            </div>
            <button type="button" class="btn btn-ghost btn-xs no-capture" data-action="open-pool-guide" data-day="${day.id}" data-item="${it.id}">
              Guía ›
            </button>
          </div>
        `;
      }).join("");

      return `
        <div class="pool-block">
          <div class="row-between">
            <div class="title-md">${esc(block.title)}</div>
            <span class="pill pill-info mono">${esc(block.total)}</span>
          </div>
          <div class="stack-sm">${itemsHtml}</div>
        </div>
      `;
    }).join("");

    return `
      <div class="capture-exit-bar">
        <span>Modo Captura activo (toma tu pantallazo)</span>
        <button type="button" class="btn btn-primary btn-xs" data-action="toggle-capture">Salir</button>
      </div>

      <div class="workout-head no-capture">
        <div class="row-between">
          <button type="button" class="btn btn-ghost btn-sm" data-action="back-days">‹ Días</button>
          <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-capture">Modo Captura</button>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div class="card-tight stack-sm">
        <div class="row-between">
          <span class="eyebrow">${esc(day.name)} · PISCINA</span>
          <span class="xs mono muted">${esc(day.duration)}</span>
        </div>
        <h2 class="title-lg">${esc(day.focus)}</h2>
        <p class="small muted no-capture" style="margin:0">${esc(day.summary)}</p>
      </div>

      <div class="video-bar no-capture">
        <div class="video-meta">
          <div class="xs dim">Video principal del día</div>
          <div class="video-title">${esc(vInfo.title)}</div>
          <div class="xs muted">${esc(vInfo.channel)} · ${esc(vInfo.duration)}${vInfo.isCustom ? " · Personalizado" : ""}</div>
        </div>
        <div class="row">
          <button type="button" class="btn btn-ghost btn-xs" data-action="edit-video" data-vid="${vInfo.id}">Editar</button>
          <a href="${esc(vInfo.url)}" target="_blank" rel="noopener" class="btn btn-primary btn-xs">Ver ↗</a>
        </div>
      </div>

      ${blocksHtml}

      <div class="card-tight stack-sm">
        <div class="eyebrow">Pilares técnicos para recordar en el agua</div>
        <ul class="guide-list">
          ${day.pillars.map((p) => `<li>${esc(p)}</li>`).join("")}
        </ul>
      </div>

      <div class="card-tight stack-sm no-capture">
        <label class="eyebrow" for="pool-notes-input">Notas de tu sesión (sensaciones, metros, respiración)</label>
        <textarea id="pool-notes-input" class="pool-notes" data-action="pool-notes" placeholder="Ej: Logré 3 largos seguidos exhalando bien, falta soltar tobillos...">${esc(sess.poolNotes || "")}</textarea>
      </div>

      <div class="row no-capture">
        <button type="button" class="btn btn-primary btn-block" data-action="finish-session">
          Finalizar sesión de piscina ✓
        </button>
      </div>
    `;
  }

  /* ---------- RENDER: TEMPORIZADOR UNIFICADO ---------- */
  function renderTimerBox(allowWorkMode) {
    const mode = allowWorkMode ? timer.mode : "rest";
    if (!allowWorkMode && timer.mode !== "rest") {
      timer.mode = "rest";
      timer.remaining = timer.restSelected;
    }

    const presets = mode === "work" ? PRESETS.work : PRESETS.rest;
    const activeVal = mode === "work" ? timer.workSelected : timer.restSelected;
    const delta = mode === "work" ? 5 : 15;

    return `
      <div class="timer-box ${timer.running ? "is-running" : ""}" data-timer-box>
        <div class="row-between">
          <div class="timer-mode-tabs">
            <button type="button" class="timer-mode-btn ${mode === "work" ? "active" : ""}" data-action="timer-mode" data-mode="work">Temporizador</button>
            <button type="button" class="timer-mode-btn ${mode === "rest" ? "active" : ""}" data-action="timer-mode" data-mode="rest">Descanso</button>
          </div>
          <div class="timer-display" data-timer-display>${formatTime(timer.remaining)}</div>
        </div>

        <div class="preset-row">
          ${presets.map((s) => `
            <button type="button" class="preset-btn ${s === activeVal ? "active" : ""}" data-action="timer-preset" data-val="${s}">
              ${s < 60 ? `${s}s` : s % 60 === 0 ? `${s / 60}m` : `${s}s`}
            </button>
          `).join("")}
          <button type="button" class="preset-btn" data-action="timer-nudge" data-delta="${-delta}">-${delta}s</button>
          <button type="button" class="preset-btn" data-action="timer-nudge" data-delta="${delta}">+${delta}s</button>
        </div>

        <div class="row">
          <button type="button" class="btn btn-sm ${timer.running ? "btn-secondary" : "btn-primary"}" style="flex:1" data-action="timer-toggle">
            ${timer.running ? "Pausar" : "Iniciar"}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="timer-reset">Reiniciar</button>
        </div>
      </div>
    `;
  }

  /* ---------- RENDER: DÍA DE ENTRENO PASO A PASO ---------- */
  function renderWorkoutDay(day) {
    const sess = ensureActiveSession(day.id);
    if (sess.stepIndex >= day.steps.length) sess.stepIndex = day.steps.length - 1;
    if (sess.stepIndex < 0) sess.stepIndex = 0;

    const rawStep = day.steps[sess.stepIndex];
    const step = resolveStep(rawStep);
    const total = day.steps.length;
    const pct = Math.round(((sess.stepIndex + 1) / total) * 100);
    const vInfo = getVideoInfo(step.videoId);

    // Sincronizar temporizador para este paso (sin auto-inicio)
    const defaultTimerMode = (step.mode === "checklist" || step.isometric) ? "work" : "rest";
    syncTimerForStep(
      `${day.id}:${step.id}:${step.level || 0}`,
      defaultTimerMode,
      step.defaultTimer || 30,
      step.rest || 90
    );

    let bodyHtml = "";

    if (step.mode === "checklist") {
      const itemsHtml = step.items.map((it) => {
        const checked = Boolean(sess.checks[it.id]);
        return `
          <div class="check-item ${checked ? "is-checked" : ""}">
            <button type="button" class="check-box" data-action="toggle-check" data-id="${it.id}" aria-label="Completar">
              ${checked ? "✓" : ""}
            </button>
            <div class="check-body">
              <div class="check-title">${esc(it.name)}</div>
              <div class="check-sub">${esc(it.cue)}</div>
            </div>
            <button type="button" class="btn btn-ghost btn-xs" data-action="open-check-guide" data-step="${step.id}" data-item="${it.id}">
              Guía ›
            </button>
          </div>
        `;
      }).join("");

      bodyHtml = `
        ${renderTimerBox(true)}
        <div class="check-list">${itemsHtml}</div>
      `;
    } else {
      const rows = getSetsForStep(step);
      const key = stepStorageKey(step);
      const last = state.lastPerf[key];
      const goalMet = checkLadderGoalMet(step, rows);
      const unitLabel = step.unit === "seg" ? "Seg" : "Reps";
      const placeholderVal = step.unit === "seg" ? "seg" : "reps";

      const ladderStrip = step.mode === "ladder" ? `
        <div class="ladder-strip">
          <div>
            <div class="xs muted">${esc(step.ladderName)} · <strong style="color:var(--accent)">Nivel ${step.level}/${step.ladderTotal}</strong></div>
            <div class="xs dim">Meta para subir: ${esc(step.goal)}</div>
          </div>
          <button type="button" class="btn btn-secondary btn-xs" data-action="open-level-picker" data-ladder="${step.ladderId}">
            Cambiar nivel ›
          </button>
        </div>
      ` : "";

      const levelUpBanner = goalMet ? `
        <div class="level-up-banner">
          <div>
            <strong style="color:var(--accent)">¡Meta superada!</strong>
            <div class="xs muted">Listo para pasar al Nivel ${step.level + 1}</div>
          </div>
          <button type="button" class="btn btn-primary btn-xs" data-action="level-up-now" data-ladder="${step.ladderId}">
            Subir nivel ↑
          </button>
        </div>
      ` : "";

      const lastTimeBar = last ? `
        <div class="last-time-bar">
          <span>Última vez (${formatShortDate(last.date)}):</span>
          <strong class="mono" style="color:var(--text)">${esc(last.summary)}</strong>
        </div>
      ` : "";

      const setsHtml = rows.map((r, idx) => `
        <div class="set-row ${step.trackWeight ? "" : "no-weight"} ${r.done ? "is-done" : ""}" data-set-row="${idx}">
          <div class="set-num">${idx + 1}</div>
          ${step.trackWeight ? `
            <input type="text" inputmode="decimal" class="set-input" data-action="set-weight" data-idx="${idx}" value="${esc(r.weight)}" placeholder="kg">
          ` : ""}
          <input type="text" inputmode="decimal" class="set-input" data-action="set-val" data-idx="${idx}" value="${esc(r.val)}" placeholder="${placeholderVal}">
          <button type="button" class="set-check" data-action="toggle-set" data-idx="${idx}" aria-label="Marcar serie">
            ${r.done ? "✓" : ""}
          </button>
        </div>
      `).join("");

      bodyHtml = `
        ${ladderStrip}
        ${levelUpBanner}
        ${lastTimeBar}
        <div class="sets-box">
          <div class="sets-head ${step.trackWeight ? "" : "no-weight"}">
            <span style="text-align:center">#</span>
            ${step.trackWeight ? `<span style="text-align:center">Peso (kg)</span>` : ""}
            <span style="text-align:center">${unitLabel} (${esc(step.target)})</span>
            <span style="text-align:center">OK</span>
          </div>
          ${setsHtml}
          <div class="row-between" style="margin-top:2px">
            <span class="xs dim">Descanso sugerido: <strong class="mono muted">${formatTime(step.rest || 90)}</strong></span>
            <div class="row">
              <button type="button" class="btn btn-ghost btn-xs" data-action="remove-set">− Serie</button>
              <button type="button" class="btn btn-ghost btn-xs" data-action="add-set">+ Serie</button>
            </div>
          </div>
        </div>
        ${renderTimerBox(true)}
      `;
    }

    return `
      <div class="workout-head">
        <div class="row-between">
          <button type="button" class="btn btn-ghost btn-sm" data-action="back-days">‹ Días</button>
          <button type="button" class="step-picker-btn" data-action="open-step-picker">
            Paso ${sess.stepIndex + 1} de ${total} ▾
          </button>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div class="card stack">
        <div class="row-between" style="align-items:flex-start">
          <div>
            <div class="eyebrow">${esc(step.phase)}</div>
            <h2 class="title-lg" style="margin-top:3px">${esc(step.name)}</h2>
          </div>
          <button type="button" class="btn btn-secondary btn-xs" data-action="open-step-guide">
            Ver guía ›
          </button>
        </div>

        <div data-stickman="${esc(step.anim || "hollow_hold")}"></div>

        <div class="video-bar">
          <div class="video-meta">
            <div class="video-title">${esc(vInfo.title)}</div>
            <div class="xs muted">${esc(vInfo.channel)} · ${esc(vInfo.duration)}${vInfo.isCustom ? " · Personalizado" : ""}</div>
          </div>
          <div class="row">
            <button type="button" class="btn btn-ghost btn-xs" data-action="edit-video" data-vid="${vInfo.id}">Editar</button>
            <a href="${esc(vInfo.url)}" target="_blank" rel="noopener" class="btn btn-primary btn-xs">Video ↗</a>
          </div>
        </div>

        ${bodyHtml}
      </div>

      <div class="step-footer">
        <button type="button" class="btn btn-secondary" data-action="prev-step" ${sess.stepIndex === 0 ? "disabled style=\"opacity:0.45\"" : ""}>
          ‹ Anterior
        </button>
        ${sess.stepIndex < total - 1
          ? `<button type="button" class="btn btn-primary" data-action="next-step">Siguiente ›</button>`
          : `<button type="button" class="btn btn-primary" data-action="finish-session">Finalizar sesión ✓</button>`
        }
      </div>
    `;
  }

  /* ---------- RENDER: VISTA 2 — ESCALERAS ---------- */
  function renderLaddersView() {
    const cards = Object.values(DATA.LADDERS).map((ladder) => {
      const cur = state.levels[ladder.id] || 1;
      const curLvl = ladder.levels.find((l) => l.level === cur) || ladder.levels[0];

      const rows = ladder.levels.map((lvl) => {
        const isCur = lvl.level === cur;
        const isPassed = lvl.level < cur;
        return `
          <div class="ladder-step-row ${isCur ? "is-current" : ""} ${isPassed ? "is-passed" : ""}">
            <button type="button" style="flex:1;text-align:left" data-action="set-ladder-level" data-ladder="${ladder.id}" data-level="${lvl.level}">
              <div class="small" style="font-weight:600">
                <span class="mono" style="color:${isCur ? "var(--accent)" : "var(--text-dim)"}">N${lvl.level}</span> · ${esc(lvl.name)}
              </div>
              <div class="xs muted">${lvl.sets} × ${esc(lvl.target)} · Meta: ${esc(lvl.goal)}</div>
            </button>
            <button type="button" class="btn btn-ghost btn-xs" data-action="open-ladder-guide" data-ladder="${ladder.id}" data-level="${lvl.level}">
              Guía ›
            </button>
          </div>
        `;
      }).join("");

      return `
        <div class="ladder-card">
          <div class="row-between" style="align-items:flex-start">
            <div>
              <div class="eyebrow">Nivel ${cur} de ${ladder.levels.length}</div>
              <h3 class="title-md" style="margin-top:2px">${esc(ladder.name)}</h3>
              <div class="xs muted">${esc(ladder.subtitle)}</div>
            </div>
            <span class="pill pill-accent mono">N${cur}</span>
          </div>
          <div data-stickman="${esc(curLvl.anim)}"></div>
          <div class="ladder-steps">${rows}</div>
        </div>
      `;
    }).join("");

    return `
      <div class="card-tight">
        <div class="eyebrow">5 Escaleras Sincronizadas</div>
        <div class="small muted">Toca cualquier nivel para activarlo: tu rutina del lunes, miércoles y jueves se actualiza al instante.</div>
      </div>
      <div class="stack">${cards}</div>
    `;
  }

  /* ---------- RENDER: VISTA 3 — PROGRESO ---------- */
  function renderProgressView() {
    const weekDone = completedDaysThisWeek();
    const totalSessions = state.history.length;
    const totalLevels = Object.values(state.levels).reduce((a, b) => a + b, 0);
    const maxLevels = Object.values(DATA.LADDERS).reduce((a, l) => a + l.levels.length, 0);

    const weekCells = DATA.DAYS.map((d) => {
      const done = weekDone.has(d.id);
      return `
        <div class="week-cell ${done ? "is-done" : ""}">
          <span>${d.short}</span>
          <span>${done ? "✓" : d.type === "rest" ? "—" : "·"}</span>
        </div>
      `;
    }).join("");

    const ladderBars = Object.values(DATA.LADDERS).map((l) => {
      const cur = state.levels[l.id] || 1;
      const pct = Math.round((cur / l.levels.length) * 100);
      return `
        <div class="stack-sm">
          <div class="row-between small">
            <span>${esc(l.name)}</span>
            <span class="mono xs" style="color:var(--accent)">Nivel ${cur}/${l.levels.length}</span>
          </div>
          <div class="day-progress-bar"><span style="width:${pct}%"></span></div>
        </div>
      `;
    }).join("");

    const historyHtml = state.history.length === 0
      ? `<div class="small muted">Todavía no completaste ninguna sesión. Al terminar un entrenamiento verás tu historial aquí.</div>`
      : state.history.slice(0, 20).map((h) => `
          <div class="history-item">
            <div>
              <div class="small" style="font-weight:600">${esc(h.dayName)} · <span class="mono muted">${formatShortDate(h.date)}</span></div>
              <div class="xs muted">${esc(h.summary || "Sesión completada")}${h.durationMin ? ` · ${h.durationMin} min` : ""}</div>
              ${h.notes ? `<div class="xs dim" style="margin-top:4px">"${esc(h.notes)}"</div>` : ""}
            </div>
            <button type="button" class="btn btn-ghost btn-xs" data-action="delete-history" data-hid="${h.id}" title="Eliminar registro">✕</button>
          </div>
        `).join("");

    return `
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-val">${totalSessions}</div>
          <div class="stat-lbl">Sesiones</div>
        </div>
        <div class="stat-card">
          <div class="stat-val">${weekDone.size}/6</div>
          <div class="stat-lbl">Esta semana</div>
        </div>
        <div class="stat-card">
          <div class="stat-val">${totalLevels}/${maxLevels}</div>
          <div class="stat-lbl">Niveles</div>
        </div>
      </div>

      <div class="card stack">
        <div class="eyebrow">Semana actual</div>
        <div class="week-grid">${weekCells}</div>
      </div>

      <div class="card stack">
        <div class="eyebrow">Avance en escaleras</div>
        ${ladderBars}
      </div>

      <div class="card stack">
        <div class="row-between">
          <div class="eyebrow">Historial reciente</div>
          <button type="button" class="btn btn-ghost btn-xs" data-action="export-json">Exportar JSON</button>
        </div>
        <div class="stack-sm">${historyHtml}</div>
      </div>
    `;
  }

  /* ---------- RENDER PRINCIPAL ---------- */
  function render() {
    const main = document.getElementById("main-content");
    if (!main) return;

    document.body.classList.remove("capture-mode");
    renderNav();
    renderResumeBanner();

    let html = "";
    if (ui.tab === "routine") {
      if (!ui.viewDayId) {
        html = renderDayList();
      } else {
        const day = getDayById(ui.viewDayId);
        if (day.type === "rest") html = renderRestDay(day);
        else if (day.type === "pool") html = renderPoolDay(day);
        else html = renderWorkoutDay(day);
      }
    } else if (ui.tab === "ladders") {
      html = renderLaddersView();
    } else if (ui.tab === "progress") {
      html = renderProgressView();
    }

    main.innerHTML = html;
    STICKMAN.clearDisconnected();
    STICKMAN.mountAll(main);
  }

  /* ---------- MODALES ---------- */
  function openModal(title, bodyHtml, footHtml) {
    const root = document.getElementById("modal-root");
    if (!root) return;
    root.classList.remove("hidden");
    root.innerHTML = `
      <div class="modal-sheet" role="dialog" aria-modal="true">
        <div class="modal-head">
          <h3 class="title-md">${esc(title)}</h3>
          <button type="button" class="icon-btn" data-action="close-modal" aria-label="Cerrar">✕</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${footHtml ? `<div class="modal-foot">${footHtml}</div>` : ""}
      </div>
    `;
    STICKMAN.mountAll(root);
  }

  function closeModal() {
    const root = document.getElementById("modal-root");
    if (!root) return;
    root.classList.add("hidden");
    root.innerHTML = "";
    STICKMAN.clearDisconnected();
  }

  function openGuideModal(item) {
    const vInfo = item.videoId ? getVideoInfo(item.videoId) : null;
    const stepsHtml = item.steps && item.steps.length
      ? `<div class="guide-block"><div class="eyebrow">Cómo hacerlo paso a paso</div><ol class="guide-list">${item.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></div>`
      : "";

    const doDontHtml = (item.do || item.dont) ? `
      <div class="do-dont-grid">
        <div class="do-box">
          <strong style="color:var(--accent)">✓ SÍ HACER</strong>
          ${(item.do || []).map((x) => `<div>• ${esc(x)}</div>`).join("")}
        </div>
        <div class="dont-box">
          <strong style="color:var(--danger)">✕ EVITAR</strong>
          ${(item.dont || []).map((x) => `<div>• ${esc(x)}</div>`).join("")}
        </div>
      </div>
    ` : "";

    const failHtml = item.failTip ? `
      <div class="card-tight" style="background:var(--warn-soft);border-color:var(--warn-border)">
        <div class="xs" style="color:var(--warn);font-weight:700">SI TE CUESTA O FALLAS UNA SERIE</div>
        <div class="small" style="margin-top:4px">${esc(item.failTip)}</div>
      </div>
    ` : "";

    const videoHtml = vInfo ? `
      <div class="video-bar">
        <div class="video-meta">
          <div class="video-title">${esc(vInfo.title)}</div>
          <div class="xs muted">${esc(vInfo.channel)} · ${esc(vInfo.duration)}</div>
        </div>
        <a href="${esc(vInfo.url)}" target="_blank" rel="noopener" class="btn btn-primary btn-xs">Abrir video ↗</a>
      </div>
    ` : "";

    const body = `
      <div data-stickman="${esc(item.anim || "hollow_hold")}" data-stickman-large="1"></div>
      ${item.why ? `<div class="guide-block"><div class="eyebrow">Para qué sirve</div><div class="small muted">${esc(item.why)}</div></div>` : ""}
      ${stepsHtml}
      ${doDontHtml}
      ${failHtml}
      ${videoHtml}
    `;

    openModal(item.name || "Guía técnica", body);
  }

  function openStepPickerModal() {
    const sess = state.activeSession;
    if (!sess) return;
    const day = getDayById(sess.dayId);
    const rows = day.steps.map((raw, i) => {
      const s = resolveStep(raw);
      const done = isStepComplete(raw, sess);
      const isCur = i === sess.stepIndex;
      return `
        <button type="button" class="ladder-step-row ${isCur ? "is-current" : ""}" data-action="jump-step" data-idx="${i}">
          <div>
            <div class="small" style="font-weight:600"><span class="mono dim">${i + 1}.</span> ${esc(s.name)}</div>
            <div class="xs muted">${esc(s.phase)}</div>
          </div>
          <span class="pill ${done ? "pill-accent" : ""}">${done ? "✓" : isCur ? "AQUÍ" : "Ir"}</span>
        </button>
      `;
    }).join("");
    openModal(`Pasos de ${day.name}`, `<div class="stack-sm">${rows}</div>`);
  }

  function openLevelPickerModal(ladderId) {
    const ladder = DATA.LADDERS[ladderId];
    const cur = state.levels[ladderId] || 1;
    const rows = ladder.levels.map((lvl) => `
      <button type="button" class="ladder-step-row ${lvl.level === cur ? "is-current" : ""}" data-action="pick-level-live" data-ladder="${ladderId}" data-level="${lvl.level}">
        <div>
          <div class="small" style="font-weight:600">Nivel ${lvl.level} · ${esc(lvl.name)}</div>
          <div class="xs muted">${lvl.sets} × ${esc(lvl.target)} · Meta: ${esc(lvl.goal)}</div>
        </div>
        ${lvl.level === cur ? `<span class="pill pill-accent">ACTUAL</span>` : ""}
      </button>
    `).join("");
    openModal(ladder.name, `<div class="stack-sm">${rows}</div>`);
  }

  function openEditVideoModal(videoId) {
    const vInfo = getVideoInfo(videoId);
    const body = `
      <div class="stack">
        <div class="small muted">Pega tu propio enlace de YouTube o TikTok para <strong>${esc(vInfo.title)}</strong>. Déjalo vacío o toca Restaurar para volver al video verificado.</div>
        <input id="custom-video-input" type="url" class="field-input" value="${esc(vInfo.isCustom ? vInfo.url : "")}" placeholder="https://www.youtube.com/watch?v=... o TikTok">
        <div class="xs dim">Video por defecto: ${esc(vInfo.defaultUrl)}</div>
        <div class="row">
          <button type="button" class="btn btn-primary" style="flex:1" data-action="save-video" data-vid="${videoId}">Guardar link</button>
          <button type="button" class="btn btn-ghost" data-action="reset-video" data-vid="${videoId}">Restaurar</button>
        </div>
      </div>
    `;
    openModal("Editar enlace de video", body);
  }

  function openVideoCatalogModal() {
    const rows = Object.keys(DATA.VIDEOS).map((vid) => {
      const v = getVideoInfo(vid);
      return `
        <div class="catalog-row">
          <div class="row-between">
            <div>
              <div class="small" style="font-weight:600">${esc(v.title)}</div>
              <div class="xs muted">${esc(v.channel)} · ${esc(v.duration)}${v.isCustom ? " · Personalizado" : ""}</div>
            </div>
            <div class="row">
              <button type="button" class="btn btn-ghost btn-xs" data-action="edit-video" data-vid="${vid}">Editar</button>
              <a href="${esc(v.url)}" target="_blank" rel="noopener" class="btn btn-secondary btn-xs">↗</a>
            </div>
          </div>
        </div>
      `;
    }).join("");
    openModal("Catálogo de Videos", `<div class="stack-sm">${rows}</div>`);
  }

  function openHelpModal() {
    const body = `
      <div class="stack">
        <div class="guide-block">
          <div class="eyebrow">1. Entrenamiento paso a paso</div>
          <div class="small muted">Entra al día de hoy, marca tus series y usa el botón <strong>Paso X de Y ▾</strong> si necesitas cambiar el orden (por ejemplo, si una máquina del gym está ocupada).</div>
        </div>
        <div class="guide-block">
          <div class="eyebrow">2. Escaleras sincronizadas</div>
          <div class="small muted">Tus 5 habilidades (Muscle Up, L-Sit, Dragon Flag, Handstand, Rana/Elbow) se actualizan en toda la app cuando cambias de nivel. Si completas todas las series superando la meta, aparecerá un aviso verde para subir al instante.</div>
        </div>
        <div class="guide-block">
          <div class="eyebrow">3. Animaciones y Temporizador</div>
          <div class="small muted">Toca <strong>0.5×</strong> o <strong>⏸</strong> sobre el stickman para ver el movimiento en cámara lenta. El <strong>Temporizador</strong> nunca arranca solo al elegir segundos: toca <strong>Iniciar</strong> cuando ya estés en posición.</div>
        </div>
        <div class="guide-block">
          <div class="eyebrow">4. Piscina y Respaldo</div>
          <div class="small muted">En Martes y Viernes usa <strong>Modo Captura</strong> para tomar un pantallazo limpio antes de entrar al agua. Los domingos entra a <strong>Ajustes (⚙) → Exportar JSON</strong> para guardar una copia de tu progreso.</div>
        </div>
      </div>
    `;
    openModal("Cómo usar KINETIC", body);
  }

  function openSettingsModal() {
    const body = `
      <div class="stack">
        <div class="row-between card-tight">
          <div>
            <div class="small" style="font-weight:600">Sonido de temporizador</div>
            <div class="xs muted">Pitido suave y vibración al terminar</div>
          </div>
          <button type="button" class="btn btn-sm ${state.sound ? "btn-primary" : "btn-secondary"}" data-action="toggle-sound">
            ${state.sound ? "Activado" : "Silencio"}
          </button>
        </div>

        <button type="button" class="btn btn-secondary btn-block" data-action="open-video-catalog">
          Catálogo de Videos (ver y editar links)
        </button>

        <div class="card-tight stack-sm">
          <div class="eyebrow">Respaldo de datos</div>
          <div class="row">
            <button type="button" class="btn btn-secondary btn-sm" style="flex:1" data-action="export-json">Exportar JSON</button>
            <button type="button" class="btn btn-secondary btn-sm" style="flex:1" data-action="trigger-import">Importar JSON</button>
            <input type="file" id="import-json-file" accept=".json,application/json" class="hidden">
          </div>
        </div>

        ${state.activeSession ? `
          <button type="button" class="btn btn-ghost btn-block" data-action="discard-session">
            Descartar entrenamiento en curso
          </button>
        ` : ""}

        <button type="button" class="btn btn-danger btn-block" data-action="reset-all">
          Borrar todos los datos (reiniciar de fábrica)
        </button>
      </div>
    `;
    openModal("Ajustes · KINETIC v2", body);
  }

  /* ---------- FINALIZAR SESIÓN ---------- */
  function finishCurrentSession() {
    const sess = state.activeSession;
    if (!sess) return;
    const day = getDayById(sess.dayId);
    const today = isoDate();
    const durationMin = Math.max(1, Math.round((Date.now() - (sess.startedAt || Date.now())) / 60000));

    let summary = "";

    if (day.type === "workout") {
      let doneSets = 0;
      day.steps.forEach((raw) => {
        const step = resolveStep(raw);
        if (step.mode === "checklist") return;
        const key = stepStorageKey(step);
        const rows = sess.setsData[key];
        if (!rows) return;
        const completed = rows.filter((r) => r.done);
        if (completed.length > 0) {
          doneSets += completed.length;
          const vals = completed.map((r) => {
            const v = r.val || "✓";
            return step.trackWeight && r.weight ? `${r.weight}kg×${v}` : `${v}${step.unit === "seg" ? "s" : ""}`;
          }).join(" · ");
          state.lastPerf[key] = {
            date: today,
            summary: vals,
            sets: rows.map((r) => ({ val: r.val, weight: r.weight })),
            level: step.level || null
          };
        }
      });
      summary = `${doneSets} series registradas`;
    } else if (day.type === "pool") {
      const allItems = day.poolBlocks.flatMap((b) => b.items);
      const count = allItems.filter((it) => sess.poolChecks[it.id]).length;
      summary = `${count}/${allItems.length} bloques de piscina`;
    }

    state.history.unshift({
      id: `h_${Date.now()}`,
      date: today,
      dayId: day.id,
      dayName: day.name,
      durationMin: durationMin > 240 ? null : durationMin,
      summary,
      notes: sess.poolNotes ? sess.poolNotes.trim() : ""
    });

    state.activeSession = null;
    stopTimerInterval();
    saveState();

    ui.viewDayId = null;
    ui.tab = "progress";
    render();
    showToast(`¡${day.name} completado y guardado!`);
  }

  /* ---------- EXPORTAR / IMPORTAR JSON ---------- */
  function exportJSON() {
    try {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `kinetic-respaldo-${isoDate()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Respaldo JSON descargado");
    } catch (e) {
      showToast("Error al exportar respaldo");
    }
  }

  function importJSONFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const def = defaultState();
        state = {
          ...def,
          ...parsed,
          levels: { ...def.levels, ...(parsed.levels || {}) },
          customVideos: { ...(parsed.customVideos || {}) },
          lastPerf: { ...(parsed.lastPerf || {}) },
          history: Array.isArray(parsed.history) ? parsed.history : []
        };
        saveState();
        closeModal();
        render();
        showToast("Respaldo importado con éxito");
      } catch (e) {
        showToast("Archivo JSON inválido");
      }
    };
    reader.readAsText(file);
  }

  /* ---------- DELEGACIÓN SEGURA DE EVENTOS ---------- */
  document.addEventListener("click", (e) => {
    // Cerrar modal al tocar fondo oscuro
    if (e.target && e.target.id === "modal-root") {
      closeModal();
      return;
    }

    const el = e.target.closest("[data-action], [data-tab]");
    if (!el) return;

    // Navegación barra inferior
    const tab = el.getAttribute("data-tab");
    if (tab) {
      ui.tab = tab;
      if (tab === "routine") ui.viewDayId = null;
      render();
      window.scrollTo(0, 0);
      return;
    }

    const action = el.getAttribute("data-action");

    switch (action) {
      case "open-day": {
        const dayId = el.getAttribute("data-day");
        ui.tab = "routine";
        ui.viewDayId = dayId;
        render();
        window.scrollTo(0, 0);
        break;
      }

      case "back-days":
        ui.viewDayId = null;
        document.body.classList.remove("capture-mode");
        render();
        window.scrollTo(0, 0);
        break;

      case "resume-session":
        if (state.activeSession) {
          ui.tab = "routine";
          ui.viewDayId = state.activeSession.dayId;
          render();
          window.scrollTo(0, 0);
        }
        break;

      case "prev-step":
        if (state.activeSession && state.activeSession.stepIndex > 0) {
          state.activeSession.stepIndex -= 1;
          saveState();
          render();
          window.scrollTo(0, 0);
        }
        break;

      case "next-step": {
        if (!state.activeSession) break;
        const day = getDayById(state.activeSession.dayId);
        if (state.activeSession.stepIndex < day.steps.length - 1) {
          state.activeSession.stepIndex += 1;
          saveState();
          render();
          window.scrollTo(0, 0);
        }
        break;
      }

      case "jump-step": {
        const idx = Number(el.getAttribute("data-idx"));
        if (state.activeSession && !Number.isNaN(idx)) {
          state.activeSession.stepIndex = idx;
          saveState();
          closeModal();
          render();
          window.scrollTo(0, 0);
        }
        break;
      }

      case "open-step-picker":
        openStepPickerModal();
        break;

      case "toggle-check": {
        const id = el.getAttribute("data-id");
        if (state.activeSession && id) {
          state.activeSession.checks[id] = !state.activeSession.checks[id];
          saveState();
          render();
        }
        break;
      }

      case "toggle-pool-check": {
        const id = el.getAttribute("data-id");
        if (state.activeSession && id) {
          state.activeSession.poolChecks[id] = !state.activeSession.poolChecks[id];
          saveState();
          render();
        }
        break;
      }

      case "toggle-capture":
        document.body.classList.toggle("capture-mode");
        break;

      case "toggle-set": {
        if (!state.activeSession) break;
        const idx = Number(el.getAttribute("data-idx"));
        const day = getDayById(state.activeSession.dayId);
        const step = resolveStep(day.steps[state.activeSession.stepIndex]);
        const rows = getSetsForStep(step);
        if (rows[idx]) {
          rows[idx].done = !rows[idx].done;
          saveState();
          render();
        }
        break;
      }

      case "add-set": {
        if (!state.activeSession) break;
        const day = getDayById(state.activeSession.dayId);
        const step = resolveStep(day.steps[state.activeSession.stepIndex]);
        const rows = getSetsForStep(step);
        const lastRow = rows[rows.length - 1] || { val: "", weight: "" };
        rows.push({ val: lastRow.val, weight: lastRow.weight, done: false });
        saveState();
        render();
        break;
      }

      case "remove-set": {
        if (!state.activeSession) break;
        const day = getDayById(state.activeSession.dayId);
        const step = resolveStep(day.steps[state.activeSession.stepIndex]);
        const rows = getSetsForStep(step);
        if (rows.length > 1) {
          rows.pop();
          saveState();
          render();
        }
        break;
      }

      /* Temporizador unificado (sin auto-inicio) */
      case "timer-mode": {
        const mode = el.getAttribute("data-mode");
        if (mode !== timer.mode) {
          stopTimerInterval();
          timer.mode = mode;
          timer.remaining = mode === "work" ? timer.workSelected : timer.restSelected;
          const container = document.querySelector("[data-timer-box]");
          if (container) {
            container.outerHTML = renderTimerBox(true);
          }
        }
        break;
      }

      case "timer-preset": {
        const val = Number(el.getAttribute("data-val"));
        stopTimerInterval();
        if (timer.mode === "work") timer.workSelected = val;
        else timer.restSelected = val;
        timer.remaining = val;
        updateTimerDOM();
        break;
      }

      case "timer-nudge": {
        const delta = Number(el.getAttribute("data-delta"));
        stopTimerInterval();
        if (timer.mode === "work") {
          timer.workSelected = Math.max(5, timer.workSelected + delta);
          timer.remaining = timer.workSelected;
        } else {
          timer.restSelected = Math.max(15, timer.restSelected + delta);
          timer.remaining = timer.restSelected;
        }
        updateTimerDOM();
        break;
      }

      case "timer-toggle":
        if (timer.running) {
          stopTimerInterval();
          updateTimerDOM();
        } else {
          startTimer();
        }
        break;

      case "timer-reset":
        stopTimerInterval();
        timer.remaining = timer.mode === "work" ? timer.workSelected : timer.restSelected;
        updateTimerDOM();
        break;

      /* Escaleras */
      case "open-level-picker":
        openLevelPickerModal(el.getAttribute("data-ladder"));
        break;

      case "pick-level-live": {
        const ladderId = el.getAttribute("data-ladder");
        const level = Number(el.getAttribute("data-level"));
        state.levels[ladderId] = level;
        saveState();
        closeModal();
        render();
        showToast(`Actualizado a Nivel ${level}`);
        break;
      }

      case "level-up-now": {
        const ladderId = el.getAttribute("data-ladder");
        const ladder = DATA.LADDERS[ladderId];
        const next = Math.min(ladder.levels.length, (state.levels[ladderId] || 1) + 1);
        state.levels[ladderId] = next;
        saveState();
        render();
        showToast(`¡Subiste al Nivel ${next}!`);
        break;
      }

      case "set-ladder-level": {
        const ladderId = el.getAttribute("data-ladder");
        const level = Number(el.getAttribute("data-level"));
        state.levels[ladderId] = level;
        saveState();
        render();
        showToast(`Nivel ${level} activado en tu rutina`);
        break;
      }

      /* Guías */
      case "open-step-guide": {
        if (!state.activeSession) break;
        const day = getDayById(state.activeSession.dayId);
        const step = resolveStep(day.steps[state.activeSession.stepIndex]);
        openGuideModal(step);
        break;
      }

      case "open-check-guide": {
        if (!state.activeSession) break;
        const day = getDayById(state.activeSession.dayId);
        const stepId = el.getAttribute("data-step");
        const itemId = el.getAttribute("data-item");
        const step = day.steps.find((s) => s.id === stepId);
        const item = step && step.items && step.items.find((it) => it.id === itemId);
        if (item) openGuideModal(item);
        break;
      }

      case "open-pool-guide": {
        const day = getDayById(el.getAttribute("data-day"));
        const itemId = el.getAttribute("data-item");
        const item = day.poolBlocks.flatMap((b) => b.items).find((it) => it.id === itemId);
        if (item) openGuideModal(item);
        break;
      }

      case "open-ladder-guide": {
        const ladder = DATA.LADDERS[el.getAttribute("data-ladder")];
        const level = Number(el.getAttribute("data-level"));
        const lvl = ladder && ladder.levels.find((l) => l.level === level);
        if (lvl) openGuideModal({ ...lvl, videoId: lvl.videoId || ladder.videoId });
        break;
      }

      /* Videos */
      case "edit-video":
        openEditVideoModal(el.getAttribute("data-vid"));
        break;

      case "save-video": {
        const vid = el.getAttribute("data-vid");
        const inp = document.getElementById("custom-video-input");
        const url = inp ? inp.value.trim() : "";
        if (!url) {
          delete state.customVideos[vid];
          showToast("Restaurado al video por defecto");
        } else if (/^https?:\/\//i.test(url)) {
          state.customVideos[vid] = url;
          showToast("Link de video guardado");
        } else {
          showToast("El link debe empezar por https://");
          return;
        }
        saveState();
        closeModal();
        render();
        break;
      }

      case "reset-video": {
        const vid = el.getAttribute("data-vid");
        delete state.customVideos[vid];
        saveState();
        closeModal();
        render();
        showToast("Video restaurado al original");
        break;
      }

      case "open-video-catalog":
        openVideoCatalogModal();
        break;

      /* Sesión, Ajustes y Ayuda */
      case "finish-session":
        finishCurrentSession();
        break;

      case "delete-history": {
        const hid = el.getAttribute("data-hid");
        state.history = state.history.filter((h) => h.id !== hid);
        saveState();
        render();
        showToast("Registro eliminado");
        break;
      }

      case "open-help":
        openHelpModal();
        break;

      case "open-settings":
        openSettingsModal();
        break;

      case "close-modal":
        closeModal();
        break;

      case "toggle-sound":
        state.sound = !state.sound;
        saveState();
        openSettingsModal();
        break;

      case "export-json":
        exportJSON();
        break;

      case "trigger-import": {
        const f = document.getElementById("import-json-file");
        if (f) f.click();
        break;
      }

      case "discard-session":
        state.activeSession = null;
        stopTimerInterval();
        saveState();
        closeModal();
        ui.viewDayId = null;
        render();
        showToast("Sesión en curso descartada");
        break;

      case "reset-all":
        if (confirm("¿Seguro que quieres borrar todo tu progreso, niveles e historial?")) {
          state = defaultState();
          stopTimerInterval();
          saveState();
          closeModal();
          ui.viewDayId = null;
          ui.tab = "routine";
          render();
          showToast("Datos reiniciados");
        }
        break;
    }
  });

  /* Inputs de series y notas sin perder el foco en móvil */
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (!el || !state.activeSession) return;
    const action = el.getAttribute("data-action");

    if (action === "pool-notes") {
      state.activeSession.poolNotes = el.value;
      saveState();
      return;
    }

    if (action === "set-val" || action === "set-weight") {
      const idx = Number(el.getAttribute("data-idx"));
      const day = getDayById(state.activeSession.dayId);
      const step = resolveStep(day.steps[state.activeSession.stepIndex]);
      const rows = getSetsForStep(step);
      if (rows[idx]) {
        if (action === "set-val") rows[idx].val = el.value;
        else rows[idx].weight = el.value;
        saveState();
      }
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target && e.target.id === "import-json-file") {
      importJSONFile(e.target.files && e.target.files[0]);
    }
  });

  /* ---------- ARRANQUE SEGURO ---------- */
  try {
    render();
  } catch (err) {
    console.error(err);
    const main = document.getElementById("main-content");
    if (main) {
      main.innerHTML = `
        <div class="card stack">
          <div class="title-md">Ocurrió un error al cargar la vista</div>
          <div class="small muted">${esc(err.message || err)}</div>
          <button type="button" class="btn btn-primary" onclick="location.reload()">Recargar app</button>
        </div>
      `;
    }
  }
})();
