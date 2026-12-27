import assert from "node:assert/strict";
import test from "node:test";
import {
  calcStars,
  createInitialState,
  findTargetBoxIndex,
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

test("AC-01: 箱優先（同色2箱時は左優先）と状態不変性", () => {
  const stage = makeBasicStage();
  stage.boxQueue = [0, 0, 1];
  const initial = createInitialState(stage);
  assert.equal(findTargetBoxIndex(initial.boxes, 0), 0);

  const res = tapScrew(initial, "s0");
  assert.equal(initial.moves, 0);
  assert.equal(initial.remainingScrewIds.length, 6);
  assert.equal(res.state.moves, 1);
  assert.equal(res.state.bufferUsedCount, 0);
  assert.equal(res.events[0].type, "screwToBox");
  assert.equal(res.events[0].boxIndex, 0);
  assert.equal(res.events[0].slotIndex, 0);
});

test("AC-02: 空き穴移動（最左 null スロット格納）", () => {
  const stage = makeBasicStage();
  stage.boxQueue = [2, 3];
  const initial = createInitialState(stage);
  const res = tapScrew(initial, "s0");
  assert.equal(res.events[0].type, "screwToBuffer");
  assert.equal(res.events[0].bufferIndex, 0);
  assert.equal(res.state.bufferUsedCount, 1);
  assert.deepEqual(res.state.buffer[0], { screwId: "s0", color: 0 });
  assert.equal(res.state.buffer[1], null);
});

test("AC-03: 空き穴満杯時の拒否（状態・手数・history 不変）", () => {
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
  let state = createInitialState(stage);
  state.buffer = [
    { screwId: "x0", color: 2 },
    { screwId: "x1", color: 2 },
    { screwId: "x2", color: 2 },
    { screwId: "x3", color: 3 },
    { screwId: "x4", color: 3 },
  ];
  const beforeHistoryLen = state.history.length;
  const res = tapScrew(state, "s5");
  assert.equal(res.state, state);
  assert.equal(res.events.length, 1);
  assert.equal(res.events[0].type, "blocked");
  assert.equal(res.events[0].reason, "bufferFull");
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
  assert.equal(chainRes.state.queue.slice(0, 3).length, 2);
  assert.deepEqual(chainRes.state.queue, [4, 5]);
  assert.equal(chainRes.state.buffer.every((slot) => slot === null), true);
  assert.equal(chainRes.state.boxes[0].color, 2);
  assert.equal(chainRes.state.boxes[0].count, 2);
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

test("AC-07 / AC-09: 板の落下と覆い解除およびクリア判定・星評価", () => {
  const stage = makeBasicStage();
  const verify = verifySolution(stage);
  assert.equal(verify.ok, true);
  assert.equal(verify.moves, 6);
  assert.equal(verify.bufferUsedCount, 0);

  let state = createInitialState(stage);
  state = tapScrew(state, "s0").state;
  state = tapScrew(state, "s2").state;
  state = tapScrew(state, "s3").state;
  state = tapScrew(state, "s4").state;
  const fallRes = tapScrew(state, "s5");
  assert.ok(fallRes.events.some((ev) => ev.type === "plateFall" && ev.plateId === "p1"));
  assert.equal(fallRes.state.activePlateIds.includes("p1"), false);

  const clearRes = tapScrew(fallRes.state, "s1");
  assert.equal(clearRes.state.status, "clear");
  const clearEvent = clearRes.events.find((ev) => ev.type === "clear");
  assert.deepEqual(clearEvent, { type: "clear", moves: 6, bufferUsedCount: 0, stars: 3 });
  assert.equal(calcStars(0), 3);
  assert.equal(calcStars(1), 2);
  assert.equal(calcStars(3), 2);
  assert.equal(calcStars(4), 1);
});

test("AC-08: 詰み判定（成立・非成立）", () => {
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

test("AC-10 / AC-11: 無制限 Undo（落下後・連鎖後・詰み後）と restart", () => {
  const stage = makeBasicStage();
  const s0 = createInitialState(stage);
  assert.equal(undo(s0), null);

  const s1 = tapScrew(s0, "s0").state;
  const s2 = tapScrew(s1, "s2").state;
  const s3 = tapScrew(s2, "s3").state;
  const s4 = tapScrew(s3, "s4").state;
  const s5 = tapScrew(s4, "s5").state;

  const u4 = undo(s5);
  assert.deepEqual(u4.activePlateIds, s4.activePlateIds);
  assert.deepEqual(u4.boxes, s4.boxes);
  assert.deepEqual(u4.queue, s4.queue);
  assert.deepEqual(u4.remainingScrewIds, s4.remainingScrewIds);
  assert.equal(u4.moves, s4.moves);
  assert.equal(u4.bufferUsedCount, s4.bufferUsedCount);
  assert.equal(u4.status, s4.status);

  const u0 = undo(undo(undo(undo(u4))));
  assert.deepEqual(u0.remainingScrewIds, s0.remainingScrewIds);
  assert.deepEqual(u0.boxes, s0.boxes);
  assert.equal(u0.moves, 0);
  assert.equal(undo(u0), null);

  // 連鎖後 Undo の完全復元アサーション
  const chainStage = {
    id: 908,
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
    ],
    boxQueue: [0, 3, 1, 2],
  };
  let cState = createInitialState(chainStage);
  cState = tapScrew(cState, "b1").state;
  cState = tapScrew(cState, "b2").state;
  cState = tapScrew(cState, "b3").state;
  cState = tapScrew(cState, "c1").state;
  cState = tapScrew(cState, "a1").state;
  cState = tapScrew(cState, "a2").state;
  const beforeChain = cState;
  const afterChainRes = tapScrew(beforeChain, "a3");
  assert.ok(afterChainRes.events.some((ev) => ev.type === "bufferToBox"));
  const undoneChain = undo(afterChainRes.state);
  assert.deepEqual(undoneChain.activePlateIds, beforeChain.activePlateIds);
  assert.deepEqual(undoneChain.remainingScrewIds, beforeChain.remainingScrewIds);
  assert.deepEqual(undoneChain.boxes, beforeChain.boxes);
  assert.deepEqual(undoneChain.queue, beforeChain.queue);
  assert.deepEqual(undoneChain.buffer, beforeChain.buffer);
  assert.equal(undoneChain.moves, beforeChain.moves);
  assert.equal(undoneChain.bufferUsedCount, beforeChain.bufferUsedCount);
  assert.equal(undoneChain.status, "playing");

  // 詰み後 Undo の完全復元アサーション
  const deadStage = {
    id: 909,
    plates: [
      { id: "p0", type: "roundedRect", x: 20, y: 20, w: 320, h: 300, r: 12, rotation: 0, z: 0 },
    ],
    screws: [
      { id: "d0", plateId: "p0", x: 60, y: 60, color: 2 },
      { id: "d1", plateId: "p0", x: 110, y: 60, color: 2 },
      { id: "d2", plateId: "p0", x: 160, y: 60, color: 2 },
      { id: "d3", plateId: "p0", x: 210, y: 60, color: 3 },
      { id: "d4", plateId: "p0", x: 260, y: 60, color: 3 },
      { id: "d5", plateId: "p0", x: 60, y: 120, color: 3 },
    ],
    boxQueue: [0, 1],
  };
  let dState = createInitialState(deadStage);
  dState = tapScrew(dState, "d0").state;
  dState = tapScrew(dState, "d1").state;
  dState = tapScrew(dState, "d2").state;
  dState = tapScrew(dState, "d3").state;
  const beforeDead = dState;
  const afterDeadRes = tapScrew(beforeDead, "d4");
  assert.equal(afterDeadRes.state.status, "deadlock");
  const undoneDead = undo(afterDeadRes.state);
  assert.equal(undoneDead.status, "playing");
  assert.deepEqual(undoneDead.activePlateIds, beforeDead.activePlateIds);
  assert.deepEqual(undoneDead.remainingScrewIds, beforeDead.remainingScrewIds);
  assert.deepEqual(undoneDead.boxes, beforeDead.boxes);
  assert.deepEqual(undoneDead.queue, beforeDead.queue);
  assert.deepEqual(undoneDead.buffer, beforeDead.buffer);
  assert.equal(undoneDead.moves, beforeDead.moves);
  assert.equal(undoneDead.bufferUsedCount, beforeDead.bufferUsedCount);

  const reset = restart(stage);
  assert.deepEqual(reset.remainingScrewIds, s0.remainingScrewIds);
  assert.deepEqual(reset.buffer, [null, null, null, null, null]);
  assert.equal(reset.moves, 0);
  assert.equal(reset.bufferUsedCount, 0);
  assert.equal(reset.history.length, 0);
  assert.equal(reset.status, "playing");
});

test("AC-12: ヒント優先1（板落下優先→最少板→ID昇順）・優先2（空き穴行き）", () => {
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
  assert.ok(h1.reason.includes("板も外せます"));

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
  assert.ok(h2.reason.includes("空き穴"));
});

test("AC-13: logic/geometry が DOM 非依存で Node 実行可能", () => {
  assert.equal(typeof globalThis.document, "undefined");
  assert.equal(typeof globalThis.window, "undefined");
  assert.equal(typeof globalThis.localStorage, "undefined");
});
