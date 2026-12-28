import assert from "node:assert/strict";
import test from "node:test";
import {
  BOARD_MARGIN,
  MIN_VISIBLE_RATIO,
  SCREW_EDGE_MARGIN,
  SCREW_MIN_DIST,
  getCoveringPlates,
  getLShapeDisjointRects,
  getMinScrewDistance,
  getPlateBounds,
  getPlateCenter,
  getPlateCenterOfMass,
  getPlateLocalPolygons,
  getPlateMassProperties,
  getPlateVisibleRatio,
  getPlateWorldCenterOfMass,
  getPlateWorldPoint,
  getPlateWorldPolygons,
  isPlateInBoard,
  isPointInPlate,
  isScrewCovered,
  plateToSvgPath,
  toPlateLocalPoint,
  validateStageGeometry,
} from "../js/geometry.js";

test("AC-22: roundedRect の点包含判定と角丸境界・inset", () => {
  const plate = { id: "p0", type: "roundedRect", x: 40, y: 40, w: 160, h: 120, r: 12, rotation: 0, z: 0 };
  assert.equal(isPointInPlate(plate, 120, 100, 0), true);
  assert.equal(isPointInPlate(plate, 40.5, 40.5, 0), false);
  assert.equal(isPointInPlate(plate, 52, 52, 0), true);
  assert.equal(isPointInPlate(plate, 50, 100, SCREW_EDGE_MARGIN), false);
  assert.equal(isPointInPlate(plate, 60, 100, SCREW_EDGE_MARGIN), true);
  assert.deepEqual(getPlateCenter(plate), { x: 120, y: 100 });
});

test("AC-22: 回転 bar（カプセル形状）の包含判定・外接矩形・SVGパス", () => {
  const bar = {
    id: "b0",
    type: "bar",
    cx: 180,
    cy: 220,
    length: 200,
    thickness: 60,
    rotation: 45,
    z: 0,
  };
  assert.equal(isPointInPlate(bar, 180, 220, 0), true);
  const cos = Math.cos(Math.PI / 4);
  const tipX = 180 + 70 * cos;
  const tipY = 220 + 70 * cos;
  assert.equal(isPointInPlate(bar, tipX, tipY, 0), true);
  assert.equal(isPointInPlate(bar, tipX + 20 * cos, tipY + 20 * cos, 0), true);
  assert.equal(isPointInPlate(bar, tipX + 35 * cos, tipY + 35 * cos, 0), false);
  assert.equal(isPointInPlate(bar, 180, 220, SCREW_EDGE_MARGIN), true);
  assert.equal(isPointInPlate(bar, 180 + 20 * cos, 220 - 20 * cos, SCREW_EDGE_MARGIN), false);

  const bounds = getPlateBounds(bar);
  assert.equal(isPlateInBoard(bar, BOARD_MARGIN), true);
  assert.ok(bounds.minX < 180 && bounds.maxX > 180);
  assert.ok(bounds.minY < 220 && bounds.maxY > 220);

  const path = plateToSvgPath(bar);
  assert.match(path, /^M /);
  assert.match(path, / A 30 30 0 0 1 /);
  assert.match(path, / Z$/);
});

test("AC-22: lShape 4向き（TL/TR/BL/BR）の包含判定・非重複2矩形・直交6頂点SVGパス", () => {
  const cases = [
    { variant: "TL", inside: [60, 60], inside2: [180, 60], outside: [160, 160] },
    { variant: "TR", inside: [180, 60], inside2: [180, 180], outside: [80, 160] },
    { variant: "BL", inside: [60, 180], inside2: [180, 180], outside: [160, 80] },
    { variant: "BR", inside: [180, 180], inside2: [180, 60], outside: [80, 80] },
  ];
  for (const c of cases) {
    const plate = {
      id: `l-${c.variant}`,
      type: "lShape",
      x: 40,
      y: 40,
      w: 160,
      h: 160,
      arm: 56,
      variant: c.variant,
      rotation: 0,
      z: 0,
    };
    assert.equal(isPointInPlate(plate, c.inside[0], c.inside[1], 0), true, c.variant);
    assert.equal(isPointInPlate(plate, c.inside2[0], c.inside2[1], 0), true, c.variant);
    assert.equal(isPointInPlate(plate, c.outside[0], c.outside[1], 0), false, c.variant);
    const rects = getLShapeDisjointRects(plate);
    assert.equal(rects.length, 2, c.variant);
    const areaSum = rects.reduce((acc, r) => acc + r.w * r.h, 0);
    const expectedArea = plate.w * plate.arm + plate.arm * (plate.h - plate.arm);
    assert.equal(areaSum, expectedArea, c.variant);
    const path = plateToSvgPath(plate);
    assert.equal((path.match(/L /g) ?? []).length, 5, c.variant);
    assert.equal(path.includes("A "), false, c.variant);
  }
});

