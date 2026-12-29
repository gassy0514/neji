import {
  ACTIVE_BOX_COUNT,
  BOX_CAPACITY,
  SCREW_HIT_RADIUS,
  SCREW_VISUAL_RADIUS,
  getPlateCenterOfMass,
  isScrewCovered,
  plateToSvgPath,
} from "./geometry.js";
import {
  calcStars,
  createInitialState,
  getHint,
  restart,
  tapScrew,
  undo,
} from "./logic.js";
import { STAGES } from "./stages.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const STORAGE_KEY = "neji_kobo_save_v1";
const MAX_STAGE_ID = STAGES.length;
const RAD_TO_DEG = 180 / Math.PI;

const COLOR_PALETTE = [
  { id: 0, key: "red", label: "朱赤", fill: "#D62B2B", fg: "#FFFFFF", rim: "#731212" },
  { id: 1, key: "blue", label: "藍青", fill: "#0066CC", fg: "#FFFFFF", rim: "#003875" },
  { id: 2, key: "amber", label: "山吹", fill: "#F5B400", fg: "#162033", rim: "#6E4A00" },
  { id: 3, key: "teal", label: "青磁", fill: "#007A5E", fg: "#FFFFFF", rim: "#004636" },
  { id: 4, key: "violet", label: "菫", fill: "#7B3FA3", fg: "#FFFFFF", rim: "#451F61" },
  { id: 5, key: "pink", label: "紅梅", fill: "#C42B75", fg: "#FFFFFF", rim: "#6E1340" },
  { id: 6, key: "slate", label: "鉄灰", fill: "#34495E", fg: "#FFFFFF", rim: "#162033" },
];

const MATERIAL_PATTERN = {
  lightWood: "url(#pattern-lightWood)",
  midWood: "url(#pattern-midWood)",
  darkWood: "url(#pattern-darkWood)",
  metal: "url(#pattern-metal)",
  slate: "url(#pattern-slate)",
};

const DARK_MATERIALS = new Set(["darkWood", "slate"]);

const PHYSICS_BADGE_META = {
  SWING: { className: "state-badge badge-swing", label: "ぶら下がり" },
  DROP: { className: "state-badge badge-drop", label: "落下" },
  REST: { className: "state-badge badge-rest", label: "乗っかり" },
  FALL: { className: "state-badge badge-fall", label: "盤面外消失" },
};

function createSvgElement(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, String(value));
  }
  return el;
}

function createDefaultSave() {
  return {
    version: 1,
    unlockedMax: 1,
    records: {},
    muted: false,
    showSymbols: false,
  };
}

function sanitizeSave(raw) {
  const base = createDefaultSave();
  if (!raw || typeof raw !== "object" || raw.version !== 1) {
    return base;
  }
  if (Number.isInteger(raw.unlockedMax) && raw.unlockedMax >= 1 && raw.unlockedMax <= MAX_STAGE_ID) {
    base.unlockedMax = raw.unlockedMax;
  }
  if (typeof raw.muted === "boolean") {
    base.muted = raw.muted;
  }
  if (typeof raw.showSymbols === "boolean") {
    base.showSymbols = raw.showSymbols;
  }
  if (raw.records && typeof raw.records === "object" && !Array.isArray(raw.records)) {
    for (const [key, value] of Object.entries(raw.records)) {
      const id = Number(key);
      if (!Number.isInteger(id) || id < 1 || id > MAX_STAGE_ID) {
        continue;
      }
      if (!value || typeof value !== "object") {
        continue;
      }
      const bestMoves = value.bestMoves;
      const bestStars = value.bestStars;
      if (
        Number.isInteger(bestMoves) &&
        bestMoves > 0 &&
        Number.isInteger(bestStars) &&
        bestStars >= 1 &&
        bestStars <= 3
      ) {
        base.records[String(id)] = { bestMoves, bestStars };
      }
    }
  }
  return base;
}

let memorySave = createDefaultSave();

function loadSaveData() {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return { ...memorySave, records: { ...memorySave.records } };
    }
    const text = window.localStorage.getItem(STORAGE_KEY);
    if (!text) {
      return createDefaultSave();
    }
    const parsed = JSON.parse(text);
    const clean = sanitizeSave(parsed);
    memorySave = clean;
    return clean;
  } catch {
    return { ...memorySave, records: { ...memorySave.records } };
  }
}

function persistSaveData(data) {
  memorySave = data;
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // 利用不可環境ではメモリ保持のみで継続する
  }
}

let audioCtx = null;

