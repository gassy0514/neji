import assert from "node:assert/strict";
import test from "node:test";
import {
  calcStars,
  createInitialState,
  findTargetBoxIndex,
  getCoveredScrews,
  getFreeScrews,
  getHint,
  restart,
  tapScrew,
  undo,
  verifySolution,
} from "../js/logic.js";

function makeBasicStage() {
  return {
    id: 901,
    plates: [
      { id: "p0", type: "roundedRect", x: 20, y: 20, w: 200, h: 160, r: 12, rotation: 0, z: 0 },
      { id: "p1", type: "roundedRect", x: 120, y: 20, w: 200, h: 160, r: 12, rotation: 0, z: 1 },
    ],
    screws: [
      { id: "s0", plateId: "p0", x: 60, y: 80, color: 0 },
      { id: "s1", plateId: "p0", x: 150, y: 80, color: 1 },
      { id: "s2", plateId: "p1", x: 200, y: 80, color: 0 },
      { id: "s3", plateId: "p1", x: 260, y: 80, color: 0 },
      { id: "s4", plateId: "p1", x: 200, y: 140, color: 1 },
      { id: "s5", plateId: "p1", x: 260, y: 140, color: 1 },
    ],
    boxQueue: [0, 1],
    solution: ["s0", "s2", "s3", "s4", "s5", "s1"],
  };
}

test("AC-01: 箱優先（同色2箱時は左優先）・コンボ増加・状態不変性", () => {
  const stage = makeBasicStage();
  stage.boxQueue = [0, 0, 1];
  const initial = createInitialState(stage);
  assert.equal(findTargetBoxIndex(initial.boxes, 0), 0);

  const res = tapScrew(initial, "s0", { recordFrames: true });
  assert.equal(initial.moves, 0);
  assert.equal(initial.remainingScrewIds.length, 6);
  assert.equal(res.state.moves, 1);
  assert.equal(res.state.bufferUsedCount, 0);
  assert.equal(res.state.comboCount, 1);
  assert.equal(res.events[0].type, "screwToBox");
  assert.equal(res.events[0].boxIndex, 0);
  assert.equal(res.events[0].slotIndex, 0);
  assert.equal(res.events[0].comboCount, 1);
  assert.ok(Array.isArray(res.frames));
});

test("AC-02: 空き穴移動（最左 null スロット格納）とコンボリセット", () => {
  const stage = makeBasicStage();
  stage.boxQueue = [2, 3];
  const initial = createInitialState(stage);
  initial.comboCount = 3;
  const res = tapScrew(initial, "s0");
  assert.equal(res.events[0].type, "screwToBuffer");
  assert.equal(res.events[0].bufferIndex, 0);
  assert.equal(res.state.bufferUsedCount, 1);
  assert.equal(res.state.comboCount, 0);
  assert.deepEqual(res.state.buffer[0], { screwId: "s0", color: 0 });
  assert.equal(res.state.buffer[1], null);
});

test("AC-03: 空き穴満杯時の拒否（状態・物理ポーズ・手数・history 不変）", () => {
  const stage = {
    id: 902,
    plates: [
      { id: "p0", type: "roundedRect", x: 20, y: 20, w: 320, h: 300, r: 12, rotation: 0, z: 0 },
    ],
    screws: [
      { id: "s0", plateId: "p0", x: 60, y: 60, color: 2 },
      { id: "s1", plateId: "p0", x: 110, y: 60, color: 2 },
      { id: "s2", plateId: "p0", x: 160, y: 60, color: 2 },
      { id: "s3", plateId: "p0", x: 210, y: 60, color: 3 },
      { id: "s4", plateId: "p0", x: 260, y: 60, color: 3 },
      { id: "s5", plateId: "p0", x: 60, y: 120, color: 3 },
    ],
    boxQueue: [0, 1],
  };
  const state = createInitialState(stage);
  state.buffer = [
    { screwId: "x0", color: 2 },
    { screwId: "x1", color: 2 },
    { screwId: "x2", color: 2 },
    { screwId: "x3", color: 3 },
    { screwId: "x4", color: 3 },
  ];
  const beforePoses = structuredClone(state.platePoses);
  const beforeHistoryLen = state.history.length;
  const res = tapScrew(state, "s5");
  assert.equal(res.state, state);
  assert.equal(res.events.length, 1);
  assert.equal(res.events[0].type, "blocked");
  assert.equal(res.events[0].reason, "bufferFull");
  assert.deepEqual(res.frames, []);
  assert.deepEqual(res.state.platePoses, beforePoses);
  assert.equal(res.state.moves, 0);
  assert.equal(res.state.bufferUsedCount, 0);
  assert.equal(res.state.history.length, beforeHistoryLen);
});

