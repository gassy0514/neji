import assert from "node:assert/strict";
import test from "node:test";
import { BUFFER_CAPACITY, validateStageGeometry } from "../js/geometry.js";
import { verifySolution } from "../js/logic.js";
import { GENERATOR_META, STAGES } from "../js/stages.js";

const BAND_RULES = {
  1: { minId: 1, maxId: 5, screws: [12, 15, 18], plates: [3, 4], colors: 3, minDepth: 2, minCov: 0.1, maxCov: 0.45, maxReady: 0.9, minDead: 0.0, maxDead: 0.1 },
  2: { minId: 6, maxId: 15, screws: [21, 24, 27], plates: [4, 5, 6], colors: 4, minDepth: 2, minCov: 0.15, maxCov: 0.5, maxReady: 0.75, minDead: 0.0, maxDead: 0.2 },
  3: { minId: 16, maxId: 25, screws: [30, 33, 36], plates: [6, 7], colors: 5, minDepth: 3, minCov: 0.2, maxCov: 0.55, maxReady: 0.65, minDead: 0.0, maxDead: 0.3 },
  4: { minId: 26, maxId: 35, screws: [36, 39, 42], plates: [7, 8, 9], colors: 6, minDepth: 3, minCov: 0.25, maxCov: 0.6, maxReady: 0.55, minDead: 0.04, maxDead: 0.5 },
  5: { minId: 36, maxId: 40, screws: [45], plates: [9, 10], colors: 7, minDepth: 4, minCov: 0.3, maxCov: 0.65, maxReady: 0.5, minDead: 0.04, maxDead: 0.6 },
};

test("AC-14: 全40ステージが解の一例で空き穴0回クリア可能", () => {
  assert.equal(STAGES.length, 40);
  for (const stage of STAGES) {
    const res = verifySolution(stage);
    assert.equal(res.ok, true, `stage ${stage.id}: ${res.error}`);
    assert.equal(res.bufferUsedCount, 0, `stage ${stage.id}: bufferUsedCount=${res.bufferUsedCount}`);
    assert.equal(res.moves, stage.screws.length, `stage ${stage.id}: moves mismatch`);
  }
});

test("AC-15: 5帯配分・色本数・隣接組異色・偏り制約・箱行列整合", () => {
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

test("AC-16: 全40ステージが幾何制約に完全適合", () => {
  for (const stage of STAGES) {
    const check = validateStageGeometry(stage);
    assert.equal(check.valid, true, `stage ${stage.id}: ${check.errors.join("; ")}`);
  }
});

test("AC-17: レイアウト型3系統分散・必須メタ情報・難易度閾値適合", () => {
  assert.equal("elapsedMs" in GENERATOR_META, false);
  const layoutCounts = {};

  for (const stage of STAGES) {
    const rule = BAND_RULES[stage.band];
    assert.equal(typeof stage.seed, "number");
    assert.equal(typeof stage.layoutType, "string");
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
    assert.ok(m.initialBoxReadyRatio <= rule.maxReady, `stage ${stage.id}: ready ${m.initialBoxReadyRatio}`);
    assert.ok(
      m.naiveDeadlockRate >= rule.minDead && m.naiveDeadlockRate <= rule.maxDead,
      `stage ${stage.id}: deadlock ${m.naiveDeadlockRate}`,
    );
  }

  for (const key of ["bars_weave", "frame_stack", "scattered_layers"]) {
    assert.ok((layoutCounts[key] ?? 0) >= 10, `layout ${key} count=${layoutCounts[key] ?? 0}`);
  }

  const shapeByLayout = {
    bars_weave: { roundedRect: 0, bar: 0, lShape: 0, total: 0 },
    frame_stack: { roundedRect: 0, bar: 0, lShape: 0, total: 0 },
    scattered_layers: { roundedRect: 0, bar: 0, lShape: 0, total: 0 },
  };
  for (const stage of STAGES) {
    const bucket = shapeByLayout[stage.layoutType];
    for (const plate of stage.plates) {
      bucket[plate.type] += 1;
      bucket.total += 1;
      if (stage.layoutType === "frame_stack" && plate.type === "bar") {
        assert.ok(
          plate.rotation === 0 || plate.rotation === 90,
          `stage ${stage.id}: frame_stack bar rotation=${plate.rotation}`,
        );
      }
    }
    if (stage.layoutType === "bars_weave") {
      const barCount = stage.plates.filter((p) => p.type === "bar").length;
      const lCount = stage.plates.filter((p) => p.type === "lShape").length;
      assert.ok(
        barCount / stage.plates.length >= 0.85,
        `stage ${stage.id}: bars_weave bar ratio ${barCount}/${stage.plates.length} < 0.85`,
      );
      assert.equal(lCount, 0, `stage ${stage.id}: bars_weave should not contain lShape`);
    }
  }

  assert.ok(shapeByLayout.bars_weave.bar / shapeByLayout.bars_weave.total >= 0.85);
  assert.ok(shapeByLayout.frame_stack.lShape / shapeByLayout.frame_stack.total >= 0.45);
  assert.ok(shapeByLayout.frame_stack.bar / shapeByLayout.frame_stack.total >= 0.1);
  assert.ok(shapeByLayout.scattered_layers.roundedRect / shapeByLayout.scattered_layers.total >= 0.2);
  assert.ok(shapeByLayout.scattered_layers.bar / shapeByLayout.scattered_layers.total >= 0.2);
  assert.ok(shapeByLayout.scattered_layers.lShape / shapeByLayout.scattered_layers.total >= 0.2);
});