function ensureAudioContext() {
  if (saveData.muted) {
    return null;
  }
  try {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) {
      return null;
    }
    if (!audioCtx) {
      audioCtx = new AudioCtor();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(ctx, { type, startFreq, endFreq, duration, volume, delay = 0, lowpass = 0 }) {
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(Math.max(20, startFreq), now);
  if (endFreq !== startFreq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
  }

  gain.gain.setValueAtTime(Math.max(0.001, volume), now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  if (lowpass > 0) {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(lowpass, now);
    osc.connect(filter);
    filter.connect(gain);
  } else {
    osc.connect(gain);
  }

  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playSound(kind, comboCount = 1) {
  if (saveData.muted) {
    return;
  }
  const ctx = ensureAudioContext();
  if (!ctx) {
    return;
  }
  try {
    if (kind === "screw") {
      playTone(ctx, { type: "triangle", startFreq: 260, endFreq: 620, duration: 0.11, volume: 0.12 });
      playTone(ctx, { type: "sine", startFreq: 1200, endFreq: 900, duration: 0.03, volume: 0.04 });
    } else if (kind === "box") {
      const shift = Math.min(7, Math.max(0, comboCount - 1));
      const mul = Math.pow(2, shift / 12);
      playTone(ctx, { type: "sine", startFreq: 523 * mul, endFreq: 784 * mul, duration: 0.1, volume: 0.15 });
    } else if (kind === "boxComplete") {
      const notes = [523, 659, 784];
      notes.forEach((freq, idx) => {
        playTone(ctx, {
          type: idx % 2 === 0 ? "sine" : "triangle",
          startFreq: freq,
          endFreq: freq,
          duration: 0.12,
          volume: 0.13,
          delay: idx * 0.07,
        });
      });
    } else if (kind === "plateSwing") {
      playTone(ctx, { type: "triangle", startFreq: 180, endFreq: 240, duration: 0.07, volume: 0.1 });
      playTone(ctx, { type: "triangle", startFreq: 240, endFreq: 160, duration: 0.07, volume: 0.09, delay: 0.07 });
    } else if (kind === "plateRest") {
      playTone(ctx, { type: "sine", startFreq: 140, endFreq: 62, duration: 0.12, volume: 0.16 });
      playTone(ctx, { type: "square", startFreq: 110, endFreq: 58, duration: 0.09, volume: 0.06, lowpass: 300 });
    } else if (kind === "plateFall") {
      playTone(ctx, {
        type: "sawtooth",
        startFreq: 220,
        endFreq: 65,
        duration: 0.28,
        volume: 0.13,
        lowpass: 400,
      });
    } else if (kind === "blocked") {
      playTone(ctx, {
        type: "square",
        startFreq: 140,
        endFreq: 110,
        duration: 0.09,
        volume: 0.08,
        lowpass: 350,
      });
    } else if (kind === "clear") {
      const fanfare = [523, 659, 784, 1046];
      fanfare.forEach((freq, idx) => {
        playTone(ctx, {
          type: "triangle",
          startFreq: freq,
          endFreq: freq,
          duration: idx === fanfare.length - 1 ? 0.28 : 0.13,
          volume: 0.15,
          delay: idx * 0.09,
        });
      });
    }
  } catch {
    // 再生不可環境では無視する
  }
}

function vibrate(pattern) {
  if (saveData.muted) {
    return;
  }
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(pattern);
    } catch {
      // 非対応・拒否時は安全に無視
    }
  }
}

function isReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function waitMs(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function createSymbolSvgContent(colorIndex, fillColor, size) {
  const half = size / 2;
  const group = createSvgElement("g", { fill: fillColor, "pointer-events": "none" });
  const c = ((colorIndex % 7) + 7) % 7;

  if (c === 0) {
    group.appendChild(createSvgElement("circle", { cx: 0, cy: 0, r: half * 0.62 }));
  } else if (c === 1) {
    const r = half * 0.72;
    group.appendChild(
      createSvgElement("polygon", {
        points: `0,${-r} ${r * 0.92},${r * 0.72} ${-r * 0.92},${r * 0.72}`,
      }),
    );
  } else if (c === 2) {
    const r = half * 0.76;
    group.appendChild(
      createSvgElement("polygon", {
        points: `0,${-r} ${r},0 0,${r} ${-r},0`,
      }),
    );
  } else if (c === 3) {
    const s = half * 1.12;
    group.appendChild(createSvgElement("rect", { x: -s / 2, y: -s / 2, width: s, height: s, rx: 1 }));
  } else if (c === 4) {
    const outer = half * 0.82;
    const inner = half * 0.36;
    const pts = [];
    for (let i = 0; i < 10; i += 1) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? outer : inner;
      pts.push(`${(Math.cos(ang) * rad).toFixed(2)},${(Math.sin(ang) * rad).toFixed(2)}`);
    }
    group.appendChild(createSvgElement("polygon", { points: pts.join(" ") }));
  } else if (c === 5) {
    const arm = half * 0.74;
    const thick = half * 0.4;
    group.appendChild(
      createSvgElement("rect", { x: -thick / 2, y: -arm, width: thick, height: arm * 2, rx: 0.8 }),
    );
    group.appendChild(
      createSvgElement("rect", { x: -arm, y: -thick / 2, width: arm * 2, height: thick, rx: 0.8 }),
    );
  } else {
    const r = half * 0.72;
    group.appendChild(
      createSvgElement("polygon", {
        points: `${-r * 0.92},${-r * 0.68} ${r * 0.92},${-r * 0.68} 0,${r * 0.78}`,
      }),
    );
  }

  return group;
}

function createInlineSymbolSvg(colorIndex, fillColor, pxSize) {
  const svg = createSvgElement("svg", {
    viewBox: "-10 -10 20 20",
    width: pxSize,
    height: pxSize,
    "aria-hidden": "true",
    focusable: "false",
  });
  svg.appendChild(createSymbolSvgContent(colorIndex, fillColor, 16));
  return svg;
}

function createStarIcon(filled, size = 14) {
  const svg = createSvgElement("svg", {
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    class: filled ? "ui-icon star-filled" : "ui-icon star-empty",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true",
  });
  svg.appendChild(
    createSvgElement("polygon", {
      points:
        "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
    }),
  );
  return svg;
}

function createLockIcon(size = 14) {
  const svg = createSvgElement("svg", {
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    class: "ui-icon",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true",
  });
  svg.appendChild(createSvgElement("rect", { x: 3, y: 11, width: 18, height: 11, rx: 2, ry: 2 }));
  svg.appendChild(createSvgElement("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }));
  return svg;
}

function getColorInfo(colorIndex) {
  return COLOR_PALETTE[((colorIndex % COLOR_PALETTE.length) + COLOR_PALETTE.length) % COLOR_PALETTE.length];
}

function getStageById(stageId) {
  return STAGES.find((stage) => stage.id === stageId) ?? STAGES[0];
}

function formatStageNum(id) {
  return String(id).padStart(2, "0");
}

function cloneDisplayPoses(poses) {
  const copy = {};
  for (const [id, pose] of Object.entries(poses)) {
    copy[id] = {
      tx: pose.tx,
      ty: pose.ty,
      angle: pose.angle,
      state: pose.state,
      supportPlateIds: Array.isArray(pose.supportPlateIds) ? pose.supportPlateIds.slice() : [],
    };
  }
  return copy;
}

function cloneDisplayState(source) {
  return {
    stageId: source.stageId,
    plates: source.plates,
    screws: source.screws,
    massProps: source.massProps,
    platePoses: cloneDisplayPoses(source.platePoses),
    activePlateIds: source.activePlateIds.slice(),
    remainingScrewIds: source.remainingScrewIds.slice(),
    boxes: source.boxes.map((box) => (box ? { ...box } : null)),
    queue: source.queue.slice(),
    buffer: source.buffer.map((slot) => (slot ? { ...slot } : null)),
    moves: source.moves,
    bufferUsedCount: source.bufferUsedCount,
    comboCount: source.comboCount,
    lastPhysicsTag: source.lastPhysicsTag,
    status: source.status,
  };
}

function formatPlateTransform(plate, pose, massPropsMap) {
  if (!pose || (pose.tx === 0 && pose.ty === 0 && pose.angle === 0)) {
    return "";
  }
  const props = massPropsMap?.[plate.id];
  const comX = props ? props.comX : getPlateCenterOfMass(plate).x;
  const comY = props ? props.comY : getPlateCenterOfMass(plate).y;
  const deg = pose.angle * RAD_TO_DEG;
  return `translate(${(comX + pose.tx).toFixed(2)} ${(comY + pose.ty).toFixed(2)}) rotate(${deg.toFixed(2)}) translate(${(-comX).toFixed(2)} ${(-comY).toFixed(2)})`;
}

const dom = {
  playView: document.getElementById("play-view"),
  stageSelectView: document.getElementById("stage-select-view"),
  hudStage: document.getElementById("hud-stage"),
  hudRemaining: document.getElementById("hud-remaining"),
  hudMoves: document.getElementById("hud-moves"),
  hudBest: document.getElementById("hud-best"),
  progressFill: document.getElementById("progress-fill"),
  progressText: document.getElementById("progress-text"),
  starForecastIcons: document.getElementById("star-forecast-icons"),
  badgeCombo: document.getElementById("badge-combo"),
  badgePhysics: document.getElementById("badge-physics"),
  btnOpenSelect: document.getElementById("btn-open-select"),
  btnBackPlay: document.getElementById("btn-back-play"),
  btnSymbols: document.getElementById("btn-symbols"),
  btnMute: document.getElementById("btn-mute"),
  iconVolumeOn: document.getElementById("icon-volume-on"),
  iconVolumeOff: document.getElementById("icon-volume-off"),
  activeBoxes: document.getElementById("active-boxes"),
  queuePreview: document.getElementById("queue-preview"),
  boardSvg: document.getElementById("board-svg"),
  layerPlates: document.getElementById("layer-plates"),
  layerFalling: document.getElementById("layer-falling"),
  layerHinges: document.getElementById("layer-hinges"),
  layerHint: document.getElementById("layer-hint"),
  layerFx: document.getElementById("layer-fx"),
  toastMessage: document.getElementById("toast-message"),
  bufferSlots: document.getElementById("buffer-slots"),
  btnUndo: document.getElementById("btn-undo"),
  btnHint: document.getElementById("btn-hint"),
  btnRestart: document.getElementById("btn-restart"),
  selectProgress: document.getElementById("select-progress"),
  stageGrid: document.getElementById("stage-grid"),
  clearModal: document.getElementById("clear-modal"),
  clearStars: document.getElementById("clear-stars"),
  clearMoves: document.getElementById("clear-moves"),
  clearBufferUsed: document.getElementById("clear-buffer-used"),
  btnNextStage: document.getElementById("btn-next-stage"),
  btnRetryClear: document.getElementById("btn-retry-clear"),
  btnSelectClear: document.getElementById("btn-select-clear"),
  deadlockModal: document.getElementById("deadlock-modal"),
  deadlockReason: document.getElementById("deadlock-reason"),
  btnUndoDeadlock: document.getElementById("btn-undo-deadlock"),
  btnRetryDeadlock: document.getElementById("btn-retry-deadlock"),
};

let saveData = loadSaveData();
let currentStage = getStageById(saveData.unlockedMax);
let gameState = createInitialState(currentStage);
let viewState = cloneDisplayState(gameState);
let animGen = 0;
let activeSequence = false;
let prevVisibleScrewIds = null;
const activeFallingCleanups = new Set();
const activeFxCleanups = new Set();
let activeHint = null;
let toastTimer = null;
let completingBoxIndex = -1;
let enteringBoxIndex = -1;
let lastFocusedBeforeModal = null;

function setToast(message, kind = "info", durationMs = 2600) {
  if (toastTimer !== null) {
    window.clearTimeout(toastTimer);
    toastTimer = null;
  }
  dom.toastMessage.textContent = message;
  dom.toastMessage.className = "toast-message";
  if (kind === "error") {
    dom.toastMessage.classList.add("is-error");
  } else if (kind === "hint") {
    dom.toastMessage.classList.add("is-hint");
  } else if (message) {
    dom.toastMessage.classList.add("is-info");
  }
  if (message && durationMs > 0) {
    toastTimer = window.setTimeout(() => {
      dom.toastMessage.textContent = "";
      dom.toastMessage.className = "toast-message";
      toastTimer = null;
    }, durationMs);
  }
}

function updateToggleButtons() {
  dom.btnSymbols.setAttribute("aria-pressed", String(saveData.showSymbols));
  dom.btnMute.setAttribute("aria-pressed", String(saveData.muted));
  dom.iconVolumeOn.hidden = saveData.muted;
  dom.iconVolumeOff.hidden = !saveData.muted;
}

function renderTelemetry() {
  const total = viewState.screws.length;
  const remainingTotal =
    viewState.remainingScrewIds.length + viewState.buffer.filter((slot) => slot !== null).length;
  const collected = Math.max(0, total - remainingTotal);
  const pct = total > 0 ? Math.min(100, Math.round((collected / total) * 100)) : 0;

  dom.progressFill.style.width = `${pct}%`;
  dom.progressText.textContent = `${collected}/${total}`;
  const track = dom.progressFill.parentElement;
  if (track) {
    track.classList.toggle("is-high-fill", pct >= 55);
  }

  const stars = calcStars(viewState.bufferUsedCount);
  dom.starForecastIcons.textContent = "";
  for (let i = 1; i <= 3; i += 1) {
    dom.starForecastIcons.appendChild(createStarIcon(i <= stars, 13));
  }
  dom.starForecastIcons.setAttribute("aria-label", `現在の予報 星${stars}個`);

  if (viewState.comboCount >= 2) {
    dom.badgeCombo.hidden = false;
    dom.badgeCombo.textContent = `×${viewState.comboCount}`;
    dom.badgeCombo.setAttribute("aria-label", `コンボ ${viewState.comboCount}連続`);
  } else {
    dom.badgeCombo.hidden = true;
  }

  const physMeta = PHYSICS_BADGE_META[viewState.lastPhysicsTag];
  if (physMeta) {
    dom.badgePhysics.hidden = false;
    dom.badgePhysics.className = physMeta.className;
    dom.badgePhysics.textContent = viewState.lastPhysicsTag;
    dom.badgePhysics.setAttribute("aria-label", `物理状態 ${physMeta.label}`);
  } else {
    dom.badgePhysics.hidden = true;
  }
}

function renderHud() {
  dom.hudStage.textContent = `S${formatStageNum(currentStage.id)}`;
  const remainingTotal =
    viewState.remainingScrewIds.length + viewState.buffer.filter((slot) => slot !== null).length;
  dom.hudRemaining.textContent = String(remainingTotal);
  dom.hudMoves.textContent = String(viewState.moves);

  const record = saveData.records[String(currentStage.id)];
  if (record) {
    dom.hudBest.textContent = `${record.bestMoves}/★${record.bestStars}`;
  } else {
    dom.hudBest.textContent = "-";
  }

  dom.btnUndo.disabled = gameState.history.length === 0;
  dom.btnHint.disabled = gameState.status !== "playing";
  dom.btnRestart.disabled = false;
  renderTelemetry();
}

function renderBoxes() {
  dom.activeBoxes.textContent = "";
  for (let i = 0; i < ACTIVE_BOX_COUNT; i += 1) {
    const box = viewState.boxes[i];
    const card = document.createElement("div");
    card.className = "collect-box";
    if (i === completingBoxIndex) {
      card.classList.add("is-complete");
    } else if (i === enteringBoxIndex) {
      card.classList.add("is-enter");
    }

    if (!box) {
      card.classList.add("is-empty");
      card.textContent = "完了";
      dom.activeBoxes.appendChild(card);
      continue;
    }

    const color = getColorInfo(box.color);
    card.style.setProperty("--box-fill", color.fill);
    card.style.setProperty("--box-rim", color.rim);
    card.setAttribute("aria-label", `${color.label}の箱 ${box.count}/${BOX_CAPACITY}`);

    const badge = document.createElement("span");
    badge.className = "box-color-badge";
    if (saveData.showSymbols) {
      badge.appendChild(createInlineSymbolSvg(box.color, color.fg, 14));
    }
    card.appendChild(badge);

    const slots = document.createElement("div");
    slots.className = "box-slots";
    for (let s = 0; s < BOX_CAPACITY; s += 1) {
      const dot = document.createElement("span");
      dot.className = s < box.count ? "box-slot-dot is-filled" : "box-slot-dot";
      slots.appendChild(dot);
    }
    card.appendChild(slots);

    const countText = document.createElement("span");
    countText.className = "box-count-text tabular";
    countText.textContent = `${box.count}/${BOX_CAPACITY}`;
    card.appendChild(countText);

    dom.activeBoxes.appendChild(card);
  }

  dom.queuePreview.textContent = "";
  const upcoming = viewState.queue.slice(0, 3);
  for (let i = 0; i < 3; i += 1) {
    const chip = document.createElement("span");
    if (i >= upcoming.length) {
      chip.className = "queue-chip is-none";
      chip.setAttribute("aria-label", "次の箱なし");
    } else {
      const color = getColorInfo(upcoming[i]);
      chip.className = "queue-chip";
      chip.style.setProperty("--box-fill", color.fill);
      chip.style.setProperty("--box-rim", color.rim);
      chip.setAttribute("aria-label", `次の箱 ${color.label}`);
      if (saveData.showSymbols) {
        chip.appendChild(createInlineSymbolSvg(upcoming[i], color.fg, 13));
      }
    }
    dom.queuePreview.appendChild(chip);
  }
}

function renderBuffer() {
  dom.bufferSlots.textContent = "";
  for (let i = 0; i < viewState.buffer.length; i += 1) {
    const item = viewState.buffer[i];
    const slot = document.createElement("div");
    slot.className = "buffer-slot";
    if (item) {
      const color = getColorInfo(item.color);
      const peg = document.createElement("span");
      peg.className = "buffer-peg";
      peg.style.setProperty("--peg-fill", color.fill);
      peg.style.setProperty("--peg-rim", color.rim);
      slot.setAttribute("aria-label", `空き穴${i + 1}: ${color.label}のネジ`);
      if (saveData.showSymbols) {
        peg.appendChild(createInlineSymbolSvg(item.color, color.fg, 16));
      }
      slot.appendChild(peg);
    } else {
      slot.setAttribute("aria-label", `空き穴${i + 1}: 空き`);
    }
    dom.bufferSlots.appendChild(slot);
  }
}

function createScrewVisual(colorIndex) {
  const color = getColorInfo(colorIndex);
  const gradId = `url(#grad-screw-${color.id})`;
  const visual = createSvgElement("g", { class: "screw-visual" });

  visual.appendChild(
    createSvgElement("circle", {
      class: "screw-ring",
      cx: 0,
      cy: 0,
      r: SCREW_VISUAL_RADIUS,
      fill: gradId,
      stroke: color.rim,
      "stroke-width": 2.4,
    }),
  );

  // Specular dome gloss
  visual.appendChild(
    createSvgElement("ellipse", {
      cx: -3.8,
      cy: -5.2,
      rx: 4.8,
      ry: 2.5,
      fill: "#FFFFFF",
      opacity: 0.42,
      transform: "rotate(-22 -3.8 -5.2)",
      "pointer-events": "none",
    }),
  );

  if (saveData.showSymbols) {
    visual.appendChild(createSymbolSvgContent(colorIndex, color.fg, 15));
  } else {
    visual.appendChild(
      createSvgElement("line", {
        x1: -5.5,
        y1: -1.5,
        x2: 5.5,
        y2: -1.5,
        stroke: color.fg,
        "stroke-width": 2.2,
        "stroke-linecap": "round",
        opacity: 0.9,
        "pointer-events": "none",
      }),
    );
    visual.appendChild(
      createSvgElement("line", {
        x1: -3.8,
        y1: 3.2,
        x2: 3.8,
        y2: 3.2,
        stroke: color.fg,
        "stroke-width": 1.6,
        "stroke-linecap": "round",
        opacity: 0.65,
        "pointer-events": "none",
      }),
    );
  }

  return visual;
}

function createScrewNode(screw, revealed = false) {
  const color = getColorInfo(screw.color);
  const g = createSvgElement("g", {
    class: revealed ? "screw-node is-revealed" : "screw-node",
    "data-screw-id": screw.id,
    transform: `translate(${screw.x} ${screw.y})`,
    role: "button",
    tabindex: "0",
    "aria-label": `${color.label}のネジ（外せます）`,
  });

  g.appendChild(createScrewVisual(screw.color));
  g.appendChild(
    createSvgElement("circle", {
      class: "screw-hit",
      cx: 0,
      cy: 0,
      r: SCREW_HIT_RADIUS,
    }),
  );

  g.addEventListener("click", () => {
    handleScrewTap(screw.id);
  });
  g.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleScrewTap(screw.id);
    }
  });

  return g;
}

function createEmptyHoleNode(screw, isDarkPlate) {
  const g = createSvgElement("g", {
    class: "screw-hole",
    transform: `translate(${screw.x} ${screw.y})`,
    "pointer-events": "none",
  });
  g.appendChild(
    createSvgElement("circle", {
      cx: 0,
      cy: 0,
      r: 7.5,
      fill: "#162033",
      stroke: isDarkPlate ? "#FFE29E" : "#354B6B",
      "stroke-width": 1.8,
    }),
  );
  g.appendChild(
    createSvgElement("circle", {
      cx: 0,
      cy: 0,
      r: 4,
      fill: "#0B1526",
    }),
  );
  return g;
}

function createHingeRingNode(screw) {
  const g = createSvgElement("g", {
    class: "hinge-ring",
    transform: `translate(${screw.x} ${screw.y})`,
    "pointer-events": "none",
  });
  g.appendChild(
    createSvgElement("circle", {
      cx: 0,
      cy: 0,
      r: SCREW_VISUAL_RADIUS + 4.5,
      fill: "none",
      stroke: "#FFD24C",
      "stroke-width": 2.4,
    }),
  );
  g.appendChild(
    createSvgElement("circle", {
      cx: 0,
      cy: 0,
      r: SCREW_VISUAL_RADIUS + 7.2,
      fill: "none",
      stroke: "#7A4A00",
      "stroke-width": 1.2,
    }),
  );
  const dotDist = SCREW_VISUAL_RADIUS + 4.5;
  for (let i = 0; i < 4; i += 1) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    g.appendChild(
      createSvgElement("circle", {
        cx: (Math.cos(ang) * dotDist).toFixed(2),
        cy: (Math.sin(ang) * dotDist).toFixed(2),
        r: 1.5,
        fill: "#FFF8E7",
        stroke: "#7A4A00",
        "stroke-width": 0.6,
      }),
    );
  }
  return g;
}

