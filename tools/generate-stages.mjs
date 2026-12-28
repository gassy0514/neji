import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  BOARD_HEIGHT,
  BOARD_MARGIN,
  BOARD_WIDTH,
  BUFFER_CAPACITY,
  MIN_VISIBLE_RATIO,
  PLATE_SCREW_MAX,
  PLATE_SCREW_MIN,
  SCREW_EDGE_MARGIN,
  SCREW_MIN_DIST,
  getPlateVisibleRatio,
  isPlateInBoard,
  isPointInPlate,
  isScrewCovered,
  validateStageGeometry,
} from "../js/geometry.js";
import {
  createInitialState,
  findTargetBoxIndex,
  getFreeScrews,
  tapScrew,
  verifySolution,
} from "../js/logic.js";
import { initPhysics, settlePhysics } from "../js/physics.js";

const LAYOUT_TYPES = ["shelf_cascade", "pendulum_gate", "bars_weave"];
const MATERIALS = ["lightWood", "midWood", "darkWood", "metal", "slate"];
const L_VARIANTS = ["TL", "TR", "BL", "BR"];

const BAND_CONFIGS = [
  {
    band: 1,
    startId: 1,
    count: 5,
    screwOptions: [12, 15, 18],
    plateOptions: [3, 4],
    colorCount: 3,
    minDepth: 2,
    minCovered: 0.06,
    maxCovered: 0.45,
    maxReady: 0.95,
    minDead: 0.0,
    maxDead: 0.3,
    minSwing: 1,
    minLanding: 0,
    minSwingUncover: 0,
    maxTries: 600,
  },
  {
    band: 2,
    startId: 6,
    count: 10,
    screwOptions: [21, 24, 27],
    plateOptions: [4, 5, 6],
    colorCount: 4,
    minDepth: 2,
    minCovered: 0.1,
    maxCovered: 0.5,
    maxReady: 0.8,
    minDead: 0.0,
    maxDead: 0.4,
    minSwing: 2,
    minLanding: 0,
    minSwingUncover: 1,
    maxTries: 600,
  },
  {
    band: 3,
    startId: 16,
    count: 10,
    screwOptions: [30, 33, 36],
    plateOptions: [6, 7],
    colorCount: 5,
    minDepth: 2,
    minCovered: 0.12,
    maxCovered: 0.55,
    maxReady: 0.7,
    minDead: 0.0,
    maxDead: 0.55,
    minSwing: 3,
    minLanding: 0,
    minSwingUncover: 1,
    maxTries: 600,
  },
  {
    band: 4,
    startId: 26,
    count: 10,
    screwOptions: [36, 39, 42],
    plateOptions: [7, 8, 9],
    colorCount: 6,
    minDepth: 3,
    minCovered: 0.15,
    maxCovered: 0.6,
    maxReady: 0.6,
    minDead: 0.04,
    maxDead: 0.75,
    minSwing: 4,
    minLanding: 1,
    minSwingUncover: 2,
    maxTries: 600,
  },
  {
    band: 5,
    startId: 36,
    count: 5,
    screwOptions: [45],
    plateOptions: [9, 10],
    colorCount: 7,
    minDepth: 3,
    minCovered: 0.18,
    maxCovered: 0.65,
    maxReady: 0.55,
    minDead: 0.04,
    maxDead: 0.75,
    minSwing: 5,
    minLanding: 1,
    minSwingUncover: 2,
    maxTries: 600,
  },
];

