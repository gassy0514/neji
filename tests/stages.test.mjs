import assert from "node:assert/strict";
import test from "node:test";
import { BUFFER_CAPACITY, validateStageGeometry } from "../js/geometry.js";
import { verifySolution } from "../js/logic.js";
import { GENERATOR_META, STAGES } from "../js/stages.js";

const BAND_RULES = {
  1: {
    minId: 1,
    maxId: 5,
    screws: [12, 15, 18],
    plates: [3, 4],
    colors: 3,
    minDepth: 2,
    minCov: 0.06,
    maxCov: 0.45,
    maxReady: 0.95,
    minDead: 0.0,
    maxDead: 0.3,
    minSwing: 1,
    minLanding: 0,
    minSwingUncover: 0,
  },
  2: {
    minId: 6,
    maxId: 15,
    screws: [21, 24, 27],
    plates: [4, 5, 6],
    colors: 4,
    minDepth: 2,
    minCov: 0.1,
    maxCov: 0.5,
    maxReady: 0.8,
    minDead: 0.0,
    maxDead: 0.4,
    minSwing: 2,
    minLanding: 0,
    minSwingUncover: 1,
  },
  3: {
    minId: 16,
    maxId: 25,
    screws: [30, 33, 36],
    plates: [6, 7],
    colors: 5,
    minDepth: 2,
    minCov: 0.12,
    maxCov: 0.55,
    maxReady: 0.7,
    minDead: 0.0,
    maxDead: 0.55,
    minSwing: 3,
    minLanding: 0,
    minSwingUncover: 1,
  },
  4: {
    minId: 26,
    maxId: 35,
    screws: [36, 39, 42],
    plates: [7, 8, 9],
    colors: 6,
    minDepth: 3,
    minCov: 0.15,
    maxCov: 0.6,
    maxReady: 0.6,
    minDead: 0.04,
    maxDead: 0.75,
    minSwing: 4,
    minLanding: 1,
    minSwingUncover: 2,
  },
  5: {
    minId: 36,
    maxId: 40,
    screws: [45],
    plates: [9, 10],
    colors: 7,
    minDepth: 3,
    minCov: 0.18,
    maxCov: 0.65,
    maxReady: 0.55,
    minDead: 0.04,
    maxDead: 0.75,
    minSwing: 5,
    minLanding: 1,
    minSwingUncover: 2,
  },
};

test("AC-20: 全40ステージが物理込みで解の一例により空き穴0回クリア可能", () => {
  assert.equal(STAGES.length, 40);
  for (const stage of STAGES) {
    const res = verifySolution(stage);
    assert.equal(res.ok, true, `stage ${stage.id}: ${res.error}`);
    assert.equal(res.bufferUsedCount, 0, `stage ${stage.id}: bufferUsedCount=${res.bufferUsedCount}`);
    assert.equal(res.moves, stage.screws.length, `stage ${stage.id}: moves mismatch`);
  }
});

test("AC-21: 5帯配分・色本数・隣接組異色・偏り制約・箱行列整合", () => {
  for (const stage of STAGES) {
    const rule = BAND_RULES[stage.band];
    assert.ok(rule, `stage ${stage.id}: invalid band ${stage.band}`);
    assert.ok(stage.id >= rule.minId && stage.id <= rule.maxId, `stage ${stage.id}: band range`);
    assert.equal(stage.bufferSize, BUFFER_CAPACITY);
    assert.equal(stage.screws.length % 3, 0, `stage ${stage.id}: not multiple of 3`);
    assert.ok(rule.screws.includes(stage.screws.length), `stage ${stage.id}: screw count`);
    assert.ok(rule.plates.includes(stage.plates.length), `stage ${stage.id}: plate count`);
    assert.equal(stage.colorCount, rule.colors, `stage ${stage.id}: color count`);
    assert.equal(stage.boxQueue.length, stage.screws.length / 3);

    for (let i = 1; i < stage.boxQueue.length; i += 1) {
      assert.notEqual(
        stage.boxQueue[i],
        stage.boxQueue[i - 1],
        `stage ${stage.id}: adjacent duplicate boxQueue at ${i}`,
      );
    }

    const screwColorCounts = new Map();
    const boxColorCounts = new Map();
    for (const s of stage.screws) {
      screwColorCounts.set(s.color, (screwColorCounts.get(s.color) ?? 0) + 1);
    }
    for (const c of stage.boxQueue) {
      boxColorCounts.set(c, (boxColorCounts.get(c) ?? 0) + 1);
    }
    assert.equal(screwColorCounts.size, stage.colorCount, `stage ${stage.id}: unused color`);

    const groupCounts = [];
    for (let c = 0; c < stage.colorCount; c += 1) {
      const sc = screwColorCounts.get(c) ?? 0;
      const bc = boxColorCounts.get(c) ?? 0;
      assert.equal(sc % 3, 0, `stage ${stage.id}: color ${c} count not multiple of 3`);
      assert.equal(sc / 3, bc, `stage ${stage.id}: color ${c} boxQueue mismatch`);
      groupCounts.push(bc);
    }
    const maxG = Math.max(...groupCounts);
    const minG = Math.min(...groupCounts);
    assert.ok(maxG - minG <= 1, `stage ${stage.id}: color group skew ${maxG - minG}`);
  }
});