function renderBoard(activePlates, remainingSet) {
  dom.layerPlates.textContent = "";
  dom.layerHinges.textContent = "";
  dom.layerHint.textContent = "";

  const maxZ = activePlates.length > 0 ? activePlates[activePlates.length - 1].z : 0;
  const reduced = isReducedMotion();
  const nextVisibleScrewIds = new Set();

  for (const plate of activePlates) {
    const pose = viewState.platePoses[plate.id];
    const transformStr = formatPlateTransform(plate, pose, viewState.massProps);
    const attrs = {
      class: "plate-group",
      "data-plate-id": plate.id,
      filter: plate.z >= maxZ / 2 ? "url(#plate-shadow-high)" : "url(#plate-shadow-low)",
    };
    if (transformStr) {
      attrs.transform = transformStr;
    }
    const plateGroup = createSvgElement("g", attrs);

    const d = plateToSvgPath(plate);
    plateGroup.appendChild(
      createSvgElement("path", {
        class: "plate-path",
        d,
        fill: MATERIAL_PATTERN[plate.material] ?? "#B27E4C",
      }),
    );
    plateGroup.appendChild(
      createSvgElement("path", {
        class: "plate-bevel",
        d,
      }),
    );

    const isDark = DARK_MATERIALS.has(plate.material);
    const allPlateScrews = viewState.screws.filter((screw) => screw.plateId === plate.id);
    const plateRemainingScrews = [];

    for (const screw of allPlateScrews) {
      if (remainingSet.has(screw.id)) {
        plateRemainingScrews.push(screw);
      } else {
        plateGroup.appendChild(createEmptyHoleNode(screw, isDark));
      }
    }

    dom.layerPlates.appendChild(plateGroup);

    const screwLayer = createSvgElement("g", { class: "plate-screws", "data-plate-id": plate.id });
    for (const screw of plateRemainingScrews) {
      if (isScrewCovered(screw, activePlates, viewState.platePoses)) {
        continue;
      }
      nextVisibleScrewIds.add(screw.id);
      const revealed = prevVisibleScrewIds !== null && !reduced && !prevVisibleScrewIds.has(screw.id);
      screwLayer.appendChild(createScrewNode(screw, revealed));
    }
    dom.layerPlates.appendChild(screwLayer);

    if (pose?.state === "hanging" && plateRemainingScrews.length === 1) {
      dom.layerHinges.appendChild(createHingeRingNode(plateRemainingScrews[0]));
    }
  }

  prevVisibleScrewIds = nextVisibleScrewIds;

  if (activeHint && remainingSet.has(activeHint.screwId) && nextVisibleScrewIds.has(activeHint.screwId)) {
    const targetScrew = viewState.screws.find((s) => s.id === activeHint.screwId);
    if (targetScrew) {
      dom.layerHint.appendChild(
        createSvgElement("circle", {
          class: "hint-ring",
          cx: targetScrew.x,
          cy: targetScrew.y,
          r: SCREW_VISUAL_RADIUS + 6.5,
        }),
      );
    }
  }
}