test("AC-11 / AC-22: 凸多角形分解・重心計算・pose座標変換往復・動的覆い判定", () => {
  const rect = { id: "r0", type: "roundedRect", x: 100, y: 100, w: 120, h: 60, r: 12, rotation: 0, z: 1 };
  const bar = { id: "b0", type: "bar", cx: 180, cy: 200, length: 160, thickness: 40, rotation: 30, z: 1 };
  const lPlate = { id: "l0", type: "lShape", x: 50, y: 50, w: 160, h: 160, arm: 50, variant: "TL", rotation: 0, z: 1 };

  assert.equal(getPlateLocalPolygons(rect)[0].length, 12);
  assert.equal(getPlateLocalPolygons(bar)[0].length, 10);
  assert.equal(getPlateLocalPolygons(lPlate).length, 2);

  const lMass = getPlateMassProperties(lPlate);
  assert.ok(lMass.comX < 50 + 80 && lMass.comY < 50 + 80, "TL L-shape COM shifts toward top-left");
  assert.ok(lMass.mass > 0 && lMass.inertia > 0);

  const com = getPlateCenterOfMass(rect);
  assert.ok(Math.abs(com.x - 160) < 1e-6 && Math.abs(com.y - 130) < 1e-6);

  const pose = { tx: 25, ty: 40, angle: Math.PI / 3, state: "hanging" };
  const wCom = getPlateWorldCenterOfMass(rect, pose);
  assert.ok(Math.abs(wCom.x - (com.x + 25)) < 1e-6);
  assert.ok(Math.abs(wCom.y - (com.y + 40)) < 1e-6);

  const worldPt = getPlateWorldPoint(rect, 110, 130, pose, com);
  const backPt = toPlateLocalPoint(rect, worldPt.x, worldPt.y, pose, com);
  assert.ok(Math.abs(backPt.x - 110) < 1e-9 && Math.abs(backPt.y - 130) < 1e-9);

  const worldPolys = getPlateWorldPolygons(rect, pose, lMass);
  assert.equal(worldPolys.length, 2);

  // Dynamic point-in-plate and cover check
  const backPlate = { id: "p0", type: "roundedRect", x: 0, y: 0, w: 360, h: 450, r: 0, rotation: 0, z: 0 };
  const targetScrew = { id: "s0", plateId: "p0", x: 160, y: 130, color: 0 };
  const movedPose = { tx: 80, ty: 40, angle: Math.PI / 3, state: "hanging" };
  const movedCom = getPlateWorldCenterOfMass(rect, movedPose);
  assert.equal(isPointInPlate(rect, 160, 130, 0), true);
  assert.equal(isPointInPlate(rect, 160, 130, 0, movedPose), false);
  assert.equal(isPointInPlate(rect, movedCom.x, movedCom.y, 0, movedPose), true);
  assert.equal(isScrewCovered(targetScrew, [backPlate, rect], { p0: { tx: 0, ty: 0, angle: 0, state: "fixed" }, r0: movedPose }), false);
  assert.equal(isScrewCovered(targetScrew, [backPlate, rect], { p0: { tx: 0, ty: 0, angle: 0, state: "fixed" }, r0: { tx: 0, ty: 0, angle: 0, state: "fixed" } }), true);
  assert.equal(isScrewCovered(targetScrew, [backPlate, rect], { p0: { tx: 0, ty: 0, angle: 0, state: "fixed" }, r0: { tx: 0, ty: 0, angle: 0, state: "fallen" } }), false);
});

test("AC-22: 覆い判定・可視率・完全隠蔽板禁止・距離検査", () => {
  const bottom = { id: "p0", type: "roundedRect", x: 50, y: 50, w: 150, h: 120, r: 12, rotation: 0, z: 0 };
  const topSame = { id: "p1", type: "roundedRect", x: 50, y: 50, w: 150, h: 120, r: 12, rotation: 0, z: 1 };
  const topHalf = { id: "p1", type: "roundedRect", x: 110, y: 50, w: 150, h: 120, r: 12, rotation: 0, z: 1 };

  assert.equal(getPlateVisibleRatio(bottom, [topSame], 10), 0);
  assert.ok(getPlateVisibleRatio(bottom, [topHalf], 10) >= MIN_VISIBLE_RATIO);

  const screwCovered = { id: "s0", plateId: "p0", x: 140, y: 110, color: 0 };
  const screwFree = { id: "s1", plateId: "p0", x: 80, y: 110, color: 0 };
  assert.equal(isScrewCovered(screwCovered, [bottom, topHalf]), true);
  assert.equal(getCoveringPlates(screwCovered, [bottom, topHalf]).length, 1);
  assert.equal(isScrewCovered(screwFree, [bottom, topHalf]), false);
  assert.equal(isScrewCovered(screwCovered, [bottom]), false);

  assert.ok(getMinScrewDistance([screwCovered, screwFree]) >= SCREW_MIN_DIST);
  assert.ok(getMinScrewDistance([screwCovered, { id: "s2", x: 150, y: 110 }]) < SCREW_MIN_DIST);

  const invalidStage = {
    plates: [bottom, topSame],
    screws: [
      { id: "s0", plateId: "p0", x: 80, y: 110, color: 0 },
      { id: "s1", plateId: "p0", x: 100, y: 110, color: 0 },
      { id: "s2", plateId: "p1", x: 130, y: 110, color: 0 },
      { id: "s3", plateId: "p1", x: 170, y: 110, color: 0 },
    ],
  };
  const check = validateStageGeometry(invalidStage);
  assert.equal(check.valid, false);
  assert.ok(check.errors.some((e) => e.includes("可視率")));
  assert.ok(check.errors.some((e) => e.includes("中心間距離")));
});