test("AC-22: 全40ステージが幾何制約に完全適合", () => {
  for (const stage of STAGES) {
    const check = validateStageGeometry(stage);
    assert.equal(check.valid, true, `stage ${stage.id}: ${check.errors.join("; ")}`);
  }
});

test("AC-23: 物理対応レイアウト型3系統分散・物理指標＆難易度閾値適合", () => {
  assert.equal("elapsedMs" in GENERATOR_META, false);
  assert.equal("generatedAt" in GENERATOR_META, false);
  assert.equal(GENERATOR_META.seed, 20261229);
  assert.equal(GENERATOR_META.trials, 25);

  const layoutCounts = {};

  for (const stage of STAGES) {
    const rule = BAND_RULES[stage.band];
    assert.equal(typeof stage.seed, "number");
    assert.ok(
      ["shelf_cascade", "pendulum_gate", "bars_weave"].includes(stage.layoutType),
      `stage ${stage.id}: invalid layoutType ${stage.layoutType}`,
    );
    assert.ok(stage.metrics);

    layoutCounts[stage.layoutType] = (layoutCounts[stage.layoutType] ?? 0) + 1;

    const m = stage.metrics;
    assert.equal(m.screwCount, stage.screws.length);
    assert.equal(m.plateCount, stage.plates.length);
    assert.equal(m.colorCount, stage.colorCount);
    assert.ok(m.maxOverlapDepth >= rule.minDepth, `stage ${stage.id}: depth ${m.maxOverlapDepth}`);
    assert.ok(
      m.initialCoveredRatio >= rule.minCov && m.initialCoveredRatio <= rule.maxCov,
      `stage ${stage.id}: covered ${m.initialCoveredRatio}`,
    );
    assert.ok(
      m.initialBoxReadyRatio <= rule.maxReady,
      `stage ${stage.id}: ready ${m.initialBoxReadyRatio}`,
    );
    assert.ok(
      m.naiveDeadlockRate >= rule.minDead && m.naiveDeadlockRate <= rule.maxDead,
      `stage ${stage.id}: deadlock ${m.naiveDeadlockRate}`,
    );
    assert.equal(typeof m.pivotSwingCount, "number");
    assert.equal(typeof m.plateLandingCount, "number");
    assert.equal(typeof m.swingUncoverCount, "number");
    assert.equal(typeof m.chainDropCount, "number");
    assert.ok(
      m.pivotSwingCount >= rule.minSwing,
      `stage ${stage.id}: pivotSwingCount ${m.pivotSwingCount} < ${rule.minSwing}`,
    );
    assert.ok(
      m.plateLandingCount >= rule.minLanding,
      `stage ${stage.id}: plateLandingCount ${m.plateLandingCount} < ${rule.minLanding}`,
    );
    assert.ok(
      m.swingUncoverCount >= rule.minSwingUncover,
      `stage ${stage.id}: swingUncoverCount ${m.swingUncoverCount} < ${rule.minSwingUncover}`,
    );
  }

  for (const key of ["shelf_cascade", "pendulum_gate", "bars_weave"]) {
    assert.ok((layoutCounts[key] ?? 0) >= 12, `layout ${key} count=${layoutCounts[key] ?? 0}`);
  }
});