test("AC-04: 覆われたネジの拒否", () => {
  const stage = makeBasicStage();
  const initial = createInitialState(stage);
  const res = tapScrew(initial, "s1");
  assert.equal(res.state, initial);
  assert.equal(res.events.length, 1);
  assert.equal(res.events[0].type, "blocked");
  assert.equal(res.events[0].reason, "covered");
  assert.ok(res.events[0].message.length > 0);
});

test("AC-05 / AC-06: 箱完成・補充・予告進行および単発/多段連鎖自動移動（左から順）", () => {
  const stage = {
    id: 903,
    plates: [
      { id: "p0", type: "roundedRect", x: 20, y: 20, w: 320, h: 300, r: 12, rotation: 0, z: 0 },
    ],
    screws: [
      { id: "a1", plateId: "p0", x: 60, y: 60, color: 0 },
      { id: "a2", plateId: "p0", x: 110, y: 60, color: 0 },
      { id: "a3", plateId: "p0", x: 160, y: 60, color: 0 },
      { id: "b1", plateId: "p0", x: 210, y: 60, color: 1 },
      { id: "b2", plateId: "p0", x: 260, y: 60, color: 1 },
      { id: "b3", plateId: "p0", x: 60, y: 120, color: 1 },
      { id: "c1", plateId: "p0", x: 110, y: 120, color: 2 },
      { id: "c2", plateId: "p0", x: 160, y: 120, color: 2 },
      { id: "c3", plateId: "p0", x: 210, y: 120, color: 2 },
    ],
    boxQueue: [0, 3, 1, 2, 4, 5],
  };

  let state = createInitialState(stage);
  state = tapScrew(state, "b1").state;
  state = tapScrew(state, "c1").state;
  state = tapScrew(state, "b2").state;
  state = tapScrew(state, "b3").state;
  state = tapScrew(state, "c2").state;
  state = tapScrew(state, "a1").state;
  state = tapScrew(state, "a2").state;
  const chainRes = tapScrew(state, "a3");

  const types = chainRes.events.map((ev) => ev.type);
  assert.deepEqual(types, [
    "screwToBox",
    "plateSwing",
    "boxComplete",
    "boxEnter",
    "bufferToBox",
    "bufferToBox",
    "bufferToBox",
    "boxComplete",
    "boxEnter",
    "bufferToBox",
    "bufferToBox",
  ]);

  const bufferMoves = chainRes.events.filter((ev) => ev.type === "bufferToBox");
  assert.deepEqual(
    bufferMoves.map((ev) => ev.screwId),
    ["b1", "b2", "b3", "c1", "c2"],
  );
  assert.deepEqual(chainRes.state.queue, [4, 5]);
  assert.equal(chainRes.state.buffer.every((slot) => slot === null), true);
  assert.equal(chainRes.state.boxes[0].color, 2);
  assert.equal(chainRes.state.boxes[0].count, 2);
  assert.equal(chainRes.state.comboCount, 8);
});

