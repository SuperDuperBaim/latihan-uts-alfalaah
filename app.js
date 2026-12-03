(() => {
  "use strict";

  const STORAGE_KEY_HISTORY = "web_soal_sd_v5_history_v1";
  const STORAGE_KEY_SOUND = "web_soal_sd_v5_sound_v1";
  const STORAGE_KEY_SHARE_LOCK = "web_soal_sd_v5_share_lock_v1";
  const MAX_HISTORY_ITEMS = 15;
  const AUTO_ADVANCE_MS = 2200;

  const QUIZ_BANK = window.QUIZ_BANK || {
    bahasa_indonesia: window.QUIZ_DATA
  };

  // DOM References
  const screens = {
    start: document.getElementById("screen-start"),
    quiz: document.getElementById("screen-quiz"),
    result: document.getElementById("screen-result")
  };

  const brandLink = document.getElementById("brand-link");
  const soundToggleBtn = document.getElementById("sound-toggle");
  const soundToggleLabel = document.getElementById("sound-toggle-label");
  const iconSoundOn = soundToggleBtn.querySelector(".icon-sound-on");
  const iconSoundOff = soundToggleBtn.querySelector(".icon-sound-off");

  const startForm = document.getElementById("start-form");
  const studentNameInput = document.getElementById("student-name");
  const studentClassInput = document.getElementById("student-class");
  const nameFeedback = document.getElementById("name-feedback");
  const shuffleCheckbox = document.getElementById("opt-shuffle");
  const subjectRadios = Array.from(document.querySelectorAll('input[name="subject"]'));
  const factSubject = document.getElementById("fact-subject");
  const factCount = document.getElementById("fact-count");
  const factTime = document.getElementById("fact-time");

  const historyEmpty = document.getElementById("history-empty");
  const historyTableWrap = document.getElementById("history-table-wrap");
  const historyTbody = document.getElementById("history-tbody");
  const btnClearHistory = document.getElementById("btn-clear-history");
  const historyUndoBar = document.getElementById("history-undo-bar");
  const btnUndoClear = document.getElementById("btn-undo-clear");

  const hudStudentName = document.getElementById("hud-student-name");
  const hudProgressText = document.getElementById("hud-progress-text");
  const hudCorrectCount = document.getElementById("hud-correct-count");
  const hudStreakPill = document.getElementById("hud-streak-pill");
  const hudStreakCount = document.getElementById("hud-streak-count");
  const hudPoints = document.getElementById("hud-points");
  const overallProgressFill = document.getElementById("overall-progress-fill");
  const btnPauseQuiz = document.getElementById("btn-pause-quiz");

  const quizStage = document.getElementById("quiz-stage");
  const timerBadge = document.getElementById("timer-badge");
  const timerSecondsEl = document.getElementById("timer-seconds");
  const timerWarnNote = document.getElementById("timer-warn-note");
  const timerBarFill = document.getElementById("timer-bar-fill");
  const questionTopic = document.getElementById("question-topic");
  const stimulusContainer = document.getElementById("stimulus-container");
  const questionHeading = document.getElementById("quiz-question-heading");
  const optionsGrid = document.getElementById("options-grid");
  const kbdHint = document.getElementById("kbd-hint");

  const feedbackBanner = document.getElementById("feedback-banner");
  const feedbackIcon = document.getElementById("feedback-icon");
  const feedbackTitle = document.getElementById("feedback-title");
  const feedbackDetail = document.getElementById("feedback-detail");
  const autoNextText = document.getElementById("auto-next-text");
  const btnHoldNext = document.getElementById("btn-hold-next");
  const btnNextQuestion = document.getElementById("btn-next-question");

  const resultModeNote = document.getElementById("result-mode-note");
  const resultHeading = document.getElementById("result-heading");
  const resultStudentInfo = document.getElementById("result-student-info");
  const resultTierMessage = document.getElementById("result-tier-message");
  const resultScore100 = document.getElementById("result-score-100");
  const resultCorrectRatio = document.getElementById("result-correct-ratio");
  const resultWrongRatio = document.getElementById("result-wrong-ratio");
  const resultQuizizzPoints = document.getElementById("result-quizizz-points");
  const resultBestStreak = document.getElementById("result-best-streak");
  const btnPlayFromShare = document.getElementById("btn-play-from-share");
  const btnRetryAll = document.getElementById("btn-retry-all");
  const btnRetryWrong = document.getElementById("btn-retry-wrong");
  const btnChangePlayer = document.getElementById("btn-change-player");
  const reviewPanel = document.getElementById("review-panel");
  const btnSharePng = document.getElementById("btn-share-png");
  const btnShareLink = document.getElementById("btn-share-link");
  const btnShareNative = document.getElementById("btn-share-native");
  const btnShareNativeLabel = document.getElementById("btn-share-native-label");
  const shareLockBanner = document.getElementById("share-lock-banner");
  const shareUrlInput = document.getElementById("share-url-input");
  const shareFeedback = document.getElementById("share-feedback");
  const DEFAULT_DOC_TITLE = document.title;

  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
  const reviewEmpty = document.getElementById("review-empty");
  const reviewEmptyText = document.getElementById("review-empty-text");
  const reviewList = document.getElementById("review-list");

  const pauseDialog = document.getElementById("pause-dialog");
  const pauseRemainingText = document.getElementById("pause-remaining-text");
  const pauseMainActions = document.getElementById("pause-main-actions");
  const quitConfirmBox = document.getElementById("quit-confirm-box");
  const btnResumeQuiz = document.getElementById("btn-resume-quiz");
  const btnAskQuit = document.getElementById("btn-ask-quit");
  const btnCancelQuit = document.getElementById("btn-cancel-quit");
  const btnConfirmQuit = document.getElementById("btn-confirm-quit");

  const violationDialog = document.getElementById("violation-dialog");
  const violationDesc = document.getElementById("violation-desc");
  const btnRestartViolation = document.getElementById("btn-restart-violation");

  // App State
  const state = {
    currentScreen: "start",
    soundEnabled: true,
    audioCtx: null,
    subjectId: "bahasa_indonesia",
    studentName: "",
    studentClass: "",
    mode: "full", // "full" | "retry-wrong"
    questions: [],
    currentIndex: 0,
    correctCount: 0,
    streak: 0,
    bestStreak: 0,
    totalPoints: 0,
    records: [],
    questionAnswered: false,
    isPaused: false,
    durationMs: 60000,
    remainingMs: 60000,
    lastFrameTs: 0,
    lastDisplayedSec: 60,
    warnAnnounced: false,
    rafId: null,
    autoAdvanceRafId: null,
    autoAdvanceRemainingMs: 0,
    autoAdvancePaused: false,
    lastAutoSec: 2,
    activeFilter: "all",
    undoHistoryBackup: null,
    undoTimeoutId: null,
    currentResult: null,
    sessionQuestions: [],
    shareLocked: false,
    violationActive: false,
    violationCount: 0,
    blurCheckTimer: null
  };

  // Safe Storage Helpers
  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }

  function loadHistory() {
    const raw = safeGetStorage(STORAGE_KEY_HISTORY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveHistory(items) {
    safeSetStorage(STORAGE_KEY_HISTORY, JSON.stringify(items.slice(0, MAX_HISTORY_ITEMS)));
  }

  function saveShareLock(resultData) {
    safeSetStorage(STORAGE_KEY_SHARE_LOCK, JSON.stringify(resultData));
  }

  function loadShareLock() {
    const raw = safeGetStorage(STORAGE_KEY_SHARE_LOCK);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.name !== "string" || !parsed.name.trim()) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  }

  function clearShareLock() {
    try {
      window.localStorage.removeItem(STORAGE_KEY_SHARE_LOCK);
    } catch {
      // Ignore storage errors
    }
  }

  // Web Audio API Sound Effects (no external audio assets required)
  function ensureAudioContext() {
    if (!state.soundEnabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!state.audioCtx) {
      state.audioCtx = new AudioCtx();
    }
    if (state.audioCtx.state === "suspended") {
      state.audioCtx.resume().catch(() => {});
    }
    return state.audioCtx;
  }

  function playToneSequence(notes) {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    notes.forEach(({ freq, start, duration, type = "sine", gain = 0.08 }) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + start);
      g.gain.setValueAtTime(0.0001, now + start);
      g.gain.exponentialRampToValueAtTime(gain, now + start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + start + duration);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + duration + 0.02);
    });
  }

  function playSound(kind) {
    if (!state.soundEnabled) return;
    if (kind === "correct") {
      playToneSequence([
        { freq: 523.25, start: 0, duration: 0.12, type: "triangle", gain: 0.09 },
        { freq: 659.25, start: 0.09, duration: 0.18, type: "triangle", gain: 0.09 }
      ]);
    } else if (kind === "wrong") {
      playToneSequence([
        { freq: 311.13, start: 0, duration: 0.14, type: "sine", gain: 0.07 },
        { freq: 246.94, start: 0.11, duration: 0.2, type: "sine", gain: 0.07 }
      ]);
    } else if (kind === "timeout") {
      playToneSequence([
        { freq: 293.66, start: 0, duration: 0.22, type: "sine", gain: 0.07 }
      ]);
    } else if (kind === "finish") {
      playToneSequence([
        { freq: 523.25, start: 0, duration: 0.12, type: "triangle", gain: 0.08 },
        { freq: 659.25, start: 0.1, duration: 0.12, type: "triangle", gain: 0.08 },
        { freq: 783.99, start: 0.2, duration: 0.26, type: "triangle", gain: 0.09 }
      ]);
    }
  }

  function syncSoundUI() {
    soundToggleBtn.setAttribute("aria-pressed", String(state.soundEnabled));
    soundToggleBtn.setAttribute(
      "aria-label",
      state.soundEnabled ? "Matikan efek suara" : "Aktifkan efek suara"
    );
    soundToggleLabel.textContent = state.soundEnabled ? "Suara Aktif" : "Suara Mati";
    iconSoundOn.hidden = !state.soundEnabled;
    iconSoundOff.hidden = state.soundEnabled;
  }

  // SVG Icons (inline functional signals, matching stroke width)
  function createCheckSvg() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    poly.setAttribute("points", "20 6 9 17 4 12");
    svg.appendChild(poly);
    return svg;
  }

  function createCrossSvg() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const l1 = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l1.setAttribute("x1", "18");
    l1.setAttribute("y1", "6");
    l1.setAttribute("x2", "6");
    l1.setAttribute("y2", "18");
    const l2 = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l2.setAttribute("x1", "6");
    l2.setAttribute("y1", "6");
    l2.setAttribute("x2", "18");
    l2.setAttribute("y2", "18");
    svg.append(l1, l2);
    return svg;
  }

  function createClockSvg() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.4");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", "12");
    c.setAttribute("cy", "12");
    c.setAttribute("r", "10");
    const p = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    p.setAttribute("points", "12 6 12 12 16 14");
    svg.append(c, p);
    return svg;
  }

  // Screen Router
  function showScreen(name) {
    state.currentScreen = name;
    Object.entries(screens).forEach(([key, el]) => {
      const active = key === name;
      el.hidden = !active;
      el.classList.toggle("screen--active", active);
    });
    if (name !== "result") {
      document.title = DEFAULT_DOC_TITLE;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  // History Rendering
  function renderHistory() {
    const items = loadHistory();
    historyTbody.textContent = "";

    if (items.length === 0) {
      historyEmpty.hidden = false;
      historyTableWrap.hidden = true;
      btnClearHistory.hidden = true;
      return;
    }

    historyEmpty.hidden = true;
    historyTableWrap.hidden = false;
    btnClearHistory.hidden = false;

    items.forEach((entry) => {
      const tr = document.createElement("tr");

      const tdName = document.createElement("td");
      tdName.dataset.label = "Nama Siswa";
      tdName.textContent = entry.name;

      const tdClass = document.createElement("td");
      tdClass.dataset.label = "Kelas";
      tdClass.textContent = entry.studentClass || "-";

      const tdSubject = document.createElement("td");
      tdSubject.dataset.label = "Mapel";
      tdSubject.textContent = entry.subjectLabel || "Bahasa Indonesia";

      const tdScore = document.createElement("td");
      tdScore.dataset.label = "Nilai";
      tdScore.className = "tabular";
      tdScore.textContent = String(entry.score100);

      const tdCorrect = document.createElement("td");
      tdCorrect.dataset.label = "Benar";
      tdCorrect.className = "tabular";
      tdCorrect.textContent = `${entry.correctCount} / ${entry.totalQuestions}`;

      const tdPoints = document.createElement("td");
      tdPoints.dataset.label = "Poin";
      tdPoints.className = "tabular";
      tdPoints.textContent = `${entry.points.toLocaleString("id-ID")} poin`;

      const tdAction = document.createElement("td");
      tdAction.dataset.label = "Aksi";
      const shareBtn = document.createElement("button");
      shareBtn.type = "button";
      shareBtn.className = "btn-link btn-table-share";
      shareBtn.textContent = "Bagikan";
      shareBtn.addEventListener("click", () => {
        openHistoryResultCard(entry);
      });
      tdAction.appendChild(shareBtn);

      tr.append(tdName, tdClass, tdSubject, tdScore, tdCorrect, tdPoints, tdAction);
      historyTbody.appendChild(tr);
    });
  }

  // Shuffle helper (Fisher-Yates)
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // Preload quiz illustrations once quiz starts
  function preloadQuizImages(questions) {
    questions.forEach((q) => {
      if (q.stimulus && q.stimulus.image && q.stimulus.image.src) {
        const img = new Image();
        img.src = q.stimulus.image.src;
      }
    });
  }

  // Validation
  function validateStudentName() {
    const val = studentNameInput.value.trim();
    if (val.length === 0) {
      studentNameInput.setAttribute("aria-invalid", "true");
      nameFeedback.textContent = "Silakan isi nama lengkap terlebih dahulu sebelum memulai kuis.";
      nameFeedback.classList.add("is-error");
      return false;
    }
    if (val.length < 2) {
      studentNameInput.setAttribute("aria-invalid", "true");
      nameFeedback.textContent = "Nama minimal terdiri atas 2 huruf.";
      nameFeedback.classList.add("is-error");
      return false;
    }
    studentNameInput.removeAttribute("aria-invalid");
    nameFeedback.textContent = "";
    nameFeedback.classList.remove("is-error");
    return true;
  }

  function getCurrentSubject() {
    return QUIZ_BANK[state.subjectId] || QUIZ_BANK.bahasa_indonesia;
  }

  function syncSubjectUI() {
    const subj = getCurrentSubject();
    subjectRadios.forEach((radio) => {
      const card = radio.closest(".subject-card");
      const checked = radio.value === state.subjectId;
      radio.checked = checked;
      if (card) {
        card.classList.toggle("is-selected", checked);
      }
    });
    if (subj) {
      if (factSubject) factSubject.textContent = subj.label;
      if (factCount) factCount.textContent = `${subj.questions.length} butir`;
      if (factTime) {
        const secs = subj.timePerQuestionSec || 60;
        factTime.textContent = secs === 60 ? "1 menit / soal" : `${secs} detik / soal`;
      }
    }
  }

  // Start Quiz
  function startQuizSession(questionList, mode = "full") {
    const activeQuiz = getCurrentSubject();
    if (!activeQuiz || !Array.isArray(questionList) || questionList.length === 0) {
      nameFeedback.textContent = "Data soal gagal dimuat. Muat ulang halaman dan coba lagi.";
      nameFeedback.classList.add("is-error");
      return;
    }

    stopAllTimers();
    window.clearTimeout(state.blurCheckTimer);
    state.mode = mode;
    state.sessionQuestions = questionList.slice();
    state.questions = questionList;
    state.durationMs = (activeQuiz.timePerQuestionSec || 60) * 1000;
    state.currentIndex = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.totalPoints = 0;
    state.records = [];
    state.isPaused = false;
    state.violationActive = false;
    quizStage.classList.remove("is-paused");

    preloadQuizImages(state.questions);
    updateHud();
    showScreen("quiz");
    renderCurrentQuestion();
  }

  function updateHud() {
    const activeQuiz = getCurrentSubject();
    const total = state.questions.length;
    const currentNum = Math.min(state.currentIndex + 1, total);
    hudStudentName.textContent = state.studentClass
      ? `${state.studentName} (${state.studentClass})`
      : state.studentName;
    hudProgressText.textContent = `${activeQuiz.label} - Soal ${currentNum} dari ${total}`;
    hudCorrectCount.textContent = String(state.correctCount);
    hudPoints.textContent = state.totalPoints.toLocaleString("id-ID");

    if (state.streak >= 2) {
      hudStreakPill.hidden = false;
      hudStreakCount.textContent = `${state.streak}x`;
    } else {
      hudStreakPill.hidden = true;
    }

    const completedRatio = total > 0 ? state.currentIndex / total : 0;
    overallProgressFill.style.transform = `scaleX(${completedRatio})`;
  }

  // Stimulus Rendering (safe DOM construction)
  function createStimulusImage(imgInfo, captionText) {
    const figure = document.createElement("figure");
    figure.className = "stimulus-figure";

    const img = document.createElement("img");
    img.className = "stimulus-img";
    img.src = imgInfo.src;
    img.width = imgInfo.width;
    img.height = imgInfo.height;
    img.style.aspectRatio = `${imgInfo.width} / ${imgInfo.height}`;
    img.alt = imgInfo.alt;
    img.decoding = "async";

    const fallback = document.createElement("p");
    fallback.className = "img-fallback-note";
    fallback.hidden = true;
    fallback.textContent = "Gambar tidak dapat dimuat. Deskripsi gambar: " + imgInfo.alt;

    img.addEventListener("error", () => {
      img.hidden = true;
      fallback.hidden = false;
    });

    figure.append(img, fallback);
    if (captionText) {
      const caption = document.createElement("figcaption");
      caption.className = "stimulus-caption";
      caption.textContent = captionText;
      figure.appendChild(caption);
    }
    return figure;
  }

  function createStimulusTable(headers, rows) {
    const wrap = document.createElement("div");
    wrap.className = "stimulus-table-wrap";

    const table = document.createElement("table");
    table.className = "stimulus-table";

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    headers.forEach((h) => {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = h;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);

    const tbody = document.createElement("tbody");
    rows.forEach((cells) => {
      const tr = document.createElement("tr");
      cells.forEach((cell) => {
        const td = document.createElement("td");
        td.textContent = cell;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });

    table.append(thead, tbody);
    wrap.appendChild(table);
    return wrap;
  }

  function renderStimulus(stimulus) {
    stimulusContainer.textContent = "";
    if (!stimulus) {
      stimulusContainer.hidden = true;
      return;
    }
    stimulusContainer.hidden = false;

    if (stimulus.type === "quote") {
      const box = document.createElement("div");
      box.className = "stimulus-well";
      // Static verified HTML with only <strong> tags from local questions.js
      box.innerHTML = stimulus.html;
      stimulusContainer.appendChild(box);
    } else if (stimulus.type === "passage") {
      const box = document.createElement("div");
      box.className = "stimulus-well";
      const title = document.createElement("p");
      title.className = "stimulus-passage-title";
      title.textContent = stimulus.title;
      box.appendChild(title);
      if (Array.isArray(stimulus.paragraphs)) {
        stimulus.paragraphs.forEach((para) => {
          const p = document.createElement("p");
          if (typeof para === "string") {
            p.textContent = para;
          } else if (para && para.html) {
            p.innerHTML = para.html;
          }
          box.appendChild(p);
        });
      } else if (stimulus.text) {
        const body = document.createElement("p");
        body.textContent = stimulus.text;
        box.appendChild(body);
      }
      stimulusContainer.appendChild(box);
    } else if (stimulus.type === "direction_sign") {
      const box = document.createElement("div");
      box.className = "stimulus-well";
      const title = document.createElement("p");
      title.className = "stimulus-passage-title";
      title.textContent = stimulus.title;
      const row = document.createElement("div");
      row.className = "sign-row";
      const badge = document.createElement("span");
      badge.className = "sign-badge";
      badge.setAttribute("aria-hidden", "true");
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("width", "32");
      svg.setAttribute("height", "32");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2.5");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      const p1 = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
      p1.setAttribute("points", "15 14 20 9 15 4");
      const p2 = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p2.setAttribute("d", "M4 20v-7a4 4 0 0 1 4-4h12");
      svg.append(p1, p2);
      badge.appendChild(svg);
      const desc = document.createElement("p");
      desc.textContent = stimulus.description;
      row.append(badge, desc);
      box.append(title, row);
      stimulusContainer.appendChild(box);
    } else if (stimulus.type === "map_strip") {
      const box = document.createElement("div");
      box.className = "stimulus-well";
      const title = document.createElement("p");
      title.className = "stimulus-passage-title";
      title.textContent = stimulus.title;
      const strip = document.createElement("div");
      strip.className = "map-strip";
      stimulus.places.forEach((place, idx) => {
        if (idx > 0) {
          const link = document.createElement("span");
          link.className = "map-link";
          link.setAttribute("aria-hidden", "true");
          strip.appendChild(link);
        }
        const node = document.createElement("span");
        node.className = "map-node";
        node.textContent = place;
        strip.appendChild(node);
      });
      box.append(title, strip);
      stimulusContainer.appendChild(box);
    } else if (stimulus.type === "list") {
      const box = document.createElement("div");
      box.className = "stimulus-well";
      const ul = document.createElement("ul");
      ul.className = "stimulus-list";
      ul.style.listStyle = "none";
      ul.style.paddingLeft = "0";
      stimulus.items.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
      });
      box.appendChild(ul);
      stimulusContainer.appendChild(box);
    } else if (stimulus.type === "venn") {
      const grid = document.createElement("div");
      grid.className = "venn-grid";
      stimulus.columns.forEach((col) => {
        const card = document.createElement("div");
        card.className = col.highlight ? "venn-col venn-col--shared" : "venn-col";
        const heading = document.createElement("p");
        heading.className = "venn-col-title";
        heading.textContent = col.title;
        const ul = document.createElement("ul");
        col.items.forEach((it) => {
          const li = document.createElement("li");
          li.textContent = it;
          ul.appendChild(li);
        });
        card.append(heading, ul);
        grid.appendChild(card);
      });
      stimulusContainer.appendChild(grid);
    } else if (stimulus.type === "table") {
      stimulusContainer.appendChild(createStimulusTable(stimulus.headers, stimulus.rows));
    } else if (stimulus.type === "image") {
      stimulusContainer.appendChild(createStimulusImage(stimulus.image, stimulus.caption));
    } else if (stimulus.type === "image_table") {
      const split = document.createElement("div");
      split.className = "stimulus-split";
      split.appendChild(createStimulusImage(stimulus.image));
      split.appendChild(createStimulusTable(stimulus.headers, stimulus.rows));
      stimulusContainer.appendChild(split);
    } else if (stimulus.type === "image_acrostic") {
      const split = document.createElement("div");
      split.className = "stimulus-split";
      split.appendChild(createStimulusImage(stimulus.image));
      const box = document.createElement("div");
      box.className = "stimulus-well";
      const ul = document.createElement("ul");
      ul.className = "acrostic-list";
      stimulus.lines.forEach((line) => {
        const li = document.createElement("li");
        const strong = document.createElement("span");
        strong.className = "acrostic-initial";
        strong.textContent = line.letter;
        li.append(strong, document.createTextNode(line.rest));
        ul.appendChild(li);
      });
      box.appendChild(ul);
      split.appendChild(box);
      stimulusContainer.appendChild(split);
    }
  }

  // Render Question
  function renderCurrentQuestion() {
    stopAllTimers();
    const q = state.questions[state.currentIndex];
    state.questionAnswered = false;
    state.remainingMs = state.durationMs;
    state.lastDisplayedSec = Math.ceil(state.durationMs / 1000);
    state.warnAnnounced = false;
    state.autoAdvancePaused = false;

    updateHud();

    questionTopic.textContent = `Nomor Asli #${q.id} (${q.topic})`;
    renderStimulus(q.stimulus);
    questionHeading.textContent = q.prompt;

    // Reset feedback banner
    feedbackBanner.hidden = true;
    feedbackBanner.classList.remove("is-correct", "is-wrong");
    btnHoldNext.hidden = false;
    btnHoldNext.disabled = false;
    btnHoldNext.textContent = "Tahan";
    kbdHint.hidden = false;

    // Build 4 option buttons
    optionsGrid.textContent = "";
    ["A", "B", "C", "D"].forEach((key) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.option = key;

      const letterSpan = document.createElement("span");
      letterSpan.className = "option-letter";
      letterSpan.textContent = key;

      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.textContent = q.options[key];

      const statusSpan = document.createElement("span");
      statusSpan.className = "option-status-icon";
      statusSpan.hidden = true;

      btn.append(letterSpan, textSpan, statusSpan);
      btn.addEventListener("click", () => handleAnswerSelection(key));
      optionsGrid.appendChild(btn);
    });

    // Reset Timer UI
    timerBadge.classList.remove("is-warning", "is-expired");
    timerBadge.setAttribute("aria-live", "off");
    timerWarnNote.hidden = true;
    timerSecondsEl.textContent = `${state.lastDisplayedSec} detik`;
    timerBarFill.classList.remove("is-warning", "is-expired");
    timerBarFill.style.transform = "scaleX(1)";

    startQuestionTimer();
  }

  // Question 60-second (1-minute) Timer
  function startQuestionTimer() {
    state.lastFrameTs = performance.now();
    const step = (now) => {
      if (state.questionAnswered || state.isPaused) {
        return;
      }
      const delta = now - state.lastFrameTs;
      state.lastFrameTs = now;
      state.remainingMs = Math.max(0, state.remainingMs - delta);

      const ratio = state.remainingMs / state.durationMs;
      timerBarFill.style.transform = `scaleX(${ratio})`;

      const secLeft = Math.ceil(state.remainingMs / 1000);
      if (secLeft !== state.lastDisplayedSec) {
        state.lastDisplayedSec = secLeft;
        timerSecondsEl.textContent = `${secLeft} detik`;

        if (secLeft <= 10 && secLeft > 0) {
          timerBadge.classList.add("is-warning");
          timerBarFill.classList.add("is-warning");
          timerWarnNote.hidden = false;
          if (!state.warnAnnounced) {
            state.warnAnnounced = true;
            timerBadge.setAttribute("aria-live", "polite");
          }
        }
      }

      if (state.remainingMs <= 0) {
        handleTimeout();
        return;
      }

      state.rafId = window.requestAnimationFrame(step);
    };
    state.rafId = window.requestAnimationFrame(step);
  }

  function stopAllTimers() {
    if (state.rafId !== null) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    if (state.autoAdvanceRafId !== null) {
      window.cancelAnimationFrame(state.autoAdvanceRafId);
      state.autoAdvanceRafId = null;
    }
  }

  function lockOptionsAndMark(correctKey, selectedKey) {
    const buttons = Array.from(optionsGrid.querySelectorAll(".option-btn"));
    buttons.forEach((btn) => {
      const opt = btn.dataset.option;
      btn.disabled = true;
      const statusIcon = btn.querySelector(".option-status-icon");

      if (opt === correctKey) {
        btn.classList.add("is-correct");
        statusIcon.hidden = false;
        statusIcon.appendChild(createCheckSvg());
      } else if (opt === selectedKey) {
        btn.classList.add("is-wrong");
        statusIcon.hidden = false;
        statusIcon.appendChild(createCrossSvg());
      } else {
        btn.classList.add("is-dimmed");
      }
    });
  }

  function handleAnswerSelection(selectedKey) {
    if (state.questionAnswered || state.isPaused) return;
    state.questionAnswered = true;
    stopAllTimers();

    const q = state.questions[state.currentIndex];
    const isCorrect = selectedKey === q.answer;
    const elapsedMs = Math.min(state.durationMs, Math.max(0, state.durationMs - state.remainingMs));

    let pointsEarned = 0;
    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      const speedBonus = Math.round((state.remainingMs / state.durationMs) * 50);
      pointsEarned = 100 + speedBonus;
      state.totalPoints += pointsEarned;
      playSound("correct");
    } else {
      state.streak = 0;
      playSound("wrong");
    }

    state.records.push({
      question: q,
      selected: selectedKey,
      isCorrect,
      timedOut: false,
      timeSpentMs: elapsedMs,
      pointsEarned
    });

    lockOptionsAndMark(q.answer, selectedKey);
    showQuestionFeedback({ isCorrect, timedOut: false, pointsEarned, correctKey: q.answer });
  }

  function handleTimeout() {
    if (state.questionAnswered || state.isPaused) return;
    state.questionAnswered = true;
    stopAllTimers();

    const q = state.questions[state.currentIndex];
    state.streak = 0;
    playSound("timeout");

    timerBadge.classList.remove("is-warning");
    timerBadge.classList.add("is-expired");
    timerBarFill.classList.remove("is-warning");
    timerBarFill.classList.add("is-expired");
    timerBarFill.style.transform = "scaleX(0)";
    timerSecondsEl.textContent = "0 detik";
    timerWarnNote.hidden = true;

    state.records.push({
      question: q,
      selected: null,
      isCorrect: false,
      timedOut: true,
      timeSpentMs: state.durationMs,
      pointsEarned: 0
    });

    lockOptionsAndMark(q.answer, null);
    showQuestionFeedback({ isCorrect: false, timedOut: true, pointsEarned: 0, correctKey: q.answer });
  }

  function showQuestionFeedback({ isCorrect, timedOut, pointsEarned, correctKey }) {
    kbdHint.hidden = true;
    feedbackIcon.textContent = "";

    const total = state.questions.length;
    const isLast = state.currentIndex >= total - 1;
    btnNextQuestion.textContent = isLast ? "Lihat Hasil Akhir" : "Soal Berikutnya";

    // Update live HUD numbers immediately
    hudCorrectCount.textContent = String(state.correctCount);
    hudPoints.textContent = state.totalPoints.toLocaleString("id-ID");
    if (state.streak >= 2) {
      hudStreakPill.hidden = false;
      hudStreakCount.textContent = `${state.streak}x`;
    } else {
      hudStreakPill.hidden = true;
    }
    overallProgressFill.style.transform = `scaleX(${(state.currentIndex + 1) / total})`;

    if (isCorrect) {
      feedbackBanner.classList.add("is-correct");
      feedbackIcon.appendChild(createCheckSvg());
      feedbackTitle.textContent = `Benar! +${pointsEarned} poin`;
      feedbackDetail.textContent =
        state.streak >= 2
          ? `Jawaban beruntun ${state.streak} soal berturut-turut.`
          : "Pilihanmu tepat.";
    } else if (timedOut) {
      feedbackBanner.classList.add("is-wrong");
      feedbackIcon.appendChild(createClockSvg());
      feedbackTitle.textContent = "Waktu habis!";
      feedbackDetail.textContent = `Jawaban yang benar adalah ${correctKey}.`;
    } else {
      feedbackBanner.classList.add("is-wrong");
      feedbackIcon.appendChild(createCrossSvg());
      feedbackTitle.textContent = "Kurang tepat.";
      feedbackDetail.textContent = `Jawaban yang benar adalah ${correctKey}.`;
    }

    feedbackBanner.hidden = false;
    startAutoAdvanceCountdown();
  }

  function startAutoAdvanceCountdown() {
    state.autoAdvanceRemainingMs = AUTO_ADVANCE_MS;
    state.autoAdvancePaused = false;
    state.lastAutoSec = Math.ceil(AUTO_ADVANCE_MS / 1000);
    autoNextText.textContent = `Lanjut otomatis dalam ${state.lastAutoSec} detik`;

    let lastTs = performance.now();
    const tick = (now) => {
      if (state.autoAdvancePaused || state.isPaused || state.currentScreen !== "quiz") {
        return;
      }
      const delta = now - lastTs;
      lastTs = now;
      state.autoAdvanceRemainingMs = Math.max(0, state.autoAdvanceRemainingMs - delta);

      const sec = Math.ceil(state.autoAdvanceRemainingMs / 1000);
      if (sec !== state.lastAutoSec && sec > 0) {
        state.lastAutoSec = sec;
        autoNextText.textContent = `Lanjut otomatis dalam ${sec} detik`;
      }

      if (state.autoAdvanceRemainingMs <= 0) {
        advanceToNextQuestion();
        return;
      }
      state.autoAdvanceRafId = window.requestAnimationFrame(tick);
    };
    state.autoAdvanceRafId = window.requestAnimationFrame(tick);
  }

  function advanceToNextQuestion() {
    stopAllTimers();
    if (state.currentIndex + 1 < state.questions.length) {
      state.currentIndex += 1;
      renderCurrentQuestion();
    } else {
      finishQuiz();
    }
  }

  // Finish, Share & Results
  function getTierMessage(score100, subjectLabel) {
    if (score100 >= 90) {
      return `Luar biasa! Pemahaman materi ${subjectLabel} kamu sangat baik.`;
    }
    if (score100 >= 75) {
      return `Bagus sekali! Kamu sudah menguasai sebagian besar materi ${subjectLabel}.`;
    }
    if (score100 >= 60) {
      return "Cukup baik! Tinjau lagi soal yang belum tepat di bagian pembahasan.";
    }
    return "Tetap semangat berlatih! Pelajari pembahasan di bawah lalu ulangi kembali.";
  }

  function getTierLabel(score100) {
    if (score100 >= 90) return "Sangat Baik";
    if (score100 >= 75) return "Bagus Sekali";
    if (score100 >= 60) return "Cukup Baik";
    return "Terus Berlatih";
  }

  function clampInt(val, min, max, fallback) {
    const parsed = Number.parseInt(String(val), 10);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.min(max, Math.max(min, parsed));
  }

  function slugifyFilename(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 32) || "siswa";
  }

  function formatShareDate(isoDate) {
    if (!isoDate) return "";
    const parsed = new Date(isoDate.length === 10 ? `${isoDate}T00:00:00` : isoDate);
    if (Number.isNaN(parsed.getTime())) return "";
    try {
      return new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(parsed);
    } catch {
      return isoDate.slice(0, 10);
    }
  }

  function buildShareUrl(resultData) {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    url.searchParams.set("share", "1");
    url.searchParams.set("n", resultData.name);
    if (resultData.studentClass) {
      url.searchParams.set("k", resultData.studentClass);
    }
    if (resultData.subjectId) {
      url.searchParams.set("m", resultData.subjectId);
    }
    url.searchParams.set("s", String(resultData.score100));
    url.searchParams.set("c", String(resultData.correctCount));
    url.searchParams.set("t", String(resultData.totalQuestions));
    url.searchParams.set("w", String(resultData.wrongCount));
    url.searchParams.set("o", String(resultData.timeoutCount));
    url.searchParams.set("p", String(resultData.points));
    url.searchParams.set("b", String(resultData.bestStreak));
    if (resultData.finishedAt) {
      url.searchParams.set("d", String(resultData.finishedAt).slice(0, 10));
    }
    return url.toString();
  }

  function parseShareParams() {
    let searchStr = window.location.search;
    if (!searchStr && window.location.hash) {
      const h = window.location.hash;
      if (h.startsWith("#?")) searchStr = h.slice(1);
      else if (h.startsWith("#share=")) searchStr = `?${h.slice(1)}`;
    }
    if (!searchStr) return null;

    const params = new URLSearchParams(searchStr);
    if (params.get("share") !== "1") return null;

    const rawName = (params.get("n") || "").trim().slice(0, 60);
    if (!rawName) return null;

    const rawClass = (params.get("k") || "").trim().slice(0, 30);
    const rawSubjId = (params.get("m") || "").trim();
    const matchedSubject = QUIZ_BANK[rawSubjId] || null;
    const subjectId = matchedSubject ? matchedSubject.id : "bahasa_indonesia";
    const subjectLabel = matchedSubject
      ? matchedSubject.label
      : (rawSubjId ? rawSubjId.replace(/[_-]+/g, " ").slice(0, 40) : "Kuis Kelas V SD");

    const defaultTotal = matchedSubject ? matchedSubject.questions.length : 40;
    const totalQuestions = clampInt(params.get("t"), 1, 200, defaultTotal);
    const score100 = clampInt(params.get("s"), 0, 100, 0);
    const defaultCorrect = Math.round((score100 / 100) * totalQuestions);
    const correctCount = clampInt(params.get("c"), 0, totalQuestions, defaultCorrect);
    const remainingWrong = Math.max(0, totalQuestions - correctCount);
    const wrongCount = clampInt(params.get("w"), 0, remainingWrong, remainingWrong);
    const maxTimeout = Math.max(0, remainingWrong - wrongCount);
    const timeoutCount = clampInt(params.get("o"), 0, maxTimeout, 0);
    const points = clampInt(params.get("p"), 0, 1000000, 0);
    const bestStreak = clampInt(params.get("b"), 0, totalQuestions, 0);
    const rawDate = (params.get("d") || "").trim();
    const finishedAt = /^\d{4}-\d{2}-\d{2}/.test(rawDate) ? rawDate.slice(0, 10) : "";

    return {
      name: rawName,
      studentClass: rawClass,
      subjectId,
      subjectLabel,
      score100,
      correctCount,
      totalQuestions,
      wrongCount,
      timeoutCount,
      points,
      bestStreak,
      finishedAt,
      mode: "full",
      viewKind: "shared"
    };
  }

  function clearShareUrlFromBrowser() {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("share")) {
        url.search = "";
        url.hash = "";
        window.history.replaceState(null, "", url.toString());
      }
    } catch {
      // Ignore history errors in restricted environments
    }
  }

  function setShareFeedback(message, isError = false) {
    if (!shareFeedback) return;
    shareFeedback.textContent = message;
    shareFeedback.classList.toggle("is-error", isError);
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below
      }
    }
    try {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.left = "-9999px";
      document.body.appendChild(temp);
      temp.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(temp);
      return copied;
    } catch {
      return false;
    }
  }

  function buildShareSummaryText(resultData) {
    const identity = resultData.studentClass
      ? `${resultData.name} (${resultData.studentClass})`
      : resultData.name;
    return [
      "Hasil Kuis Kelas V SD",
      `Nama: ${identity}`,
      `Mata Pelajaran: ${resultData.subjectLabel}`,
      `Nilai Akhir: ${resultData.score100} / 100 (${resultData.correctCount}/${resultData.totalQuestions} benar, ${resultData.points.toLocaleString("id-ID")} poin)`
    ].join("\n");
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawWrappedText(ctx, text, x, startY, maxWidth, lineHeight, maxLines) {
    const words = String(text || "").split(/\s+/).filter(Boolean);
    if (words.length === 0) return startY;

    const lines = [];
    let current = "";
    for (let i = 0; i < words.length; i += 1) {
      const candidate = current ? `${current} ${words[i]}` : words[i];
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = words[i];
        if (lines.length === maxLines - 1) {
          const rest = words.slice(i + 1).join(" ");
          let tail = rest ? `${current} ${rest}` : current;
          while (tail.length > 3 && ctx.measureText(`${tail}...`).width > maxWidth) {
            tail = tail.slice(0, -1);
          }
          lines.push(rest ? `${tail}...` : tail);
          current = "";
          break;
        }
      }
    }
    if (current) lines.push(current);

    let y = startY;
    lines.slice(0, maxLines).forEach((line) => {
      ctx.fillText(line, x, y);
      y += lineHeight;
    });
    return y;
  }

  function resolveCanvasTheme() {
    const csRoot = window.getComputedStyle(document.documentElement);
    const readVar = (name, fallback) => csRoot.getPropertyValue(name).trim() || fallback;
    return {
      paper: readVar("--color-paper", "#fcfdfe"),
      paper2: readVar("--color-paper-2", "#f1f5f9"),
      card: readVar("--color-card", "#ffffff"),
      ink: readVar("--color-ink", "#1f2937"),
      ink2: readVar("--color-ink-2", "#334155"),
      muted: readVar("--color-muted", "#64748b"),
      rule: readVar("--color-rule", "#cbd5e1"),
      accent: readVar("--color-accent", "#1d4ed8"),
      accentSoft: readVar("--color-accent-soft", "#dbeafe"),
      accentSoftInk: readVar("--color-accent-soft-ink", "#1e3a8a")
    };
  }

  async function renderScoreCardCanvas(resultData) {
    if (document.fonts && document.fonts.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 400))
      ]);
    }

    const theme = resolveCanvasTheme();
    const width = 1200;
    const height = 675;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Canvas context tidak tersedia.");
    }

    const displayFont = '"Lexend", ui-sans-serif, system-ui, sans-serif';
    const bodyFont = '"Figtree", ui-sans-serif, system-ui, sans-serif';

    // Outer background + card frame
    ctx.fillStyle = theme.paper2;
    ctx.fillRect(0, 0, width, height);

    drawRoundedRect(ctx, 32, 32, width - 64, height - 64, 24);
    ctx.fillStyle = theme.card;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = theme.rule;
    ctx.stroke();

    // Top accent strip inside card
    ctx.save();
    drawRoundedRect(ctx, 32, 32, width - 64, height - 64, 24);
    ctx.clip();
    ctx.fillStyle = theme.accent;
    ctx.fillRect(32, 32, width - 64, 10);
    ctx.restore();

    // Header pill + date
    drawRoundedRect(ctx, 76, 74, 236, 40, 20);
    ctx.fillStyle = theme.accentSoft;
    ctx.fill();
    ctx.fillStyle = theme.accentSoftInk;
    ctx.font = `700 18px ${displayFont}`;
    ctx.textBaseline = "middle";
    ctx.fillText("Kartu Nilai Kelas V SD", 98, 95);

    const formattedDate = formatShareDate(resultData.finishedAt) || formatShareDate(new Date().toISOString());
    if (formattedDate) {
      ctx.fillStyle = theme.muted;
      ctx.font = `600 18px ${bodyFont}`;
      ctx.textAlign = "right";
      ctx.fillText(formattedDate, width - 76, 95);
      ctx.textAlign = "left";
    }

    // Left student & subject identity
    ctx.fillStyle = theme.muted;
    ctx.font = `600 18px ${bodyFont}`;
    ctx.fillText("Nama Siswa", 76, 152);

    ctx.fillStyle = theme.ink;
    const nameSize = resultData.name.length > 26 ? 38 : 46;
    ctx.font = `700 ${nameSize}px ${displayFont}`;
    const afterNameY = drawWrappedText(ctx, resultData.name, 76, 204, 670, nameSize + 10, 2);

    const subIdentity = resultData.studentClass
      ? `Kelas ${resultData.studentClass} - ${resultData.subjectLabel}`
      : `Mata Pelajaran: ${resultData.subjectLabel}`;
    ctx.fillStyle = theme.accentSoftInk;
    ctx.font = `600 24px ${displayFont}`;
    const afterSubY = drawWrappedText(ctx, subIdentity, 76, afterNameY + 12, 670, 32, 2);

    ctx.fillStyle = theme.muted;
    ctx.font = `400 20px ${bodyFont}`;
    drawWrappedText(
      ctx,
      getTierMessage(resultData.score100, resultData.subjectLabel),
      76,
      afterSubY + 18,
      670,
      28,
      2
    );

    // Right Score Box
    const boxX = 804;
    const boxY = 136;
    const boxW = 320;
    const boxH = 248;
    drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 20);
    ctx.fillStyle = theme.accentSoft;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = theme.accent;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = theme.accentSoftInk;
    ctx.font = `600 20px ${bodyFont}`;
    ctx.fillText("Nilai Akhir", boxX + boxW / 2, boxY + 38);

    ctx.fillStyle = theme.accent;
    ctx.font = `700 104px ${displayFont}`;
    ctx.fillText(String(resultData.score100), boxX + boxW / 2, boxY + 122);

    ctx.fillStyle = theme.muted;
    ctx.font = `600 22px ${displayFont}`;
    ctx.fillText("dari 100", boxX + boxW / 2, boxY + 182);

    const tierBadge = getTierLabel(resultData.score100);
    drawRoundedRect(ctx, boxX + 60, boxY + 204, 200, 32, 16);
    ctx.fillStyle = theme.card;
    ctx.fill();
    ctx.fillStyle = theme.accentSoftInk;
    ctx.font = `700 16px ${displayFont}`;
    ctx.fillText(tierBadge, boxX + boxW / 2, boxY + 221);

    // Bottom 4 metrics strip
    const metricsX = 76;
    const metricsY = 428;
    const metricsW = width - 152;
    const metricsH = 126;
    drawRoundedRect(ctx, metricsX, metricsY, metricsW, metricsH, 16);
    ctx.fillStyle = theme.paper2;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = theme.rule;
    ctx.stroke();

    const metricItems = [
      { label: "Jawaban Benar", value: `${resultData.correctCount} / ${resultData.totalQuestions}` },
      { label: "Salah / Habis", value: `${resultData.wrongCount} salah, ${resultData.timeoutCount} habis` },
      { label: "Poin Kecepatan", value: `${resultData.points.toLocaleString("id-ID")} poin` },
      { label: "Beruntun Terbaik", value: `${resultData.bestStreak} soal` }
    ];

    const colW = metricsW / metricItems.length;
    ctx.textAlign = "left";
    metricItems.forEach((item, idx) => {
      const cx = metricsX + idx * colW;
      if (idx > 0) {
        ctx.beginPath();
        ctx.moveTo(cx, metricsY + 18);
        ctx.lineTo(cx, metricsY + metricsH - 18);
        ctx.strokeStyle = theme.rule;
        ctx.stroke();
      }
      ctx.fillStyle = theme.muted;
      ctx.font = `600 17px ${bodyFont}`;
      ctx.fillText(item.label, cx + 22, metricsY + 42);

      ctx.fillStyle = theme.ink;
      ctx.font = `700 24px ${displayFont}`;
      ctx.fillText(item.value, cx + 22, metricsY + 84);
    });

    // Footer bar inside card
    ctx.fillStyle = theme.muted;
    ctx.font = `400 17px ${bodyFont}`;
    ctx.fillText("Latihan Kuis Pilihan Ganda Kelas V SD (1 menit per soal)", 76, height - 64);

    ctx.textAlign = "right";
    ctx.fillText("Kartu Nilai Resmi Hasil Latihan", width - 76, height - 64);
    ctx.textAlign = "left";

    return canvas;
  }

  async function exportScoreCardPng(resultData) {
    if (!resultData) return;
    btnSharePng.disabled = true;
    try {
      const canvas = await renderScoreCardCanvas(resultData);
      const fileName = `nilai-${slugifyFilename(resultData.name)}-${slugifyFilename(resultData.subjectLabel)}.png`;
      const blob = await new Promise((resolve) => {
        if (typeof canvas.toBlob === "function") {
          canvas.toBlob((b) => resolve(b), "image/png");
        } else {
          resolve(null);
        }
      });

      const downloadUrl = blob ? URL.createObjectURL(blob) : canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (blob) {
        window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 4000);
      }
      if (state.shareLocked) {
        unlockShareGate(`Kartu nilai PNG (${fileName}) berhasil diunduh. Tombol ulangi dan keluar kini terbuka.`);
      } else {
        setShareFeedback(`Kartu nilai PNG (${fileName}) berhasil diunduh.`);
      }
    } catch {
      setShareFeedback("Gagal membuat gambar PNG di peramban ini. Silakan coba salin link nilai.", true);
    } finally {
      btnSharePng.disabled = false;
    }
  }

  function syncShareLockUI() {
    const locked = state.shareLocked;
    [btnRetryAll, btnRetryWrong, btnChangePlayer, brandLink].forEach((el) => {
      if (!el) return;
      if (locked) {
        el.setAttribute("aria-disabled", "true");
      } else {
        el.removeAttribute("aria-disabled");
      }
    });

    if (!shareLockBanner) return;

    const resultKind = state.currentResult ? state.currentResult.viewKind : "";
    const requiresLockContext = resultKind === "quiz" || resultKind === "locked-restore";

    if (locked) {
      shareLockBanner.hidden = false;
      shareLockBanner.classList.remove("is-unlocked");
      shareLockBanner.textContent = "Wajib bagikan hasil terlebih dahulu! Unduh Kartu (PNG) atau bagikan link nilaimu sebelum keluar, menutup, atau mengulang kuis.";
    } else if (requiresLockContext) {
      shareLockBanner.hidden = false;
      shareLockBanner.classList.add("is-unlocked");
      shareLockBanner.textContent = "Hasil sudah dibagikan. Sekarang kamu bisa mengulang kuis atau kembali memilih mata pelajaran.";
    } else {
      shareLockBanner.hidden = true;
      shareLockBanner.classList.remove("is-unlocked");
      shareLockBanner.textContent = "";
    }
  }

  function unlockShareGate(message) {
    const wasLocked = state.shareLocked;
    state.shareLocked = false;
    clearShareLock();
    syncShareLockUI();
    if (message) {
      setShareFeedback(message, false);
    } else if (wasLocked) {
      setShareFeedback("Hasil nilai sudah dibagikan.", false);
    }
  }

  function guardShareLockAction() {
    if (!state.shareLocked) return false;
    playSound("wrong");
    setShareFeedback("Belum bisa keluar atau mengulang! Unduh Kartu (PNG) atau bagikan link nilaimu dulu di kotak ini.", true);
    const shareBox = document.getElementById("share-box");
    if (shareBox && typeof shareBox.scrollIntoView === "function") {
      shareBox.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    btnSharePng.focus();
    return true;
  }

  function displayResultSummary(resultData) {
    state.currentResult = resultData;
    const isShared = resultData.viewKind === "shared";
    const isHistory = resultData.viewKind === "history";
    const isLockedRestore = resultData.viewKind === "locked-restore";

    if ((isHistory || isLockedRestore) && QUIZ_BANK[resultData.subjectId]) {
      state.subjectId = resultData.subjectId;
      state.studentName = resultData.name;
      state.studentClass = resultData.studentClass || "";
      syncSubjectUI();
    }

    if (resultHeading) {
      if (isShared) resultHeading.textContent = "Kartu Nilai Dibagikan";
      else if (isHistory) resultHeading.textContent = "Kartu Nilai Tersimpan";
      else resultHeading.textContent = "Hasil Kuis Selesai";
    }

    if (isShared) {
      resultModeNote.hidden = false;
      resultModeNote.textContent = "Dibagikan melalui tautan";
    } else if (resultData.mode === "retry-wrong") {
      resultModeNote.hidden = false;
      resultModeNote.textContent = "Mode Latihan Soal Belum Tepat";
    } else {
      resultModeNote.hidden = true;
    }

    const identityLine = resultData.studentClass
      ? `${resultData.name} (${resultData.studentClass})`
      : resultData.name;
    resultStudentInfo.textContent = `${identityLine} - ${resultData.subjectLabel}`;

    const baseTier = getTierMessage(resultData.score100, resultData.subjectLabel);
    const niceDate = formatShareDate(resultData.finishedAt);
    resultTierMessage.textContent = (isShared || isHistory) && niceDate
      ? `Dikerjakan pada ${niceDate}. ${baseTier}`
      : baseTier;

    resultScore100.textContent = String(resultData.score100);
    resultCorrectRatio.textContent = `${resultData.correctCount} / ${resultData.totalQuestions}`;
    resultWrongRatio.textContent = `${resultData.wrongCount} salah, ${resultData.timeoutCount} habis`;
    resultQuizizzPoints.textContent = `${resultData.points.toLocaleString("id-ID")} poin`;
    resultBestStreak.textContent = `${resultData.bestStreak} soal`;

    if (isShared) {
      btnPlayFromShare.hidden = false;
      btnRetryAll.hidden = true;
      btnRetryWrong.hidden = true;
      btnChangePlayer.hidden = true;
    } else if (isHistory || isLockedRestore) {
      btnPlayFromShare.hidden = true;
      btnRetryAll.hidden = false;
      btnRetryWrong.hidden = true;
      btnChangePlayer.hidden = false;
    } else {
      btnPlayFromShare.hidden = true;
      btnRetryAll.hidden = false;
      btnChangePlayer.hidden = false;
      const missedCount = state.records.filter((r) => !r.isCorrect).length;
      if (missedCount > 0) {
        btnRetryWrong.hidden = false;
        btnRetryWrong.textContent = `Latih Soal Salah (${missedCount})`;
      } else {
        btnRetryWrong.hidden = true;
      }
    }

    if (reviewPanel) {
      reviewPanel.hidden = isShared || isHistory || isLockedRestore;
    }

    const shareUrl = buildShareUrl(resultData);
    if (shareUrlInput) {
      shareUrlInput.value = shareUrl;
    }
    setShareFeedback("");
    syncShareLockUI();
    document.title = `Nilai ${resultData.name}: ${resultData.score100}/100 (${resultData.subjectLabel}) - Kuis Kelas V SD`;
  }

  function openHistoryResultCard(entry) {
    const matchedSubject = QUIZ_BANK[entry.subjectId] || null;
    const total = entry.totalQuestions || (matchedSubject ? matchedSubject.questions.length : 40);
    const correct = entry.correctCount || 0;
    const wrongDefault = Math.max(0, total - correct);
    displayResultSummary({
      name: entry.name || "Siswa",
      studentClass: entry.studentClass || "",
      subjectId: entry.subjectId || "bahasa_indonesia",
      subjectLabel: entry.subjectLabel || (matchedSubject ? matchedSubject.label : "Bahasa Indonesia"),
      score100: entry.score100 || 0,
      correctCount: correct,
      totalQuestions: total,
      wrongCount: Number.isFinite(entry.wrongCount) ? entry.wrongCount : wrongDefault,
      timeoutCount: Number.isFinite(entry.timeoutCount) ? entry.timeoutCount : 0,
      points: entry.points || 0,
      bestStreak: Number.isFinite(entry.bestStreak) ? entry.bestStreak : 0,
      finishedAt: entry.finishedAt || "",
      mode: "full",
      viewKind: "history"
    });
    showScreen("result");
  }

  function finishQuiz() {
    stopAllTimers();
    playSound("finish");

    const activeQuiz = getCurrentSubject();
    const total = state.questions.length;
    const score100 = total > 0 ? Math.round((state.correctCount / total) * 100) : 0;
    const wrongCount = state.records.filter((r) => !r.isCorrect && !r.timedOut).length;
    const timeoutCount = state.records.filter((r) => r.timedOut).length;
    const finishedAt = new Date().toISOString();

    const resultData = {
      name: state.studentName,
      studentClass: state.studentClass,
      subjectId: activeQuiz.id,
      subjectLabel: activeQuiz.label,
      score100,
      correctCount: state.correctCount,
      totalQuestions: total,
      wrongCount,
      timeoutCount,
      points: state.totalPoints,
      bestStreak: state.bestStreak,
      finishedAt,
      mode: state.mode,
      viewKind: "quiz"
    };

    state.shareLocked = true;
    saveShareLock(resultData);
    displayResultSummary(resultData);

    if (state.mode === "full") {
      const items = loadHistory();
      items.unshift({
        name: state.studentName,
        studentClass: state.studentClass,
        subjectId: activeQuiz.id,
        subjectLabel: activeQuiz.label,
        score100,
        correctCount: state.correctCount,
        totalQuestions: total,
        wrongCount,
        timeoutCount,
        points: state.totalPoints,
        bestStreak: state.bestStreak,
        finishedAt
      });
      saveHistory(items);
      renderHistory();
    }

    state.activeFilter = "all";
    syncFilterTabs();
    renderReviewList();
    showScreen("result");
  }

  function syncFilterTabs() {
    const total = state.records.length;
    const incorrectTotal = state.records.filter((r) => !r.isCorrect).length;
    const correctTotal = state.records.filter((r) => r.isCorrect).length;

    filterTabs.forEach((tab) => {
      const filter = tab.dataset.filter;
      const active = filter === state.activeFilter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));

      if (filter === "all") tab.textContent = `Semua (${total})`;
      if (filter === "incorrect") tab.textContent = `Belum Tepat (${incorrectTotal})`;
      if (filter === "correct") tab.textContent = `Benar (${correctTotal})`;
    });
  }

  function renderReviewList() {
    reviewList.textContent = "";

    const filtered = state.records.filter((rec) => {
      if (state.activeFilter === "incorrect") return !rec.isCorrect;
      if (state.activeFilter === "correct") return rec.isCorrect;
      return true;
    });

    if (filtered.length === 0) {
      reviewEmpty.hidden = false;
      if (state.activeFilter === "incorrect") {
        reviewEmptyText.textContent = "Tidak ada jawaban yang keliru atau kehabisan waktu. Semua soal terjawab benar.";
      } else if (state.activeFilter === "correct") {
        reviewEmptyText.textContent = "Belum ada soal yang terjawab benar pada sesi ini.";
      } else {
        reviewEmptyText.textContent = "Belum ada catatan jawaban yang ditampilkan.";
      }
      return;
    }

    reviewEmpty.hidden = true;

    filtered.forEach((rec) => {
      const li = document.createElement("li");
      li.className = "review-item";

      const topRow = document.createElement("div");
      topRow.className = "review-item-top";

      const numSpan = document.createElement("span");
      numSpan.className = "review-num";
      const secUsed = (rec.timeSpentMs / 1000).toFixed(1).replace(".", ",");
      numSpan.textContent = `Soal #${rec.question.id} (${rec.question.topic}) - ${secUsed} detik`;

      const chip = document.createElement("span");
      chip.className = rec.isCorrect
        ? "status-chip status-chip--correct"
        : "status-chip status-chip--wrong";

      if (rec.isCorrect) {
        chip.appendChild(createCheckSvg());
        chip.appendChild(document.createTextNode(`Benar (+${rec.pointsEarned} poin)`));
      } else if (rec.timedOut) {
        chip.appendChild(createClockSvg());
        chip.appendChild(document.createTextNode("Waktu Habis"));
      } else {
        chip.appendChild(createCrossSvg());
        chip.appendChild(document.createTextNode("Salah"));
      }

      topRow.append(numSpan, chip);

      const promptP = document.createElement("p");
      promptP.className = "review-question";
      promptP.textContent = rec.question.prompt;

      const answersDiv = document.createElement("div");
      answersDiv.className = "review-answers";

      const correctKey = rec.question.answer;
      const correctText = rec.question.options[correctKey];

      if (!rec.isCorrect) {
        const userP = document.createElement("p");
        userP.className = "review-answer-wrong";
        userP.textContent = rec.selected
          ? `Jawaban kamu: ${rec.selected}. ${rec.question.options[rec.selected]}`
          : "Jawaban kamu: Tidak sempat memilih (waktu habis)";
        answersDiv.appendChild(userP);
      }

      const rightP = document.createElement("p");
      rightP.className = "review-answer-correct";
      rightP.textContent = `Jawaban benar: ${correctKey}. ${correctText}`;
      answersDiv.appendChild(rightP);

      li.append(topRow, promptP, answersDiv);
      reviewList.appendChild(li);
    });
  }

  // Pause Modal Controls
  function openPauseModal(askQuitImmediately = false) {
    if (state.currentScreen !== "quiz") return;
    state.isPaused = true;
    stopAllTimers();
    quizStage.classList.add("is-paused");

    const secLeft = Math.ceil(state.remainingMs / 1000);
    pauseRemainingText.textContent = `${secLeft} detik`;

    quitConfirmBox.hidden = !askQuitImmediately;
    pauseMainActions.hidden = askQuitImmediately;

    if (!pauseDialog.open) {
      pauseDialog.showModal();
    }
    if (askQuitImmediately) {
      btnCancelQuit.focus();
    } else {
      btnResumeQuiz.focus();
    }
  }

  function closePauseModalAndResume() {
    if (pauseDialog.open) {
      pauseDialog.close();
    }
    state.isPaused = false;
    quizStage.classList.remove("is-paused");
    quitConfirmBox.hidden = true;
    pauseMainActions.hidden = false;

    if (!state.questionAnswered) {
      startQuestionTimer();
    } else if (!state.autoAdvancePaused) {
      startAutoAdvanceCountdown();
    }
  }

  function isExamGuardActive() {
    return state.currentScreen === "quiz" && !state.violationActive;
  }

  function triggerFocusViolation() {
    if (!isExamGuardActive()) return;
    window.clearTimeout(state.blurCheckTimer);
    state.violationActive = true;
    state.violationCount += 1;
    stopAllTimers();
    state.isPaused = true;
    quizStage.classList.add("is-paused");

    if (pauseDialog && pauseDialog.open) {
      pauseDialog.close();
    }

    playSound("wrong");
    if (violationDesc) {
      violationDesc.textContent = `Kamu terdeteksi membuka tab lain, jendela baru, atau aplikasi lain saat kuis berjalan. Sesuai aturan ujian, pengerjaan kuis harus diulang dari soal nomor 1 (pelanggaran ke-${state.violationCount}).`;
    }

    if (violationDialog && !violationDialog.open) {
      violationDialog.showModal();
    }
    if (btnRestartViolation) {
      btnRestartViolation.focus();
    }
  }

  function restartFromFocusViolation() {
    state.violationActive = false;
    if (violationDialog && violationDialog.open) {
      violationDialog.close();
    }
    const activeQuiz = getCurrentSubject();
    const list = state.sessionQuestions.length > 0
      ? state.sessionQuestions.slice()
      : activeQuiz.questions.slice();
    startQuizSession(list, state.mode);
  }

  // Event Listeners
  soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    safeSetStorage(STORAGE_KEY_SOUND, state.soundEnabled ? "1" : "0");
    syncSoundUI();
    if (state.soundEnabled) {
      playSound("correct");
    }
  });

  studentNameInput.addEventListener("blur", () => {
    if (studentNameInput.value.trim().length > 0 || studentNameInput.hasAttribute("aria-invalid")) {
      validateStudentName();
    }
  });

  studentNameInput.addEventListener("input", () => {
    if (studentNameInput.hasAttribute("aria-invalid")) {
      validateStudentName();
    }
  });

  subjectRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.checked) {
        state.subjectId = radio.value;
        syncSubjectUI();
      }
    });
  });

  startForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateStudentName()) {
      studentNameInput.focus();
      return;
    }
    const selectedRadio = subjectRadios.find((r) => r.checked);
    if (selectedRadio) {
      state.subjectId = selectedRadio.value;
    }
    const activeQuiz = getCurrentSubject();
    state.studentName = studentNameInput.value.trim();
    state.studentClass = studentClassInput.value.trim();

    clearShareUrlFromBrowser();
    const shouldShuffle = Boolean(shuffleCheckbox && shuffleCheckbox.checked);
    const list = shouldShuffle
      ? shuffleArray(activeQuiz.questions)
      : activeQuiz.questions.slice();
    startQuizSession(list, "full");
  });

  brandLink.addEventListener("click", (e) => {
    if (state.currentScreen === "quiz") {
      e.preventDefault();
      openPauseModal(true);
    } else if (state.currentScreen === "result") {
      e.preventDefault();
      if (guardShareLockAction()) return;
      clearShareUrlFromBrowser();
      showScreen("start");
    }
  });

  btnPauseQuiz.addEventListener("click", () => openPauseModal(false));
  btnResumeQuiz.addEventListener("click", closePauseModalAndResume);

  btnAskQuit.addEventListener("click", () => {
    pauseMainActions.hidden = true;
    quitConfirmBox.hidden = false;
    btnCancelQuit.focus();
  });

  btnCancelQuit.addEventListener("click", () => {
    quitConfirmBox.hidden = true;
    pauseMainActions.hidden = false;
    btnResumeQuiz.focus();
  });

  btnConfirmQuit.addEventListener("click", () => {
    stopAllTimers();
    state.isPaused = false;
    quizStage.classList.remove("is-paused");
    if (pauseDialog.open) {
      pauseDialog.close();
    }
    showScreen("start");
    studentNameInput.focus();
  });

  pauseDialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    closePauseModalAndResume();
  });

  btnHoldNext.addEventListener("click", () => {
    state.autoAdvancePaused = true;
    if (state.autoAdvanceRafId !== null) {
      window.cancelAnimationFrame(state.autoAdvanceRafId);
      state.autoAdvanceRafId = null;
    }
    btnHoldNext.hidden = true;
    autoNextText.textContent = "Otomatis ditahan. Klik tombol di samping saat siap.";
    btnNextQuestion.focus();
  });

  btnNextQuestion.addEventListener("click", advanceToNextQuestion);

  btnRetryAll.addEventListener("click", () => {
    if (guardShareLockAction()) return;
    const activeQuiz = getCurrentSubject();
    const shouldShuffle = Boolean(shuffleCheckbox && shuffleCheckbox.checked);
    const list = shouldShuffle
      ? shuffleArray(activeQuiz.questions)
      : activeQuiz.questions.slice();
    startQuizSession(list, "full");
  });

  btnRetryWrong.addEventListener("click", () => {
    if (guardShareLockAction()) return;
    const wrongQuestions = state.records
      .filter((r) => !r.isCorrect)
      .map((r) => r.question);
    if (wrongQuestions.length > 0) {
      startQuizSession(wrongQuestions, "retry-wrong");
    }
  });

  btnChangePlayer.addEventListener("click", () => {
    if (guardShareLockAction()) return;
    clearShareUrlFromBrowser();
    showScreen("start");
    studentNameInput.value = "";
    studentClassInput.value = "";
    studentNameInput.removeAttribute("aria-invalid");
    nameFeedback.textContent = "";
    nameFeedback.classList.remove("is-error");
    studentNameInput.focus();
  });

  btnPlayFromShare.addEventListener("click", () => {
    const sharedSubjectId = state.currentResult && QUIZ_BANK[state.currentResult.subjectId]
      ? state.currentResult.subjectId
      : state.subjectId;
    state.subjectId = sharedSubjectId;
    clearShareUrlFromBrowser();
    syncSubjectUI();
    showScreen("start");
    studentNameInput.focus();
  });

  btnSharePng.addEventListener("click", () => {
    exportScoreCardPng(state.currentResult);
  });

  btnShareLink.addEventListener("click", async () => {
    if (!state.currentResult || !shareUrlInput) return;
    const copied = await copyTextToClipboard(shareUrlInput.value);
    if (copied) {
      if (state.shareLocked) {
        unlockShareGate("Link nilai disalin! Tombol ulangi dan keluar kini terbuka.");
      } else {
        setShareFeedback("Link nilai disalin! Buka link ini untuk melihat kartu nama dan skor.");
      }
    } else {
      shareUrlInput.focus();
      shareUrlInput.select();
      setShareFeedback("Salin manual link nilai pada kotak di atas.", true);
    }
  });

  btnShareNative.addEventListener("click", async () => {
    if (!state.currentResult || !shareUrlInput) return;
    const shareUrl = shareUrlInput.value;
    const summaryText = buildShareSummaryText(state.currentResult);
    const title = `Nilai ${state.currentResult.name} (${state.currentResult.subjectLabel}): ${state.currentResult.score100}/100`;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title,
          text: summaryText,
          url: shareUrl
        });
        if (state.shareLocked) {
          unlockShareGate("Hasil berhasil dibagikan! Tombol ulangi dan keluar kini terbuka.");
        } else {
          setShareFeedback("Berhasil membuka menu bagikan perangkat.");
        }
        return;
      } catch (err) {
        if (err && err.name === "AbortError") {
          return;
        }
      }
    }

    const combined = `${summaryText}\nLihat kartu nilai: ${shareUrl}`;
    const copied = await copyTextToClipboard(combined);
    if (copied) {
      if (state.shareLocked) {
        unlockShareGate("Teks nama, skor, dan link berhasil disalin! Tombol ulangi dan keluar kini terbuka.");
      } else {
        setShareFeedback("Teks nama, skor, dan link berhasil disalin untuk dikirim.");
      }
    } else {
      shareUrlInput.focus();
      shareUrlInput.select();
      setShareFeedback("Salin manual link nilai pada kotak di atas.", true);
    }
  });

  if (shareUrlInput) {
    shareUrlInput.addEventListener("click", () => {
      shareUrlInput.select();
    });
    shareUrlInput.addEventListener("copy", () => {
      if (state.shareLocked) {
        unlockShareGate("Link nilai disalin! Tombol ulangi dan keluar kini terbuka.");
      } else {
        setShareFeedback("Link nilai disalin!");
      }
    });
  }

  if (violationDialog) {
    violationDialog.addEventListener("cancel", (e) => {
      e.preventDefault();
    });
  }

  if (btnRestartViolation) {
    btnRestartViolation.addEventListener("click", restartFromFocusViolation);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && isExamGuardActive()) {
      triggerFocusViolation();
    }
  });

  window.addEventListener("blur", () => {
    if (!isExamGuardActive()) return;
    window.clearTimeout(state.blurCheckTimer);
    state.blurCheckTimer = window.setTimeout(() => {
      if (isExamGuardActive() && (document.hidden || !document.hasFocus())) {
        triggerFocusViolation();
      }
    }, 120);
  });

  window.addEventListener("beforeunload", (e) => {
    if (state.currentScreen === "quiz" || (state.currentScreen === "result" && state.shareLocked)) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  document.addEventListener("contextmenu", (e) => {
    if (state.currentScreen === "quiz") {
      e.preventDefault();
    }
  });

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.activeFilter = tab.dataset.filter;
      syncFilterTabs();
      renderReviewList();
    });
  });

  btnClearHistory.addEventListener("click", () => {
    const existing = loadHistory();
    if (existing.length === 0) return;
    state.undoHistoryBackup = existing;
    saveHistory([]);
    renderHistory();
    historyUndoBar.hidden = false;

    if (state.undoTimeoutId) {
      window.clearTimeout(state.undoTimeoutId);
    }
    state.undoTimeoutId = window.setTimeout(() => {
      state.undoHistoryBackup = null;
      historyUndoBar.hidden = true;
    }, 8000);
  });

  btnUndoClear.addEventListener("click", () => {
    if (state.undoHistoryBackup) {
      saveHistory(state.undoHistoryBackup);
      state.undoHistoryBackup = null;
      if (state.undoTimeoutId) {
        window.clearTimeout(state.undoTimeoutId);
      }
      historyUndoBar.hidden = true;
      renderHistory();
    }
  });

  // Keyboard Shortcuts during Active Quiz
  document.addEventListener("keydown", (e) => {
    if (state.currentScreen !== "quiz" || state.isPaused || state.violationActive || pauseDialog.open || (violationDialog && violationDialog.open)) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;

    const key = e.key.toUpperCase();
    const map = { A: "A", B: "B", C: "C", D: "D", "1": "A", "2": "B", "3": "C", "4": "D" };

    if (!state.questionAnswered && map[key]) {
      e.preventDefault();
      handleAnswerSelection(map[key]);
      return;
    }

    if (state.questionAnswered && e.key === "Enter") {
      if (document.activeElement !== btnHoldNext && document.activeElement !== btnPauseQuiz) {
        e.preventDefault();
        advanceToNextQuestion();
      }
    }
  });

  // Initialization
  function init() {
    const savedSound = safeGetStorage(STORAGE_KEY_SOUND);
    if (savedSound === "0") {
      state.soundEnabled = false;
    }
    if (btnShareNativeLabel) {
      btnShareNativeLabel.textContent = typeof navigator.share === "function"
        ? "Bagikan (WA / Sistem)"
        : "Salin Ringkasan + Link";
    }
    syncSoundUI();
    syncSubjectUI();
    renderHistory();

    const sharedResult = parseShareParams();
    if (sharedResult) {
      state.shareLocked = false;
      displayResultSummary(sharedResult);
      showScreen("result");
      return;
    }

    const lockedPendingResult = loadShareLock();
    if (lockedPendingResult) {
      state.shareLocked = true;
      displayResultSummary({
        ...lockedPendingResult,
        viewKind: "locked-restore"
      });
      showScreen("result");
    }
  }

  init();
})();