function renderAll() {
  updateToggleButtons();
  renderHud();
  renderBoxes();
  renderBuffer();
  const activeSet = new Set(viewState.activePlateIds);
  const remainingSet = new Set(viewState.remainingScrewIds);
  const activePlates = viewState.plates
    .filter((plate) => activeSet.has(plate.id) && viewState.platePoses[plate.id]?.state !== "fallen")
    .sort((a, b) => a.z - b.z);
  renderBoard(activePlates, remainingSet);
}

function shakeScrew(screwId) {
  if (isReducedMotion()) {
    return;
  }
  const node = dom.boardSvg.querySelector(`.screw-node[data-screw-id="${screwId}"] .screw-visual`);
  if (!node) {
    return;
  }
  node.classList.remove("screw-shake");
  void node.getBoundingClientRect();
  node.classList.add("screw-shake");
  window.setTimeout(() => {
    node.classList.remove("screw-shake");
  }, 300);
}

function getSvgPointForElement(el) {
  if (!el) {
    return { x: 180, y: 20 };
  }
  const svgRect = dom.boardSvg.getBoundingClientRect();
  const targetRect = el.getBoundingClientRect();
  if (svgRect.width <= 0 || svgRect.height <= 0) {
    return { x: 180, y: 20 };
  }
  const x = ((targetRect.left + targetRect.width / 2 - svgRect.left) / svgRect.width) * 360;
  const y = ((targetRect.top + targetRect.height / 2 - svgRect.top) / svgRect.height) * 450;
  return { x, y };
}