test("AC-06: 非左詰め（抜けた穴を null のまま保持し、新ネジは最左 null へ格納）", () => {
  const stage = {
    id: 904,
    plates: [
      { id: "p0", type: "roundedRect", x: 20, y: 20, w: 320, h: 300, r: 12, rotation: 0, z: 0 },
    ],
    screws: [
      { id: "b0", plateId: "p0", x: 60, y: 60, color: 1 },
      { id: "c0", plateId: "p0", x: 110, y: 60, color: 2 },
      { id: "a0", plateId: "p0", x: 160, y: 60, color: 0 },
      { id: "a1", plateId: "p0", x: 210, y: 60, color: 0 },
      { id: "a2", plateId: "p0", x: 260, y: 60, color: 0 },
      { id: "d0", plateId: "p0", x: 60, y: 120, color: 3 },
    ],
    boxQueue: [0, 4, 1],
  };

  let state = createInitialState(stage);
  state = tapScrew(state, "b0").state;
  state = tapScrew(state, "c0").state;
  state = tapScrew(state, "a0").state;
  state = tapScrew(state, "a1").state;
  state = tapScrew(state, "a2").state;
  assert.equal(state.buffer[0], null);
  assert.deepEqual(state.buffer[1], { screwId: "c0", color: 2 });

  const afterInsert = tapScrew(state, "d0");
  assert.equal(afterInsert.events[0].bufferIndex, 0);
  assert.deepEqual(afterInsert.state.buffer[0], { screwId: "d0", color: 3 });
  assert.deepEqual(afterInsert.state.buffer[1], { screwId: "c0", color: 2 });
});

test("AC-11 / AC-13: 物理ぶら下がり・落下・クリア判定・星評価", () => {
  const stage = makeBasicStage();
  const verify = verifySolution(stage);
  assert.equal(verify.ok, true);
  assert.equal(verify.moves, 6);
  assert.equal(verify.bufferUsedCount, 0);

  let state = createInitialState(stage);
  state = tapScrew(state, "s0").state;
  state = tapScrew(state, "s2").state;
  state = tapScrew(state, "s3").state;
  const swingRes = tapScrew(state, "s4");
  assert.equal(swingRes.state.platePoses.p1.state, "hanging");
  assert.ok(swingRes.events.some((ev) => ev.type === "plateSwing" && ev.plateId === "p1"));
  assert.equal(swingRes.state.lastPhysicsTag, "SWING");

  const fallRes = tapScrew(swingRes.state, "s5");
  assert.ok(fallRes.events.some((ev) => ev.type === "plateFall" && ev.plateId === "p1"));
  assert.equal(fallRes.state.activePlateIds.includes("p1"), false);
  assert.equal(fallRes.state.platePoses.p1.state, "fallen");

  const clearRes = tapScrew(fallRes.state, "s1");
  assert.equal(clearRes.state.status, "clear");
  const clearEvent = clearRes.events.find((ev) => ev.type === "clear");
  assert.deepEqual(clearEvent, { type: "clear", moves: 6, bufferUsedCount: 0, stars: 3 });
  assert.equal(calcStars(0), 3);
  assert.equal(calcStars(1), 2);
  assert.equal(calcStars(3), 2);
  assert.equal(calcStars(4), 1);
});

