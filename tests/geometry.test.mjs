import assert from "node:assert/strict";
import test from "node:test";
import {
  BOARD_MARGIN,
  MIN_VISIBLE_RATIO,
  SCREW_EDGE_MARGIN,
  SCREW_MIN_DIST,
  getCoveringPlates,
  getMinScrewDistance,
  getPlateBounds,
  getPlateCenter,
  getPlateVisibleRatio,
  isPlateInBoard,
  isPointInPlate,
  isScrewCovered,
  plateToSvgPath,
  validateStageGeometry,
} from "../js/geometry.js";

test("AC-16: roundedRect の点包含判定と角丸境界・inset", () => {
  const plate = { id: "p0", type: "roundedRect", x: 40, y: 40, w: 160, h: 120, r: 12, rotation: 0, z: 0 };
  assert.equal(isPointInPlate(plate, 120, 100, 0), true);
  assert.equal(isPointInPlate(plate, 40.5, 40.5, 0), false);
  assert.equal(isPointInPlate(plate, 52, 52, 0), true);
  assert.equal(isPointInPlate(plate, 50, 100, SCREW_EDGE_MARGIN), false);
  assert.equal(isPointInPlate(plate, 60, 100, SCREW_EDGE_MARGIN), true);
  assert.deepEqual(getPlateCenter(plate), { x: 120, y: 100 });
});

test("AC-16: 回転 bar（カプセル形状）の包含判定・外接矩形・SVGパス", () => {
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

test("AC-16: lShape 4向き（TL/TR/BL/BR）の包含判定・直交6頂点SVGパス", () => {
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
    const path = plateToSvgPath(plate);
    assert.equal((path.match(/L /g) ?? []).length, 5, c.variant);
    assert.equal(path.includes("A "), false, c.variant);
  }
});

test("AC-16: 覆い判定・可視率・完全隠蔽板禁止・距離検査", () => {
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
