import assert from "node:assert/strict";
import test from "node:test";
import {
  getPlateWorldPoint,
  getPlateWorldPolygons,
  isScrewCovered,
} from "../js/geometry.js";
import {
  FALLEN_Y,
  initPhysics,
  poseFromPivot,
  settlePhysics,
} from "../js/physics.js";

test("AC-07: 残りネジ2本以上の板は fixed を維持し動かない", () => {
  const plates = [
    { id: "p0", type: "roundedRect", x: 40, y: 60, w: 180, h: 100, r: 12, rotation: 0, z: 0 },
  ];
  const screws = [
    { id: "s0", plateId: "p0", x: 70, y: 110, color: 0 },
    { id: "s1", plateId: "p0", x: 180, y: 110, color: 0 },
    { id: "s2", plateId: "p0", x: 125, y: 90, color: 0 },
  ];
  const init = initPhysics(plates);
  const res = settlePhysics(plates, screws, ["s0", "s1"], init.poses, init.massProps);
  assert.equal(res.poses.p0.state, "fixed");
  assert.equal(res.poses.p0.tx, 0);
  assert.equal(res.poses.p0.ty, 0);
  assert.equal(res.poses.p0.angle, 0);
  assert.equal(res.steps, 0);
});

test("AC-08: 残り1本板は支点ピン誤差0.00pxでSVG +y方向へ回転し hanging になる", () => {
  const plates = [
    { id: "p0", type: "roundedRect", x: 80, y: 80, w: 200, h: 70, r: 10, rotation: 0, z: 0 },
  ];
  const pivot = { id: "s0", plateId: "p0", x: 105, y: 115, color: 0 };
  const screws = [pivot, { id: "s1", plateId: "p0", x: 255, y: 115, color: 0 }];

  const init = initPhysics(plates);
  const res = settlePhysics(plates, screws, ["s0"], init.poses, init.massProps, { recordFrames: true });

  assert.equal(res.poses.p0.state, "hanging");
  assert.ok(res.swungPlateIds.includes("p0"));
  assert.ok(res.poses.p0.angle > 0.5, `expected CW swing > 0.5 rad, got ${res.poses.p0.angle}`);

  const props = init.massProps.p0;
  const pivotAfter = getPlateWorldPoint(plates[0], pivot.x, pivot.y, res.poses.p0, {
    x: props.comX,
    y: props.comY,
  });
  const err = Math.hypot(pivotAfter.x - pivot.x, pivotAfter.y - pivot.y);
  assert.ok(err < 1e-6, `pivot error ${err} >= 1e-6`);

  const comAfter = getPlateWorldPoint(plates[0], props.comX, props.comY, res.poses.p0, {
    x: props.comX,
    y: props.comY,
  });
  assert.ok(comAfter.y > props.comY + 30, "COM should drop in SVG +y direction");
  assert.ok(Array.isArray(res.frames) && res.frames.length >= 2);
});

test("AC-08: 1本支点ぶら下がりが初期非重複の他板と衝突停止する", () => {
  const plates = [
    { id: "pend", type: "roundedRect", x: 80, y: 60, w: 180, h: 56, r: 8, rotation: 0, z: 1 },
    { id: "stop", type: "roundedRect", x: 130, y: 145, w: 160, h: 56, r: 8, rotation: 0, z: 0 },
  ];
  const pivot = { id: "s0", plateId: "pend", x: 105, y: 88, color: 0 };
  const screws = [
    pivot,
    { id: "s1", plateId: "pend", x: 235, y: 88, color: 0 },
    { id: "b0", plateId: "stop", x: 160, y: 173, color: 1 },
    { id: "b1", plateId: "stop", x: 260, y: 173, color: 1 },
  ];
  const init = initPhysics(plates);
  assert.equal(init.poses.pend.ignorePlateIds.length, 0);

  const res = settlePhysics(plates, screws, ["s0", "b0", "b1"], init.poses, init.massProps);
  assert.equal(res.poses.pend.state, "hanging");
  assert.ok(res.poses.pend.angle > 0.05 && res.poses.pend.angle < 1.1, `expected collision stop, got ${res.poses.pend.angle}`);

  const props = init.massProps.pend;
  const pivotAfter = getPlateWorldPoint(plates[0], pivot.x, pivot.y, res.poses.pend, {
    x: props.comX,
    y: props.comY,
  });
  assert.ok(Math.hypot(pivotAfter.x - pivot.x, pivotAfter.y - pivot.y) < 1e-6);
});