function spawnParticles(x, y, fillColor, count = 10) {
  if (isReducedMotion()) {
    return;
  }
  const group = createSvgElement("g", { "pointer-events": "none" });
  const particles = [];
  for (let i = 0; i < count; i += 1) {
    const ang = (i * Math.PI * 2) / count + (i % 2 === 0 ? 0.15 : -0.15);
    const speed = 26 + (i % 3) * 14;
    const dot = createSvgElement("circle", {
      cx: x.toFixed(1),
      cy: y.toFixed(1),
      r: i % 2 === 0 ? 3.8 : 2.6,
      fill: i % 3 === 0 ? "#FFD24C" : fillColor,
      stroke: "#102B5E",
      "stroke-width": 0.9,
    });
    group.appendChild(dot);
    particles.push({ dot, vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed });
  }
  dom.layerFx.appendChild(group);

  const durationMs = 460;
  const startTime = performance.now();
  let finished = false;
  let rafId = 0;
  let timerId = 0;
  const finish = () => {
    if (finished) {
      return;
    }
    finished = true;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
    }
    if (timerId) {
      window.clearTimeout(timerId);
    }
    activeFxCleanups.delete(finish);
    group.remove();
  };
  const tick = (now) => {
    if (finished) {
      return;
    }
    const p = Math.max(0, Math.min(1, (now - startTime) / durationMs));
    const ease = 1 - Math.pow(1 - p, 2);
    for (let i = 0; i < particles.length; i += 1) {
      const pt = particles[i];
      pt.dot.setAttribute("cx", (x + pt.vx * ease).toFixed(1));
      pt.dot.setAttribute("cy", (y + pt.vy * ease + 18 * p * p).toFixed(1));
      pt.dot.setAttribute("opacity", (1 - p).toFixed(2));
    }
    if (p < 1) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      finish();
    }
  };
  activeFxCleanups.add(finish);
  rafId = window.requestAnimationFrame(tick);
  timerId = window.setTimeout(finish, durationMs + 60);
}

function spawnPopup(x, y, text, fillColor = "#FFD24C") {
  if (isReducedMotion()) {
    return;
  }
  const el = createSvgElement("text", {
    class: "fx-popup-text",
    x: Math.max(48, Math.min(312, x)).toFixed(1),
    y: Math.max(28, Math.min(420, y)).toFixed(1),
    fill: fillColor,
  });
  el.textContent = text;
  dom.layerFx.appendChild(el);
  let finished = false;
  let timerId = 0;
  const finish = () => {
    if (finished) {
      return;
    }
    finished = true;
    if (timerId) {
      window.clearTimeout(timerId);
    }
    activeFxCleanups.delete(finish);
    el.remove();
  };
  activeFxCleanups.add(finish);
  timerId = window.setTimeout(finish, 540);
}

function spawnFallingPlateAnim(plate, startPose, frames, durationMs) {
  if (isReducedMotion() || !plate) {
    return;
  }
  const cloneAttrs = {
    class: "falling-plate",
    "pointer-events": "none",
  };
  const initTransform = formatPlateTransform(plate, startPose, viewState.massProps);
  if (initTransform) {
    cloneAttrs.transform = initTransform;
  }
  const clone = createSvgElement("g", cloneAttrs);
  const d = plateToSvgPath(plate);
  clone.appendChild(
    createSvgElement("path", {
      class: "plate-path",
      d,
      fill: MATERIAL_PATTERN[plate.material] ?? "#B27E4C",
    }),
  );
  clone.appendChild(
    createSvgElement("path", {
      class: "plate-bevel",
      d,
    }),
  );
  const isDark = DARK_MATERIALS.has(plate.material);
  const plateScrews = viewState.screws.filter((screw) => screw.plateId === plate.id);
  for (const screw of plateScrews) {
    clone.appendChild(createEmptyHoleNode(screw, isDark));
  }
  dom.layerFalling.appendChild(clone);

  const poseTrack = Array.isArray(frames)
    ? frames.map((frame) => frame.poses?.[plate.id]).filter(Boolean)
    : [];
  const hasFrameTrack = poseTrack.length > 1;
  const basePose = startPose ?? { tx: 0, ty: 0, angle: 0, state: "free" };
  const clampedDuration = Math.min(520, Math.max(280, durationMs));
  const startTime = performance.now();
  let finished = false;
  let rafId = 0;
  let timerId = 0;

  const finish = () => {
    if (finished) {
      return;
    }
    finished = true;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
    }
    if (timerId) {
      window.clearTimeout(timerId);
    }
    activeFallingCleanups.delete(finish);
    clone.remove();
  };

  const applyProgress = (p) => {
    let pose;
    if (hasFrameTrack) {
      const idx = Math.min(poseTrack.length - 1, Math.floor(p * poseTrack.length));
      pose = poseTrack[idx];
    } else {
      pose = {
        tx: basePose.tx,
        ty: basePose.ty + 260 * p * p,
        angle: basePose.angle + 0.14 * p,
        state: "fallen",
      };
    }
    const tr = formatPlateTransform(plate, pose, viewState.massProps);
    if (tr) {
      clone.setAttribute("transform", tr);
    } else {
      clone.removeAttribute("transform");
    }
    const opacity = p > 0.72 ? Math.max(0, 1 - (p - 0.72) / 0.28) : 1;
    clone.setAttribute("opacity", opacity.toFixed(2));
  };

  const tick = (now) => {
    if (finished) {
      return;
    }
    const p = Math.max(0, Math.min(1, (now - startTime) / clampedDuration));
    applyProgress(p);
    if (p < 1) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      finish();
    }
  };

  activeFallingCleanups.add(finish);
  applyProgress(0);
  rafId = window.requestAnimationFrame(tick);
  timerId = window.setTimeout(finish, clampedDuration + 120);
}