test("AC-12: 詰み判定（成立・非成立）", () => {
  const stageDeadlock = {
    id: 905,
    plates: [
      { id: "p0", type: "roundedRect", x: 20, y: 20, w: 320, h: 300, r: 12, rotation: 0, z: 0 },
    ],
    screws: [
      { id: "x0", plateId: "p0", x: 60, y: 60, color: 2 },
      { id: "x1", plateId: "p0", x: 110, y: 60, color: 2 },
      { id: "x2", plateId: "p0", x: 160, y: 60, color: 2 },
      { id: "x3", plateId: "p0", x: 210, y: 60, color: 3 },
      { id: "x4", plateId: "p0", x: 260, y: 60, color: 3 },
      { id: "x5", plateId: "p0", x: 60, y: 120, color: 3 },
    ],
    boxQueue: [0, 1],
  };

  let state = createInitialState(stageDeadlock);
  state = tapScrew(state, "x0").state;
  state = tapScrew(state, "x1").state;
  state = tapScrew(state, "x2").state;
  state = tapScrew(state, "x3").state;
  const deadRes = tapScrew(state, "x4");
  assert.equal(deadRes.state.status, "deadlock");
  assert.ok(deadRes.events.some((ev) => ev.type === "deadlock"));

  const stageAlive = structuredClone(stageDeadlock);
  stageAlive.screws[5].color = 0;
  let stateAlive = createInitialState(stageAlive);
  stateAlive = tapScrew(stateAlive, "x0").state;
  stateAlive = tapScrew(stateAlive, "x1").state;
  stateAlive = tapScrew(stateAlive, "x2").state;
  stateAlive = tapScrew(stateAlive, "x3").state;
  const aliveRes = tapScrew(stateAlive, "x4");
  assert.equal(aliveRes.state.status, "playing");
});

test("AC-14 / AC-15: 物理ポーズ・動的覆い・コンボ含む完全 Undo と restart", () => {
  const stage = {
    id: 910,
    plates: [
      { id: "back", type: "roundedRect", x: 40, y: 40, w: 280, h: 320, r: 10, rotation: 0, z: 0 },
      { id: "top", type: "roundedRect", x: 80, y: 60, w: 180, h: 64, r: 8, rotation: 0, z: 1 },
      { id: "shelf", type: "roundedRect", x: 50, y: 210, w: 250, h: 60, r: 8, rotation: 0, z: 2 },
    ],
    screws: [
      { id: "t0", plateId: "top", x: 105, y: 92, color: 0 },
      { id: "t1", plateId: "top", x: 235, y: 92, color: 0 },
      { id: "h0", plateId: "back", x: 225, y: 92, color: 1 },
      { id: "h1", plateId: "back", x: 100, y: 310, color: 1 },
      { id: "b0", plateId: "shelf", x: 85, y: 240, color: 2 },
      { id: "b1", plateId: "shelf", x: 265, y: 240, color: 2 },
    ],
    boxQueue: [0, 1, 2],
  };

  const s0 = createInitialState(stage);
  assert.equal(undo(s0), null);
  assert.ok(getCoveredScrews(s0).some((s) => s.id === "h0"));

  const s1 = tapScrew(s0, "t1").state;
  assert.equal(s1.platePoses.top.state, "hanging");
  assert.ok(s1.platePoses.top.angle > 0.2);
  assert.notEqual(s1.platePoses.top.state, "free");

  const s2 = tapScrew(s1, "t0").state;
  assert.equal(s2.platePoses.top.state, "resting");
  assert.deepEqual(s2.platePoses.top.supportPlateIds, ["shelf"]);
  assert.ok(getFreeScrews(s2).some((s) => s.id === "h0"));

  // Undo back to hanging state
  const u1 = undo(s2);
  assert.deepEqual(u1.platePoses, s1.platePoses);
  assert.equal(u1.platePoses.top.state, "hanging");
  assert.equal(u1.comboCount, s1.comboCount);
  assert.equal(u1.lastPhysicsTag, s1.lastPhysicsTag);

  // Undo back to initial fixed state
  const u0 = undo(u1);
  assert.deepEqual(u0.platePoses, s0.platePoses);
  assert.equal(u0.platePoses.top.state, "fixed");
  assert.equal(u0.comboCount, 0);
  assert.equal(u0.lastPhysicsTag, "");
  assert.ok(getCoveredScrews(u0).some((s) => s.id === "h0"));
  assert.equal(undo(u0), null);

  // Restart resets everything including physics poses
  const reset = restart(stage);
  assert.deepEqual(reset.platePoses, s0.platePoses);
  assert.equal(reset.moves, 0);
  assert.equal(reset.bufferUsedCount, 0);
  assert.equal(reset.comboCount, 0);
  assert.equal(reset.lastPhysicsTag, "");
  assert.equal(reset.history.length, 0);
});