test("AC-09: 残り0本板が下方非重複プレートに着地・乗っかり（resting）する", () => {
  const plates = [
    { id: "top", type: "roundedRect", x: 100, y: 40, w: 140, h: 60, r: 8, rotation: 0, z: 1 },
    { id: "shelf", type: "roundedRect", x: 40, y: 200, w: 280, h: 70, r: 10, rotation: 0, z: 0 },
  ];
  const screws = [
    { id: "t0", plateId: "top", x: 130, y: 70, color: 0 },
    { id: "t1", plateId: "top", x: 210, y: 70, color: 0 },
    { id: "b0", plateId: "shelf", x: 80, y: 235, color: 1 },
    { id: "b1", plateId: "shelf", x: 280, y: 235, color: 1 },
  ];
  const init = initPhysics(plates);
  const res = settlePhysics(plates, screws, ["b0", "b1"], init.poses, init.massProps, { recordFrames: true });

  assert.equal(res.poses.top.state, "resting");
  assert.ok(res.droppedPlateIds.includes("top"));
  assert.ok(res.landedPlateIds.includes("top"));
  assert.deepEqual(res.poses.top.supportPlateIds, ["shelf"]);
  assert.ok(res.poses.top.ty > 85 && res.poses.top.ty < 120, `expected landing ty ~100, got ${res.poses.top.ty}`);
  assert.equal(res.poses.top.state === "free", false);
});

test("AC-09: 残り0本板が下端で傾き・滑りまたは落下消失（fallen）する", () => {
  // Off-center edge impact causes tilting / angular motion
  const tiltPlates = [
    { id: "top", type: "roundedRect", x: 130, y: 40, w: 150, h: 56, r: 8, rotation: 0, z: 1 },
    { id: "shelf", type: "roundedRect", x: 30, y: 180, w: 155, h: 60, r: 8, rotation: 0, z: 0 },
  ];
  const tiltScrews = [
    { id: "t0", plateId: "top", x: 160, y: 68, color: 0 },
    { id: "t1", plateId: "top", x: 240, y: 68, color: 0 },
    { id: "b0", plateId: "shelf", x: 60, y: 210, color: 1 },
    { id: "b1", plateId: "shelf", x: 150, y: 210, color: 1 },
  ];
  const tiltInit = initPhysics(tiltPlates);
  const tiltRes = settlePhysics(tiltPlates, tiltScrews, ["b0", "b1"], tiltInit.poses, tiltInit.massProps);
  assert.ok(
    Math.abs(tiltRes.poses.top.angle) > 0.05 || tiltRes.poses.top.state === "fallen",
    `expected tilt or slip-off, got state=${tiltRes.poses.top.state} angle=${tiltRes.poses.top.angle}`,
  );
  assert.notEqual(tiltRes.poses.top.state, "free");

  // Unobstructed plate falls out below FALLEN_Y
  const fallPlates = [
    { id: "solo", type: "roundedRect", x: 100, y: 120, w: 140, h: 60, r: 8, rotation: 0, z: 0 },
  ];
  const fallScrews = [
    { id: "s0", plateId: "solo", x: 130, y: 150, color: 0 },
    { id: "s1", plateId: "solo", x: 210, y: 150, color: 0 },
  ];
  const fallInit = initPhysics(fallPlates);
  const fallRes = settlePhysics(fallPlates, fallScrews, [], fallInit.poses, fallInit.massProps);
  assert.equal(fallRes.poses.solo.state, "fallen");
  assert.ok(fallRes.fallenPlateIds.includes("solo"));
  assert.ok(FALLEN_Y === 490);
});