function spawnFlyingScrewFx(colorIndex, startPt, endPt, durationMs) {
  if (durationMs <= 25 || isReducedMotion()) {
    return waitMs(durationMs);
  }
  const fx = createSvgElement("g", {
    transform: `translate(${startPt.x} ${startPt.y})`,
    "pointer-events": "none",
  });
  fx.appendChild(createScrewVisual(colorIndex));
  dom.layerFx.appendChild(fx);

  const liftRatio = 0.34;
  const startTime = performance.now();

  return new Promise((resolve) => {
    let finished = false;
    let rafId = 0;
    let timerId = 0;
    const finish = () => {
      if (finished) {
        return;
      }
      finished = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      if (timerId) {
        window.clearTimeout(timerId);
      }
      activeFxCleanups.delete(finish);
      fx.remove();
      resolve();
    };

    const tick = (now) => {
      if (finished) {
        return;
      }
      const p = Math.max(0, Math.min(1, (now - startTime) / durationMs));
      let x = startPt.x;
      let y = startPt.y;
      let scale = 1;
      let deg = 0;

      if (p < liftRatio) {
        const lp = p / liftRatio;
        const ease = 1 - Math.pow(1 - lp, 3);
        y = startPt.y - 18 * ease;
        scale = 1 + 0.16 * ease;
        deg = 360 * ease;
      } else {
        const fp = (p - liftRatio) / (1 - liftRatio);
        const ease = 1 - Math.pow(1 - fp, 3);
        const liftY = startPt.y - 18;
        x = startPt.x + (endPt.x - startPt.x) * ease;
        y = liftY + (endPt.y - liftY) * ease;
        scale = 1.16 - 0.24 * ease;
        deg = 360 + 180 * ease;
      }

      fx.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)}) scale(${scale.toFixed(2)})`);
      if (p < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    activeFxCleanups.add(finish);
    rafId = window.requestAnimationFrame(tick);
    timerId = window.setTimeout(finish, durationMs + 50);
  });
}

function animatePhysicsFrames(frames, durationMs, gen) {
  if (!Array.isArray(frames) || frames.length <= 1) {
    return waitMs(0);
  }
  const applyFrame = (frame) => {
    if (!frame || !frame.poses) {
      return;
    }
    for (const plate of viewState.plates) {
      const pose = frame.poses[plate.id];
      if (!pose || pose.state === "fallen") {
        continue;
      }
      const group = dom.layerPlates.querySelector(`.plate-group[data-plate-id="${plate.id}"]`);
      if (!group) {
        continue;
      }
      const tr = formatPlateTransform(plate, pose, viewState.massProps);
      if (tr) {
        group.setAttribute("transform", tr);
      } else {
        group.removeAttribute("transform");
      }
    }
  };

  if (durationMs <= 25) {
    if (gen === animGen) {
      applyFrame(frames[frames.length - 1]);
    }
    return waitMs(durationMs);
  }

  const startTime = performance.now();
  return new Promise((resolve) => {
    let finished = false;
    let rafId = 0;
    let timerId = 0;
    const finish = (applyFinal) => {
      if (finished) {
        return;
      }
      finished = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      if (timerId) {
        window.clearTimeout(timerId);
      }
      if (applyFinal && gen === animGen) {
        applyFrame(frames[frames.length - 1]);
      }
      resolve();
    };

    const tick = (now) => {
      if (finished) {
        return;
      }
      if (gen !== animGen) {
        finish(false);
        return;
      }
      const p = Math.max(0, Math.min(1, (now - startTime) / durationMs));
      const idx = Math.min(frames.length - 1, Math.floor(p * frames.length));
      applyFrame(frames[idx]);
      if (p < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        finish(true);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    timerId = window.setTimeout(() => finish(true), durationMs + 80);
  });
}

function flushPendingAnimation() {
  animGen += 1;
  completingBoxIndex = -1;
  enteringBoxIndex = -1;
  activeSequence = false;
  viewState = cloneDisplayState(gameState);
  renderAll();
}

function cancelAllAnimationsAndFx() {
  animGen += 1;
  completingBoxIndex = -1;
  enteringBoxIndex = -1;
  activeSequence = false;
  for (const cleanup of Array.from(activeFallingCleanups)) {
    cleanup();
  }
  for (const cleanup of Array.from(activeFxCleanups)) {
    cleanup();
  }
  dom.layerFalling.textContent = "";
  dom.layerFx.textContent = "";
}

function openModal(modalEl, focusTarget) {
  lastFocusedBeforeModal = document.activeElement;
  modalEl.hidden = false;
  if (focusTarget) {
    focusTarget.focus();
  }
}

function closeModals() {
  const wasOpen = !dom.clearModal.hidden || !dom.deadlockModal.hidden;
  dom.clearModal.hidden = true;
  dom.deadlockModal.hidden = true;
  if (wasOpen && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
    lastFocusedBeforeModal.focus();
    lastFocusedBeforeModal = null;
  }
}

function updateClearRecord(stageId, moves, stars) {
  const key = String(stageId);
  const prev = saveData.records[key];
  saveData.records[key] = {
    bestMoves: prev ? Math.min(prev.bestMoves, moves) : moves,
    bestStars: prev ? Math.max(prev.bestStars, stars) : stars,
  };
  saveData.unlockedMax = Math.max(saveData.unlockedMax, Math.min(MAX_STAGE_ID, stageId + 1));
  persistSaveData(saveData);
}

function showClearModal(clearEvent) {
  dom.clearMoves.textContent = String(clearEvent.moves);
  dom.clearBufferUsed.textContent = String(clearEvent.bufferUsedCount);
  dom.clearStars.textContent = "";
  for (let i = 1; i <= 3; i += 1) {
    dom.clearStars.appendChild(createStarIcon(i <= clearEvent.stars, 32));
  }
  dom.clearStars.setAttribute("aria-label", `星${clearEvent.stars}個獲得`);

  const labelEl = dom.btnNextStage.querySelector("span");
  const arrowSvg = dom.btnNextStage.querySelector("svg");
  if (currentStage.id >= MAX_STAGE_ID) {
    dom.btnNextStage.disabled = true;
    dom.btnNextStage.setAttribute("aria-disabled", "true");
    if (labelEl) {
      labelEl.textContent = "全ステージ完了";
    }
    if (arrowSvg) {
      arrowSvg.hidden = true;
    }
    openModal(dom.clearModal, dom.btnRetryClear);
  } else {
    dom.btnNextStage.disabled = false;
    dom.btnNextStage.setAttribute("aria-disabled", "false");
    if (labelEl) {
      labelEl.textContent = "次のステージ";
    }
    if (arrowSvg) {
      arrowSvg.hidden = false;
    }
    openModal(dom.clearModal, dom.btnNextStage);
  }
}

function showDeadlockModal(message) {
  dom.deadlockReason.textContent = message;
  openModal(dom.deadlockModal, dom.btnUndoDeadlock);
}

async function playEventSequence(events, frames, prevViewState, gen) {
  const reduced = isReducedMotion();
  const dFly = reduced ? 20 : 300;
  const dChain = reduced ? 20 : 180;
  const dBoxComplete = reduced ? 20 : 300;
  const dBoxEnter = reduced ? 20 : 200;
  const dPhysics = reduced ? 20 : Math.min(576, Math.max(260, (frames?.length ?? 0) * 24));
  const dFall = Math.min(520, Math.max(280, (frames?.length ?? 0) * 24));

  const physEvents = events.filter((ev) =>
    ev.type === "plateSwing" || ev.type === "plateDrop" || ev.type === "plateRest" || ev.type === "plateFall",
  );
  const fallenEvents = physEvents.filter((ev) => ev.type === "plateFall");
  const fallenIds = new Set(fallenEvents.map((ev) => ev.plateId));
  const hasNonFallPhysics = physEvents.some((ev) =>
    ev.type === "plateSwing" ||
    ev.type === "plateRest" ||
    (ev.type === "plateDrop" && !fallenIds.has(ev.plateId)),
  );
  const hasScrewMove = events.some((ev) => ev.type === "screwToBox" || ev.type === "screwToBuffer");

  let physicsSoundPlayed = false;
  let physicsStarted = false;
  let physicsPromise = null;

  const playPhysicsFeedback = (focusPlateId) => {
    if (physicsSoundPlayed) {
      return;
    }
    physicsSoundPlayed = true;
    const hasFall = fallenIds.size > 0;
    const hasRest = physEvents.some((e) => e.type === "plateRest");
    const hasSwing = physEvents.some((e) => e.type === "plateSwing");
    if (hasSwing) {
      playSound("plateSwing");
      vibrate(16);
    }
    if (hasRest) {
      playSound("plateRest");
      vibrate([18, 20, 18]);
    }
    if (hasFall) {
      playSound("plateFall");
      vibrate([20, 30, 35]);
    }
    const focusPlate = viewState.plates.find((p) => p.id === focusPlateId);
    const com = focusPlate ? getPlateCenterOfMass(focusPlate) : { x: 180, y: 225 };
    const tag = hasFall ? "FALL!" : hasRest ? "REST!" : hasSwing ? "SWING!" : "DROP!";
    spawnPopup(com.x, com.y, tag, hasFall ? "#FF9EA6" : "#FFD24C");
    if (hasRest) {
      spawnParticles(com.x, com.y + 18, "#22D3EE", 8);
    }
  };

  const startNonFallPhysics = (focusPlateId) => {
    if (physicsStarted || !hasNonFallPhysics) {
      return;
    }
    physicsStarted = true;
    playPhysicsFeedback(focusPlateId);
    physicsPromise = animatePhysicsFrames(frames, dPhysics, gen).then(() => {
      if (gen !== animGen) {
        return;
      }
      viewState.platePoses = cloneDisplayPoses(gameState.platePoses);
      viewState.activePlateIds = gameState.activePlateIds.slice();
      viewState.lastPhysicsTag = gameState.lastPhysicsTag;
      renderAll();
    });
  };

  const awaitPhysicsIfNeeded = async () => {
    if (!physicsPromise) {
      return;
    }
    const pending = physicsPromise;
    physicsPromise = null;
    await pending;
  };

  const firstNonFallEvent = physEvents.find((ev) => ev.type !== "plateFall") ?? physEvents[0];

  if (fallenIds.size > 0) {
    viewState.activePlateIds = viewState.activePlateIds.filter((id) => !fallenIds.has(id));
    for (const plateId of fallenIds) {
      const nextPose = gameState.platePoses[plateId];
      if (nextPose) {
        viewState.platePoses[plateId] = {
          tx: nextPose.tx,
          ty: nextPose.ty,
          angle: nextPose.angle,
          state: nextPose.state,
          supportPlateIds: Array.isArray(nextPose.supportPlateIds) ? nextPose.supportPlateIds.slice() : [],
        };
      }
      const plate = viewState.plates.find((p) => p.id === plateId);
      const startPose = prevViewState?.platePoses?.[plateId];
      spawnFallingPlateAnim(plate, startPose, frames, dFall);
    }
    viewState.lastPhysicsTag = gameState.lastPhysicsTag;
    playPhysicsFeedback(fallenEvents[0].plateId);
    if (!hasScrewMove) {
      renderAll();
    }
  }

  for (const ev of events) {
    if (gen !== animGen) {
      return;
    }
    if (ev.type === "screwToBox") {
      const screw = viewState.screws.find((s) => s.id === ev.screwId);
      const startPt = screw ? { x: screw.x, y: screw.y } : { x: 180, y: 225 };
      const boxEl = dom.activeBoxes.children[ev.boxIndex];
      const endPt = getSvgPointForElement(boxEl);

      viewState.remainingScrewIds = viewState.remainingScrewIds.filter((id) => id !== ev.screwId);
      viewState.moves += 1;
      viewState.comboCount = ev.comboCount ?? viewState.comboCount + 1;
      renderAll();

      playSound("screw");
      vibrate(12);
      spawnParticles(startPt.x, startPt.y, getColorInfo(ev.color).fill, 10);
      if (viewState.comboCount >= 2) {
        spawnPopup(startPt.x, startPt.y - 16, `COMBO ×${viewState.comboCount}!`, "#FFD24C");
      }
      if (hasNonFallPhysics && firstNonFallEvent) {
        startNonFallPhysics(firstNonFallEvent.plateId);
      }
      await spawnFlyingScrewFx(ev.color, startPt, endPt, dFly);
      if (gen !== animGen) {
        return;
      }

      const box = viewState.boxes[ev.boxIndex];
      if (box) {
        box.count = Math.min(BOX_CAPACITY, box.count + 1);
      }
      playSound("box", viewState.comboCount);
      renderBoxes();
      renderHud();
    } else if (ev.type === "screwToBuffer") {
      const screw = viewState.screws.find((s) => s.id === ev.screwId);
      const startPt = screw ? { x: screw.x, y: screw.y } : { x: 180, y: 225 };
      const slotEl = dom.bufferSlots.children[ev.bufferIndex];
      const endPt = getSvgPointForElement(slotEl);

      viewState.remainingScrewIds = viewState.remainingScrewIds.filter((id) => id !== ev.screwId);
      viewState.moves += 1;
      viewState.bufferUsedCount += 1;
      viewState.comboCount = 0;
      renderAll();

      playSound("screw");
      vibrate(12);
      if (hasNonFallPhysics && firstNonFallEvent) {
        startNonFallPhysics(firstNonFallEvent.plateId);
      }
      await spawnFlyingScrewFx(ev.color, startPt, endPt, dFly);
      if (gen !== animGen) {
        return;
      }

      viewState.buffer[ev.bufferIndex] = { screwId: ev.screwId, color: ev.color };
      renderBuffer();
      renderHud();
    } else if (
      ev.type === "plateSwing" ||
      ev.type === "plateDrop" ||
      ev.type === "plateRest" ||
      ev.type === "plateFall"
    ) {
      if (!physicsStarted) {
        if (hasNonFallPhysics) {
          startNonFallPhysics(firstNonFallEvent ? firstNonFallEvent.plateId : ev.plateId);
        } else {
          physicsStarted = true;
          playPhysicsFeedback(ev.plateId);
        }
      }
    } else if (ev.type === "boxComplete") {
      await awaitPhysicsIfNeeded();
      if (gen !== animGen) {
        return;
      }
      completingBoxIndex = ev.boxIndex;
      playSound("boxComplete");
      vibrate([18, 25, 18]);
      spawnParticles(180, 24, "#FFD24C", 18);
      renderBoxes();
      await waitMs(dBoxComplete);
      if (gen !== animGen) {
        return;
      }
      completingBoxIndex = -1;
      viewState.boxes[ev.boxIndex] = null;
      renderBoxes();
    } else if (ev.type === "boxEnter") {
      await awaitPhysicsIfNeeded();
      if (gen !== animGen) {
        return;
      }
      if (viewState.queue.length > 0 && viewState.queue[0] === ev.color) {
        viewState.queue.shift();
      }
      viewState.boxes[ev.boxIndex] = { id: ev.boxId, color: ev.color, count: 0 };
      enteringBoxIndex = ev.boxIndex;
      renderBoxes();
      await waitMs(dBoxEnter);
      if (gen !== animGen) {
        return;
      }
      enteringBoxIndex = -1;
      renderBoxes();
    } else if (ev.type === "bufferToBox") {
      const slotEl = dom.bufferSlots.children[ev.bufferIndex];
      const boxEl = dom.activeBoxes.children[ev.boxIndex];
      const startPt = getSvgPointForElement(slotEl);
      const endPt = getSvgPointForElement(boxEl);

      viewState.buffer[ev.bufferIndex] = null;
      viewState.comboCount = ev.comboCount ?? viewState.comboCount + 1;
      renderBuffer();
      await spawnFlyingScrewFx(ev.color, startPt, endPt, dChain);
      if (gen !== animGen) {
        return;
      }

      const box = viewState.boxes[ev.boxIndex];
      if (box) {
        box.count = Math.min(BOX_CAPACITY, box.count + 1);
      }
      playSound("box", viewState.comboCount);
      renderBoxes();
      renderHud();
    } else if (ev.type === "clear") {
      await awaitPhysicsIfNeeded();
      if (gen !== animGen) {
        return;
      }
      updateClearRecord(currentStage.id, ev.moves, ev.stars);
      playSound("clear");
      vibrate([30, 40, 30, 40, 60]);
      spawnParticles(180, 180, "#FFD24C", 18);
      viewState = cloneDisplayState(gameState);
      renderAll();
      showClearModal(ev);
    } else if (ev.type === "deadlock") {
      await awaitPhysicsIfNeeded();
      if (gen !== animGen) {
        return;
      }
      playSound("blocked");
      vibrate([35, 30, 35]);
      viewState = cloneDisplayState(gameState);
      renderAll();
      showDeadlockModal(ev.message);
    }
  }

  await awaitPhysicsIfNeeded();
}

async function handleScrewTap(screwId) {
  if (gameState.status !== "playing") {
    return;
  }
  if (!gameState.remainingScrewIds.includes(screwId)) {
    return;
  }
  if (activeSequence) {
    flushPendingAnimation();
  }
  ensureAudioContext();
  const prevViewState = cloneDisplayState(viewState);
  const result = tapScrew(gameState, screwId, { recordFrames: true });
  const blocked = result.events.find((ev) => ev.type === "blocked");
  if (blocked) {
    playSound("blocked");
    vibrate([35, 30, 35]);
    shakeScrew(screwId);
    setToast(blocked.message, "error");
    return;
  }

  activeHint = null;
  setToast("");
  gameState = result.state;
  const gen = ++animGen;
  activeSequence = true;
  renderHud();

  try {
    await playEventSequence(result.events, result.frames, prevViewState, gen);
  } finally {
    if (gen === animGen) {
      completingBoxIndex = -1;
      enteringBoxIndex = -1;
      activeSequence = false;
      viewState = cloneDisplayState(gameState);
      renderAll();
    }
  }
}

function handleUndo() {
  cancelAllAnimationsAndFx();
  ensureAudioContext();
  const previous = undo(gameState);
  if (!previous) {
    setToast("戻せる手がありません", "info");
    return;
  }
  closeModals();
  activeHint = null;
  prevVisibleScrewIds = null;
  gameState = previous;
  viewState = cloneDisplayState(gameState);
  setToast("1手戻しました", "info", 1400);
  renderAll();
}

function handleRestart() {
  cancelAllAnimationsAndFx();
  ensureAudioContext();
  closeModals();
  activeHint = null;
  prevVisibleScrewIds = null;
  gameState = restart(currentStage);
  viewState = cloneDisplayState(gameState);
  setToast("最初からやり直します", "info", 1400);
  renderAll();
}

function handleHint() {
  if (gameState.status !== "playing") {
    return;
  }
  if (activeSequence) {
    flushPendingAnimation();
  }
  ensureAudioContext();
  const hint = getHint(gameState);
  if (!hint) {
    setToast("提示できるヒントがありません", "info");
    return;
  }
  activeHint = hint;
  setToast(hint.reason, "hint", 5000);
  renderAll();
}

function handleToggleSymbols() {
  saveData.showSymbols = !saveData.showSymbols;
  persistSaveData(saveData);
  renderAll();
}

function handleToggleMute() {
  saveData.muted = !saveData.muted;
  persistSaveData(saveData);
  if (!saveData.muted) {
    ensureAudioContext();
  }
  updateToggleButtons();
}

function loadStage(stageId) {
  cancelAllAnimationsAndFx();
  closeModals();
  currentStage = getStageById(stageId);
  gameState = createInitialState(currentStage);
  viewState = cloneDisplayState(gameState);
  prevVisibleScrewIds = null;
  activeHint = null;
  setToast("");
  showPlayView();
  renderAll();
}

function renderStageGrid() {
  dom.stageGrid.textContent = "";
  dom.selectProgress.textContent = `解放 ${saveData.unlockedMax} / ${MAX_STAGE_ID}`;

  for (const stage of STAGES) {
    const unlocked = stage.id <= saveData.unlockedMax;
    const record = saveData.records[String(stage.id)];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "stage-card";
    btn.setAttribute("role", "listitem");
    btn.setAttribute("data-band", String(stage.band));

    if (!unlocked) {
      btn.classList.add("is-locked");
      btn.disabled = true;
      btn.setAttribute("aria-label", `ステージ${stage.id}（未解放）`);
    } else if (record) {
      btn.classList.add("is-cleared");
      btn.setAttribute(
        "aria-label",
        `ステージ${stage.id}（クリア済み 最少${record.bestMoves}手 星${record.bestStars}）`,
      );
    } else {
      if (stage.id === currentStage.id) {
        btn.classList.add("is-current");
      }
      btn.setAttribute("aria-label", `ステージ${stage.id}（挑戦可能）`);
    }

    const num = document.createElement("span");
    num.className = "stage-card-num tabular";
    num.textContent = `S${formatStageNum(stage.id)}`;
    btn.appendChild(num);

    if (!unlocked) {
      btn.appendChild(createLockIcon(14));
      const meta = document.createElement("span");
      meta.className = "stage-card-meta";
      meta.textContent = "未解放";
      btn.appendChild(meta);
    } else {
      const starsRow = document.createElement("span");
      starsRow.className = "stage-card-stars";
      const earned = record ? record.bestStars : 0;
      for (let i = 1; i <= 3; i += 1) {
        starsRow.appendChild(createStarIcon(i <= earned, 12));
      }
      btn.appendChild(starsRow);

      const meta = document.createElement("span");
      meta.className = "stage-card-meta tabular";
      meta.textContent = record ? `${record.bestMoves}手` : "未クリア";
      btn.appendChild(meta);

      btn.addEventListener("click", () => {
        loadStage(stage.id);
      });
    }

    dom.stageGrid.appendChild(btn);
  }
}

function showStageSelectView() {
  cancelAllAnimationsAndFx();
  prevVisibleScrewIds = null;
  viewState = cloneDisplayState(gameState);
  renderAll();
  closeModals();
  renderStageGrid();
  dom.playView.hidden = true;
  dom.stageSelectView.hidden = false;
  dom.btnBackPlay.focus();
}

function showPlayView() {
  dom.stageSelectView.hidden = true;
  dom.playView.hidden = false;
}

function bindEvents() {
  dom.btnOpenSelect.addEventListener("click", showStageSelectView);
  dom.btnBackPlay.addEventListener("click", showPlayView);
  dom.btnSymbols.addEventListener("click", handleToggleSymbols);
  dom.btnMute.addEventListener("click", handleToggleMute);
  dom.btnUndo.addEventListener("click", handleUndo);
  dom.btnHint.addEventListener("click", handleHint);
  dom.btnRestart.addEventListener("click", handleRestart);

  dom.btnNextStage.addEventListener("click", () => {
    if (currentStage.id < MAX_STAGE_ID) {
      loadStage(currentStage.id + 1);
    }
  });
  dom.btnRetryClear.addEventListener("click", handleRestart);
  dom.btnSelectClear.addEventListener("click", showStageSelectView);
  dom.btnUndoDeadlock.addEventListener("click", handleUndo);
  dom.btnRetryDeadlock.addEventListener("click", handleRestart);
}

bindEvents();
renderAll();