test("AC-16: ヒント優先1（即落下→ぶら下がり→最少板→ID昇順）・優先2（空き穴行き）", () => {
  const stagePriority1 = {
    id: 906,
    plates: [
      { id: "p0", type: "roundedRect", x: 20, y: 20, w: 120, h: 120, r: 12, rotation: 0, z: 0 },
      { id: "p1", type: "roundedRect", x: 180, y: 20, w: 160, h: 160, r: 12, rotation: 0, z: 1 },
    ],
    screws: [
      { id: "s0", plateId: "p0", x: 60, y: 60, color: 0 },
      { id: "s1", plateId: "p1", x: 220, y: 60, color: 0 },
      { id: "s2", plateId: "p1", x: 280, y: 60, color: 0 },
    ],
    boxQueue: [0, 1],
  };
  const h1 = getHint(createInitialState(stagePriority1));
  assert.equal(h1.destination, "box");
  assert.equal(h1.screwId, "s0");
  assert.ok(h1.reason.includes("落下"));

  const stageSwingHint = {
    id: 911,
    plates: [
      { id: "p0", type: "roundedRect", x: 20, y: 20, w: 140, h: 120, r: 12, rotation: 0, z: 0 },
      { id: "p1", type: "roundedRect", x: 180, y: 20, w: 160, h: 160, r: 12, rotation: 0, z: 1 },
    ],
    screws: [
      { id: "a0", plateId: "p0", x: 50, y: 60, color: 0 },
      { id: "a1", plateId: "p0", x: 110, y: 60, color: 0 },
      { id: "b0", plateId: "p1", x: 210, y: 60, color: 0 },
      { id: "b1", plateId: "p1", x: 270, y: 60, color: 0 },
      { id: "b2", plateId: "p1", x: 240, y: 120, color: 0 },
    ],
    boxQueue: [0, 1],
  };
  const hSwing = getHint(createInitialState(stageSwingHint));
  assert.equal(hSwing.destination, "box");
  assert.equal(hSwing.screwId, "a0");
  assert.ok(hSwing.reason.includes("ぶら下が"));

  const stagePriority2 = {
    id: 907,
    plates: [
      { id: "p0", type: "roundedRect", x: 20, y: 20, w: 140, h: 140, r: 12, rotation: 0, z: 0 },
      { id: "p1", type: "roundedRect", x: 190, y: 20, w: 140, h: 140, r: 12, rotation: 0, z: 1 },
    ],
    screws: [
      { id: "s0", plateId: "p0", x: 60, y: 60, color: 2 },
      { id: "s1", plateId: "p0", x: 110, y: 60, color: 2 },
      { id: "s2", plateId: "p1", x: 230, y: 60, color: 3 },
      { id: "s3", plateId: "p1", x: 280, y: 60, color: 3 },
    ],
    boxQueue: [0, 1],
  };
  const h2 = getHint(createInitialState(stagePriority2));
  assert.equal(h2.destination, "buffer");
  assert.equal(h2.screwId, "s2");
  assert.ok(h2.reason.includes("空き穴行き"));
});

test("AC-17 / AC-18: logic/physics/geometry は DOM 非依存で決定論的", () => {
  assert.equal(typeof globalThis.document, "undefined");
  assert.equal(typeof globalThis.window, "undefined");
  assert.equal(typeof globalThis.localStorage, "undefined");

  const stage = makeBasicStage();
  const a1 = tapScrew(createInitialState(stage), "s2", { recordFrames: true });
  const b1 = tapScrew(createInitialState(stage), "s2", { recordFrames: true });
  assert.deepEqual(a1.events, b1.events);
  assert.deepEqual(a1.frames, b1.frames);
  assert.deepEqual(a1.state.platePoses, b1.state.platePoses);
});