function mulberry32(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

function round1(value) {
  return Math.round(value * 10) / 10;
}

function round2(value) {
  return Math.round(value * 100) / 100;
}

function round4(value) {
  return Math.round(value * 10000) / 10000;
}

function normalizeBarAngle(deg) {
  let angle = deg;
  for (let i = 0; i < 4; i += 1) {
    if (angle > 90) {
      angle -= 180;
    } else if (angle < -90) {
      angle += 180;
    } else {
      break;
    }
  }
  return Math.max(-90, Math.min(90, angle));
}

function parseArgs(argv) {
  const options = {
    seed: 20261229,
    out: "js/stages.js",
    trials: 25,
    band: "all",
    limit: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = argv[i + 1];
    if (arg === "--seed") {
      if (next === undefined || next === "") {
        throw new Error("--seed の値が指定されていません");
      }
      const val = Number(next);
      if (!Number.isInteger(val) || val < 0 || val > 0xffffffff) {
        throw new Error(`不正な --seed 値: ${next}`);
      }
      options.seed = val >>> 0;
      i += 1;
    } else if (arg === "--out") {
      if (next === undefined || next === "") {
        throw new Error("--out の値が指定されていません");
      }
      options.out = next;
      i += 1;
    } else if (arg === "--trials") {
      if (next === undefined || next === "") {
        throw new Error("--trials の値が指定されていません");
      }
      const val = Number(next);
      if (!Number.isInteger(val) || val < 1 || val > 1000) {
        throw new Error(`不正な --trials 値: ${next}`);
      }
      options.trials = val;
      i += 1;
    } else if (arg === "--band") {
      if (next === undefined || next === "") {
        throw new Error("--band の値が指定されていません");
      }
      if (next !== "all") {
        const val = Number(next);
        if (!Number.isInteger(val) || val < 1 || val > 5) {
          throw new Error(`不正な --band 値: ${next}`);
        }
        options.band = val;
      } else {
        options.band = "all";
      }
      i += 1;
    } else if (arg === "--limit") {
      if (next === undefined || next === "") {
        throw new Error("--limit の値が指定されていません");
      }
      const val = Number(next);
      if (!Number.isInteger(val) || val < 1 || val > 40) {
        throw new Error(`不正な --limit 値: ${next}`);
      }
      options.limit = val;
      i += 1;
    } else {
      throw new Error(`不明または不完全な引数: ${arg}`);
    }
  }

  return options;
}

function distributeScrews(rng, plateCount, totalScrews) {
  const counts = Array.from({ length: plateCount }, () => PLATE_SCREW_MIN);
  let remaining = totalScrews - plateCount * PLATE_SCREW_MIN;
  const maxIter = totalScrews * 6 + 20;
  for (let iter = 0; iter < maxIter && remaining > 0; iter += 1) {
    const idx = randInt(rng, 0, plateCount - 1);
    if (counts[idx] < PLATE_SCREW_MAX) {
      counts[idx] += 1;
      remaining -= 1;
    }
  }
  return counts;
}

function buildHexSlots(rng) {
  const minBound = BOARD_MARGIN + SCREW_EDGE_MARGIN + 0.5;
  const maxX = BOARD_WIDTH - minBound;
  const maxY = BOARD_HEIGHT - minBound;
  const dx = 45;
  const dy = 39;
  const shiftX = rng() * 8;
  const shiftY = rng() * 5;
  const slots = [];
  let row = 0;

  for (let y = minBound + shiftY; y <= maxY; y += dy) {
    const xOffset = row % 2 === 1 ? dx / 2 : 0;
    for (let x = minBound + xOffset + shiftX; x <= maxX; x += dx) {
      const px = round1(Math.max(minBound, Math.min(maxX, x + (rng() * 0.6 - 0.3))));
      const py = round1(Math.max(minBound, Math.min(maxY, y + (rng() * 0.6 - 0.3))));
      let tooClose = false;
      for (let i = 0; i < slots.length; i += 1) {
        const s = slots[i];
        if (Math.hypot(px - s.x, py - s.y) < SCREW_MIN_DIST + 0.1) {
          tooClose = true;
          break;
        }
      }
      if (!tooClose) {
        slots.push({ x: px, y: py });
      }
    }
    row += 1;
  }

  return slots;
}

function buildPlatePlan(rng, layoutType, screwCounts) {
  const plateCount = screwCounts.length;
  const sortedCounts = screwCounts.slice().sort((a, b) => b - a);
  const plan = [];

  if (layoutType === "shelf_cascade") {
    const shelfCount = plateCount >= 6 ? 2 : 1;
    const upperCount = plateCount - shelfCount;
    const upperBar = Math.max(0, Math.round(upperCount * 0.35));
    const upperL = Math.max(0, Math.round(upperCount * 0.25));
    const upperRect = Math.max(0, upperCount - upperBar - upperL);
    const upperTypes = [
      ...Array.from({ length: upperRect }, () => "roundedRect"),
      ...Array.from({ length: upperL }, () => "lShape"),
      ...Array.from({ length: upperBar }, () => "bar"),
    ];

    // Shelves get wide roundedRect plates
    for (let i = 0; i < shelfCount; i += 1) {
      plan.push({ plateType: "roundedRect", need: sortedCounts[i], role: "shelf" });
    }
    for (let i = 0; i < upperCount; i += 1) {
      plan.push({
        plateType: upperTypes[i] ?? "roundedRect",
        need: sortedCounts[shelfCount + i],
        role: "upper",
      });
    }
  } else if (layoutType === "pendulum_gate") {
    const barCount = Math.max(1, Math.round(plateCount * 0.55));
    const lShapeCount = Math.max(0, Math.round(plateCount * 0.25));
    const rectCount = Math.max(0, plateCount - barCount - lShapeCount);
    const types = [
      ...Array.from({ length: rectCount }, () => "roundedRect"),
      ...Array.from({ length: lShapeCount }, () => "lShape"),
      ...Array.from({ length: barCount }, () => "bar"),
    ];
    for (let i = 0; i < plateCount; i += 1) {
      plan.push({ plateType: types[i] ?? "bar", need: sortedCounts[i], role: "any" });
    }
  } else {
    // bars_weave
    const barCount = Math.max(1, Math.round(plateCount * 0.8));
    const rectCount = Math.max(0, plateCount - barCount);
    const types = [
      ...Array.from({ length: rectCount }, () => "roundedRect"),
      ...Array.from({ length: barCount }, () => "bar"),
    ];
    for (let i = 0; i < plateCount; i += 1) {
      plan.push({ plateType: types[i] ?? "bar", need: sortedCounts[i], role: "any" });
    }
  }

  for (let i = plan.length - 1; i > 0; i -= 1) {
    const j = randInt(rng, 0, i);
    const tmp = plan[i];
    plan[i] = plan[j];
    plan[j] = tmp;
  }

  return plan;
}

function makeBarCandidate(rng, anchor, freeSlots, need = 3) {
  const minThick = need >= 5 ? 60 : need === 4 ? 54 : 50;
  const thickness = randInt(rng, minThick, 72);
  const desiredDist = Math.min(250, Math.max(105, (need - 1) * 46));
  let target = null;
  if (freeSlots.length > 1) {
    const candidates = freeSlots.filter((s) => s !== anchor);
    if (candidates.length > 0) {
      const scored = candidates.map((s) => ({
        s,
        d: Math.hypot(s.x - anchor.x, s.y - anchor.y),
      }));
      scored.sort((a, b) => Math.abs(a.d - desiredDist) - Math.abs(b.d - desiredDist));
      target = scored[randInt(rng, 0, Math.min(6, scored.length - 1))].s;
    }
  }

  let cx = anchor.x;
  let cy = anchor.y;
  let rotation = 0;
  let length = Math.max(145, Math.min(340, randInt(rng, Math.floor(desiredDist + 62), 340)));

  if (target) {
    const dist = Math.hypot(target.x - anchor.x, target.y - anchor.y);
    cx = (anchor.x + target.x) / 2;
    cy = (anchor.y + target.y) / 2;
    const rawDeg = (Math.atan2(target.y - anchor.y, target.x - anchor.x) * 180) / Math.PI;
    rotation = round1(normalizeBarAngle(rawDeg));
    const minLenForNeed = Math.min(340, Math.max(145, (need - 1) * 45 + 50));
    length = Math.max(
      minLenForNeed,
      Math.min(340, round1(dist + thickness + randInt(rng, 12, 48))),
    );
  } else {
    rotation = round1(randInt(rng, -85, 85));
  }

  const plate = {
    type: "bar",
    cx: round1(cx),
    cy: round1(cy),
    length: round1(length),
    thickness: round1(thickness),
    rotation,
  };

  if (isPlateInBoard(plate, BOARD_MARGIN)) {
    return plate;
  }

  for (let shrink = 0; shrink < 5; shrink += 1) {
    const nextLength = plate.length - 20;
    if (nextLength < 140) {
      break;
    }
    plate.length = round1(nextLength);
    if (isPlateInBoard(plate, BOARD_MARGIN)) {
      return plate;
    }
  }

  return null;
}

function makeShelfCandidate(rng, anchor) {
  const w = randInt(rng, 210, 320);
  const h = randInt(rng, 56, 74);
  const minY = Math.floor(BOARD_HEIGHT * 0.58);
  const maxY = BOARD_HEIGHT - BOARD_MARGIN - h;
  const x = Math.max(
    BOARD_MARGIN,
    Math.min(BOARD_WIDTH - BOARD_MARGIN - w, anchor.x - w / 2 + randInt(rng, -35, 35)),
  );
  const y = Math.max(minY, Math.min(maxY, anchor.y - h / 2));
  const plate = {
    type: "roundedRect",
    x: round1(x),
    y: round1(y),
    w: round1(w),
    h: round1(h),
    r: 10,
    rotation: 0,
  };
  return isPlateInBoard(plate, BOARD_MARGIN) ? plate : null;
}

function makeRoundedRectCandidate(rng, anchor, isUpper = false) {
  const w = randInt(rng, 120, 220);
  const h = isUpper ? randInt(rng, 68, 125) : randInt(rng, 88, 185);
  const ox = randInt(rng, -Math.floor(w * 0.3), Math.floor(w * 0.3));
  const oy = randInt(rng, -Math.floor(h * 0.3), Math.floor(h * 0.3));
  const maxAllowedY = isUpper
    ? Math.max(BOARD_MARGIN, Math.floor(BOARD_HEIGHT * 0.62) - h)
    : BOARD_HEIGHT - BOARD_MARGIN - h;
  const x = Math.max(
    BOARD_MARGIN,
    Math.min(BOARD_WIDTH - BOARD_MARGIN - w, anchor.x - w / 2 + ox),
  );
  const y = Math.max(BOARD_MARGIN, Math.min(maxAllowedY, anchor.y - h / 2 + oy));
  const plate = {
    type: "roundedRect",
    x: round1(x),
    y: round1(y),
    w: round1(w),
    h: round1(h),
    r: 12,
    rotation: 0,
  };
  return isPlateInBoard(plate, BOARD_MARGIN) ? plate : null;
}

function makeLShapeCandidate(rng, anchor, variantIndex, isUpper = false) {
  const w = randInt(rng, 140, 240);
  const h = randInt(rng, 130, 230);
  const arm = randInt(rng, 52, 74);
  const variant = L_VARIANTS[variantIndex % 4];
  const ox = randInt(rng, -40, 40);
  const oy = randInt(rng, -40, 40);
  const maxAllowedY = isUpper
    ? Math.max(BOARD_MARGIN, Math.floor(BOARD_HEIGHT * 0.72) - h)
    : BOARD_HEIGHT - BOARD_MARGIN - h;
  const x = Math.max(
    BOARD_MARGIN,
    Math.min(BOARD_WIDTH - BOARD_MARGIN - w, anchor.x - w / 2 + ox),
  );
  const y = Math.max(BOARD_MARGIN, Math.min(maxAllowedY, anchor.y - h / 2 + oy));
  const plate = {
    type: "lShape",
    x: round1(x),
    y: round1(y),
    w: round1(w),
    h: round1(h),
    arm: round1(arm),
    variant,
    rotation: 0,
  };
  return isPlateInBoard(plate, BOARD_MARGIN) ? plate : null;
}

function selectSlotsForPlate(rng, matchingSlots, need, placedScrews) {
  if (placedScrews.length === 0 || rng() >= 0.72) {
    const pool = matchingSlots.slice();
    const chosen = [];
    for (let i = 0; i < need; i += 1) {
      const idx = randInt(rng, 0, pool.length - 1);
      chosen.push(pool[idx]);
      pool.splice(idx, 1);
    }
    return chosen;
  }

  let sumX = 0;
  let sumY = 0;
  for (let i = 0; i < placedScrews.length; i += 1) {
    sumX += placedScrews[i].x;
    sumY += placedScrews[i].y;
  }
  const cx = sumX / placedScrews.length;
  const cy = sumY / placedScrews.length;

  const ranked = matchingSlots
    .map((slot) => ({
      slot,
      score: Math.hypot(slot.x - cx, slot.y - cy) + rng() * 65,
    }))
    .sort((a, b) => a.score - b.score);

  return ranked.slice(0, need).map((item) => item.slot);
}

function assignColorSequence(rng, groupCount, colorCount) {
  const base = Math.floor(groupCount / colorCount);
  const extra = groupCount % colorCount;
  const colorOrder = Array.from({ length: colorCount }, (_, idx) => idx);
  for (let i = colorOrder.length - 1; i > 0; i -= 1) {
    const j = randInt(rng, 0, i);
    const tmp = colorOrder[i];
    colorOrder[i] = colorOrder[j];
    colorOrder[j] = tmp;
  }
  const countsTemplate = Array.from({ length: colorCount }, () => base);
  for (let i = 0; i < extra; i += 1) {
    countsTemplate[colorOrder[i]] += 1;
  }

  for (let attempt = 0; attempt < 30; attempt += 1) {
    const counts = countsTemplate.slice();
    const seq = [];
    let failed = false;

    for (let step = 0; step < groupCount; step += 1) {
      const prev = step > 0 ? seq[step - 1] : -1;
      const options = [];
      for (let c = 0; c < colorCount; c += 1) {
        if (counts[c] > 0 && c !== prev) {
          options.push(c);
        }
      }
      if (options.length === 0) {
        failed = true;
        break;
      }

      let maxRem = -1;
      for (let i = 0; i < options.length; i += 1) {
        if (counts[options[i]] > maxRem) {
          maxRem = counts[options[i]];
        }
      }
      const bestOptions = options.filter((c) => counts[c] >= maxRem - 1);
      const chosen = pick(rng, bestOptions);
      seq.push(chosen);
      counts[chosen] -= 1;
    }

    if (!failed) {
      return seq;
    }
  }

  return null;
}

function buildSolutionOrderWithPhysics(rng, plates, screws) {
  const init = initPhysics(plates);
  let curPoses = init.poses;
  const massProps = init.massProps;
  const remaining = new Map(screws.map((s) => [s.id, s]));

  let pivotSwingCount = 0;
  let plateLandingCount = 0;
  let swingUncoverCount = 0;
  let chainDropCount = 0;
  const order = [];

  for (let step = 0; step < screws.length; step += 1) {
    const activePlates = plates.filter((p) => curPoses[p.id]?.state !== "fallen");
    const coveredBefore = new Set();
    const free = [];
    for (const s of remaining.values()) {
      if (isScrewCovered(s, activePlates, curPoses)) {
        coveredBefore.add(s.id);
      } else {
        free.push(s);
      }
    }
    if (free.length === 0) {
      return null;
    }

    const chosen = pick(rng, free);
    order.push(chosen.id);
    remaining.delete(chosen.id);

    const remainingIds = Array.from(remaining.keys());
    const phys = settlePhysics(plates, screws, remainingIds, curPoses, massProps, {
      recordFrames: false,
    });
    curPoses = phys.poses;

    pivotSwingCount += phys.swungPlateIds.length;
    plateLandingCount += phys.landedPlateIds.length;
    chainDropCount += phys.chainDroppedPlateIds.length;

    if (phys.swungPlateIds.length > 0 && coveredBefore.size > 0) {
      const nextActivePlates = plates.filter((p) => curPoses[p.id]?.state !== "fallen");
      for (const sId of coveredBefore) {
        if (!remaining.has(sId)) {
          continue;
        }
        const s = remaining.get(sId);
        if (!isScrewCovered(s, nextActivePlates, curPoses)) {
          swingUncoverCount += 1;
        }
      }
    }
  }

  return {
    order,
    pivotSwingCount,
    plateLandingCount,
    swingUncoverCount,
    chainDropCount,
  };
}

function calcMaxOverlapDepth(plates) {
  let maxDepth = 0;
  for (let y = BOARD_MARGIN; y <= BOARD_HEIGHT - BOARD_MARGIN; y += 20) {
    for (let x = BOARD_MARGIN; x <= BOARD_WIDTH - BOARD_MARGIN; x += 20) {
      let depth = 0;
      for (let i = 0; i < plates.length; i += 1) {
        if (isPointInPlate(plates[i], x, y, 0)) {
          depth += 1;
        }
      }
      if (depth > maxDepth) {
        maxDepth = depth;
      }
    }
  }
  return maxDepth;
}

function simulateNaiveStrategy(stage, trials, simSeed) {
  const rng = mulberry32(simSeed >>> 0);
  let deadlocks = 0;
  const bufferUsages = [];
  const maxSteps = stage.screws.length + 2;

  for (let t = 0; t < trials; t += 1) {
    let state = createInitialState(stage);
    for (let step = 0; step < maxSteps; step += 1) {
      if (state.status !== "playing") {
        break;
      }
      const free = getFreeScrews(state);
      const matching = free.filter((s) => findTargetBoxIndex(state.boxes, s.color) !== -1);
      if (matching.length > 0) {
        const chosen = pick(rng, matching);
        state = tapScrew(state, chosen.id).state;
        continue;
      }
      if (state.buffer.some((slot) => slot === null) && free.length > 0) {
        const chosen = pick(rng, free);
        state = tapScrew(state, chosen.id).state;
        continue;
      }
      break;
    }

    if (state.status !== "clear") {
      deadlocks += 1;
    }
    bufferUsages.push(state.bufferUsedCount);
  }

  bufferUsages.sort((a, b) => a - b);
  const mid = Math.floor(bufferUsages.length / 2);
  const median =
    bufferUsages.length % 2 === 1
      ? bufferUsages[mid]
      : (bufferUsages[mid - 1] + bufferUsages[mid]) / 2;
  const mean = bufferUsages.reduce((acc, v) => acc + v, 0) / bufferUsages.length;

  return {
    naiveTrials: trials,
    naiveDeadlockRate: round4(deadlocks / trials),
    naiveBufferMin: bufferUsages[0],
    naiveBufferMedian: round2(median),
    naiveBufferMax: bufferUsages[bufferUsages.length - 1],
    naiveBufferMean: round2(mean),
  };
}

function tryBuildCandidate(bandConfig, stageId, layoutType, stageSeed, trials) {
  const rng = mulberry32(stageSeed);
  const totalScrews = pick(rng, bandConfig.screwOptions);
  const validPlateCounts = bandConfig.plateOptions.filter(
    (p) => p * PLATE_SCREW_MIN <= totalScrews && p * PLATE_SCREW_MAX >= totalScrews,
  );
  if (validPlateCounts.length === 0) {
    return { candidate: null, reason: "plateRange" };
  }
  const plateCount = pick(rng, validPlateCounts);

  const screwCounts = distributeScrews(rng, plateCount, totalScrews);
  const platePlan = buildPlatePlan(rng, layoutType, screwCounts);
  const slots = buildHexSlots(rng);
  if (slots.length < totalScrews) {
    return { candidate: null, reason: "insufficientSlots" };
  }

  const usedSlotIndices = new Set();
  const plates = [];
  const screws = [];
  let nextScrewIdx = 0;

  for (let pi = 0; pi < plateCount; pi += 1) {
    const { plateType, need, role } = platePlan[pi];
    const freeSlots = slots.filter((_, idx) => !usedSlotIndices.has(idx));
    if (freeSlots.length < need) {
      return { candidate: null, reason: "slotsExhausted" };
    }

    let anchorPool = freeSlots;
    if (role === "shelf") {
      const lowSlots = freeSlots.filter((s) => s.y >= BOARD_HEIGHT * 0.6);
      if (lowSlots.length >= need) {
        anchorPool = lowSlots;
      }
    } else if (role === "upper") {
      const highSlots = freeSlots.filter((s) => s.y <= BOARD_HEIGHT * 0.56);
      if (highSlots.length >= need) {
        anchorPool = highSlots;
      }
    }

    let chosenPlate = null;
    let chosenSlots = null;

    for (let attempt = 0; attempt < 40; attempt += 1) {
      const anchor = pick(rng, anchorPool);
      let geom = null;

      if (role === "shelf") {
        geom = makeShelfCandidate(rng, anchor);
      } else if (plateType === "bar") {
        geom = makeBarCandidate(rng, anchor, freeSlots, need);
      } else if (plateType === "roundedRect") {
        geom = makeRoundedRectCandidate(rng, anchor, role === "upper");
      } else {
        geom = makeLShapeCandidate(rng, anchor, pi + attempt, role === "upper");
      }

      if (!geom) {
        continue;
      }

      const matching = freeSlots.filter((slot) =>
        isPointInPlate(geom, slot.x, slot.y, SCREW_EDGE_MARGIN),
      );
      if (matching.length < need) {
        continue;
      }

      chosenPlate = {
        id: `p${pi}`,
        ...geom,
        z: pi,
        material: MATERIALS[(pi + randInt(rng, 0, MATERIALS.length - 1)) % MATERIALS.length],
      };
      chosenSlots = selectSlotsForPlate(rng, matching, need, screws);
      break;
    }

    if (!chosenPlate || !chosenSlots) {
      return { candidate: null, reason: "platePlaceFail" };
    }

    plates.push(chosenPlate);
    for (const slot of chosenSlots) {
      const slotIdx = slots.indexOf(slot);
      usedSlotIndices.add(slotIdx);
      screws.push({
        id: `s${nextScrewIdx}`,
        plateId: chosenPlate.id,
        x: slot.x,
        y: slot.y,
        color: 0,
      });
      nextScrewIdx += 1;
    }
  }

  for (let i = 0; i < plates.length; i += 1) {
    const plate = plates[i];
    const above = plates.filter((other) => other.z > plate.z);
    if (getPlateVisibleRatio(plate, above, 10) < MIN_VISIBLE_RATIO) {
      return { candidate: null, reason: "hiddenPlate" };
    }
  }

  const maxOverlapDepth = calcMaxOverlapDepth(plates);
  if (maxOverlapDepth < bandConfig.minDepth) {
    return { candidate: null, reason: "filterDepth" };
  }

  let coveredCount = 0;
  let freeCount = 0;
  for (const s of screws) {
    if (isScrewCovered(s, plates)) {
      coveredCount += 1;
    } else {
      freeCount += 1;
    }
  }
  const initialCoveredRatio = round4(coveredCount / totalScrews);
  if (initialCoveredRatio < bandConfig.minCovered || initialCoveredRatio > bandConfig.maxCovered) {
    return { candidate: null, reason: "filterCovered" };
  }

  const solved = buildSolutionOrderWithPhysics(rng, plates, screws);
  if (!solved) {
    return { candidate: null, reason: "noSolution" };
  }
  if (solved.pivotSwingCount < bandConfig.minSwing) {
    return { candidate: null, reason: "filterSwing" };
  }
  if (solved.plateLandingCount < bandConfig.minLanding) {
    return { candidate: null, reason: "filterLanding" };
  }
  if (solved.swingUncoverCount < bandConfig.minSwingUncover) {
    return { candidate: null, reason: "filterSwingUncover" };
  }

  const groupCount = totalScrews / 3;
  const colorSeq = assignColorSequence(rng, groupCount, bandConfig.colorCount);
  if (!colorSeq) {
    return { candidate: null, reason: "colorAssign" };
  }

  const screwById = new Map(screws.map((s) => [s.id, s]));
  for (let i = 0; i < solved.order.length; i += 1) {
    screwById.get(solved.order[i]).color = colorSeq[Math.floor(i / 3)];
  }

  const initialBoxes = [colorSeq[0], colorSeq[1]];
  let readyCount = 0;
  for (const s of screws) {
    if (!isScrewCovered(s, plates) && initialBoxes.includes(s.color)) {
      readyCount += 1;
    }
  }
  const initialBoxReadyRatio = freeCount > 0 ? round4(readyCount / freeCount) : 0;
  if (initialBoxReadyRatio > bandConfig.maxReady) {
    return { candidate: null, reason: "filterReady" };
  }

  const stage = {
    id: stageId,
    band: bandConfig.band,
    layoutType,
    seed: stageSeed >>> 0,
    colorCount: bandConfig.colorCount,
    bufferSize: BUFFER_CAPACITY,
    plates,
    screws,
    boxQueue: colorSeq,
    solution: solved.order,
    metrics: {
      screwCount: totalScrews,
      plateCount,
      colorCount: bandConfig.colorCount,
      maxOverlapDepth,
      initialCoveredRatio,
      initialBoxReadyRatio,
      naiveTrials: trials,
      naiveDeadlockRate: 0,
      naiveBufferMin: 0,
      naiveBufferMedian: 0,
      naiveBufferMax: 0,
      naiveBufferMean: 0,
      pivotSwingCount: solved.pivotSwingCount,
      plateLandingCount: solved.plateLandingCount,
      swingUncoverCount: solved.swingUncoverCount,
      chainDropCount: solved.chainDropCount,
    },
  };

  const geomCheck = validateStageGeometry(stage);
  if (!geomCheck.valid) {
    return { candidate: null, reason: "geometryInvalid" };
  }

  const sim = simulateNaiveStrategy(stage, trials, (stageSeed ^ 0x5a5a5a5a) >>> 0);
  stage.metrics = {
    ...stage.metrics,
    ...sim,
  };

  if (sim.naiveDeadlockRate < bandConfig.minDead || sim.naiveDeadlockRate > bandConfig.maxDead) {
    return { candidate: null, reason: "filterDeadlock" };
  }

  const verify = verifySolution(stage);
  if (!verify.ok || verify.bufferUsedCount !== 0) {
    return { candidate: null, reason: "verifyFailed" };
  }

  return { candidate: stage, reason: "ok" };
}

function summarizeValues(values) {
  if (values.length === 0) {
    return { min: 0, med: 0, max: 0 };
  }
  const sorted = values.slice().sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const med = sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  return {
    min: sorted[0],
    med: round4(med),
    max: sorted[sorted.length - 1],
  };
}

function formatStagesModule(meta, stages) {
  const metaJson = JSON.stringify(meta, null, 2);
  const stagesJson = JSON.stringify(stages, null, 2);
  return `export const GENERATOR_META = ${metaJson};\n\nexport const STAGES = ${stagesJson};\n`;
}

function main() {
  const startMs = Date.now();
  const options = parseArgs(process.argv.slice(2));
  const selectedBands =
    options.band === "all"
      ? BAND_CONFIGS
      : BAND_CONFIGS.filter((cfg) => cfg.band === options.band);

  const stages = [];
  let totalTries = 0;
  const bandReports = [];

  for (const cfg of selectedBands) {
    const bandIndex = cfg.band - 1;
    const targetCount = options.limit !== null ? Math.min(cfg.count, options.limit) : cfg.count;
    let accepted = 0;
    let bandTries = 0;
    const rejectCounts = {};
    const bandStages = [];

    for (let tryIndex = 0; tryIndex < cfg.maxTries && accepted < targetCount; tryIndex += 1) {
      bandTries += 1;
      totalTries += 1;
      const layoutType = LAYOUT_TYPES[(accepted + bandIndex) % LAYOUT_TYPES.length];
      const stageSeed = (options.seed + cfg.band * 100000 + tryIndex * 31) >>> 0;
      const stageId = cfg.startId + accepted;

      const result = tryBuildCandidate(cfg, stageId, layoutType, stageSeed, options.trials);
      if (result.candidate) {
        bandStages.push(result.candidate);
        stages.push(result.candidate);
        accepted += 1;
      } else {
        rejectCounts[result.reason] = (rejectCounts[result.reason] ?? 0) + 1;
      }
    }

    if (accepted < targetCount) {
      process.stderr.write(
        `エラー: 帯${cfg.band} が目標 ${targetCount} 面に到達しませんでした（成功 ${accepted} 面 / 試行 ${bandTries} 回）。\n`,
      );
      process.stderr.write(`棄却内訳: ${JSON.stringify(rejectCounts)}\n`);
      process.exit(1);
    }

    bandReports.push({
      band: cfg.band,
      count: accepted,
      tries: bandTries,
      screws: summarizeValues(bandStages.map((s) => s.metrics.screwCount)),
      covered: summarizeValues(bandStages.map((s) => s.metrics.initialCoveredRatio)),
      deadlock: summarizeValues(bandStages.map((s) => s.metrics.naiveDeadlockRate)),
      swing: summarizeValues(bandStages.map((s) => s.metrics.pivotSwingCount)),
      landing: summarizeValues(bandStages.map((s) => s.metrics.plateLandingCount)),
      swingUncover: summarizeValues(bandStages.map((s) => s.metrics.swingUncoverCount)),
      chainDrop: summarizeValues(bandStages.map((s) => s.metrics.chainDropCount)),
    });
  }

  const meta = {
    seed: options.seed,
    trials: options.trials,
    band: options.band,
    limit: options.limit,
    totalTries,
  };

  const outPath = path.resolve(process.cwd(), options.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, formatStagesModule(meta, stages), "utf8");

  const elapsedMs = Date.now() - startMs;
  const layoutDist = {};
  for (const s of stages) {
    layoutDist[s.layoutType] = (layoutDist[s.layoutType] ?? 0) + 1;
  }

  process.stdout.write(
    `生成完了: ${stages.length}面 / 総試行 ${totalTries}回 / 所要 ${elapsedMs}ms / 出力先 ${options.out}\n`,
  );
  process.stdout.write(`レイアウト型分布: ${JSON.stringify(layoutDist)}\n`);
  for (const r of bandReports) {
    process.stdout.write(
      `帯${r.band} (${r.count}面, ${r.tries}試行): ` +
        `ネジ数 ${r.screws.min}/${r.screws.med}/${r.screws.max}, ` +
        `覆われ割合 ${r.covered.min}/${r.covered.med}/${r.covered.max}, ` +
        `詰み率 ${r.deadlock.min}/${r.deadlock.med}/${r.deadlock.max}, ` +
        `swing ${r.swing.min}/${r.swing.med}/${r.swing.max}, ` +
        `landing ${r.landing.min}/${r.landing.med}/${r.landing.max}, ` +
        `swingUncover ${r.swingUncover.min}/${r.swingUncover.med}/${r.swingUncover.max}, ` +
        `chainDrop ${r.chainDrop.min}/${r.chainDrop.med}/${r.chainDrop.max}\n`,
    );
  }
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(currentFile)) {
  main();
}