test("AC-10: 支えプレートの回転・消失により resting 板が連鎖落下する", () => {
  const plates = [
    { id: "top", type: "roundedRect", x: 100, y: 40, w: 120, h: 52, r: 8, rotation: 0, z: 2 },
    { id: "mid", type: "roundedRect", x: 50, y: 160, w: 220, h: 56, r: 8, rotation: 0, z: 1 },
    { id: "low", type: "roundedRect", x: 40, y: 310, w: 260, h: 64, r: 8, rotation: 0, z: 0 },
  ];
  const screws = [
    { id: "t0", plateId: "top", x: 125, y: 66, color: 0 },
    { id: "t1", plateId: "top", x: 195, y: 66, color: 0 },
    { id: "m0", plateId: "mid", x: 80, y: 188, color: 1 },
    { id: "m1", plateId: "mid", x: 240, y: 188, color: 1 },
    { id: "l0", plateId: "low", x: 80, y: 342, color: 2 },
    { id: "l1", plateId: "low", x: 260, y: 342, color: 2 },
  ];

  const init = initPhysics(plates);
  const step1 = settlePhysics(plates, screws, ["m0", "m1", "l0", "l1"], init.poses, init.massProps);
  assert.equal(step1.poses.top.state, "resting");
  assert.deepEqual(step1.poses.top.supportPlateIds, ["mid"]);

  // Release m1 so mid transitions fixed -> hanging, waking top
  const step2 = settlePhysics(plates, screws, ["m0", "l0", "l1"], step1.poses, init.massProps);
  assert.equal(step2.poses.mid.state, "hanging");
  assert.ok(step2.chainDroppedPlateIds.includes("top"));
  assert.notEqual(step2.poses.top.state, "free");

  // Also test full drop of mid -> top lands on low
  const stepDropMid = settlePhysics(plates, screws, ["l0", "l1"], step1.poses, init.massProps);
  assert.ok(stepDropMid.chainDroppedPlateIds.includes("top"));
  assert.ok(
    stepDropMid.poses.top.state === "resting" || stepDropMid.poses.top.state === "fallen",
  );
  assert.ok(stepDropMid.poses.top.ty > step1.poses.top.ty + 20);
});

test("AC-11: ぶら下がり回転で下のネジが露出／新たに覆われる", () => {
  const plates = [
    { id: "back", type: "roundedRect", x: 40, y: 40, w: 280, h: 320, r: 10, rotation: 0, z: 0 },
    { id: "door", type: "roundedRect", x: 80, y: 80, w: 190, h: 64, r: 8, rotation: 0, z: 1 },
  ];
  const pivot = { id: "d0", plateId: "door", x: 105, y: 112, color: 0 };
  const hiddenRight = { id: "h0", plateId: "back", x: 240, y: 112, color: 1 };
  const belowPivot = { id: "h1", plateId: "back", x: 105, y: 240, color: 1 };
  const screws = [
    pivot,
    { id: "d1", plateId: "door", x: 245, y: 112, color: 0 },
    hiddenRight,
    belowPivot,
  ];
  const init = initPhysics(plates);

  assert.equal(isScrewCovered(hiddenRight, plates, init.poses), true);
  assert.equal(isScrewCovered(belowPivot, plates, init.poses), false);

  const res = settlePhysics(plates, screws, ["d0", "h0", "h1"], init.poses, init.massProps);
  assert.equal(res.poses.door.state, "hanging");
  assert.equal(isScrewCovered(hiddenRight, plates, res.poses), false);
  assert.equal(isScrewCovered(belowPivot, plates, res.poses), true);
});

test("AC-17 / AC-19: 初期重なり板は ignorePlateIds により非爆発、同一操作列は完全決定論的", () => {
  const plates = [
    { id: "a", type: "roundedRect", x: 60, y: 60, w: 180, h: 120, r: 10, rotation: 0, z: 0 },
    { id: "b", type: "roundedRect", x: 120, y: 80, w: 180, h: 120, r: 10, rotation: 0, z: 1 },
  ];
  const screws = [
    { id: "a0", plateId: "a", x: 90, y: 120, color: 0 },
    { id: "a1", plateId: "a", x: 150, y: 120, color: 0 },
    { id: "b0", plateId: "b", x: 180, y: 140, color: 1 },
    { id: "b1", plateId: "b", x: 260, y: 140, color: 1 },
  ];

  const initA = initPhysics(plates);
  const initB = initPhysics(plates);
  assert.ok(initA.poses.a.ignorePlateIds.includes("b"));
  assert.ok(initA.poses.b.ignorePlateIds.includes("a"));

  const resA = settlePhysics(plates, screws, ["a0", "b0", "b1"], initA.poses, initA.massProps, { recordFrames: true });
  const resB = settlePhysics(plates, screws, ["a0", "b0", "b1"], initB.poses, initB.massProps, { recordFrames: true });

  assert.deepEqual(resA, resB);
  assert.notEqual(resA.poses.a.state, "free");
  assert.notEqual(resA.poses.b.state, "free");

  // Validate poseFromPivot returns world polygons properly
  const swung = poseFromPivot(initA.massProps.a, { x: 90, y: 120 }, Math.PI / 4, initA.poses.a);
  const polys = getPlateWorldPolygons(plates[0], swung, initA.massProps.a);
  assert.equal(polys.length, 1);
  assert.equal(polys[0].length, 12);
});
