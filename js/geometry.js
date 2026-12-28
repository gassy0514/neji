export const BOARD_WIDTH = 360;
export const BOARD_HEIGHT = 450;
export const BOARD_MARGIN = 8;
export const SCREW_VISUAL_RADIUS = 13;
export const SCREW_HIT_RADIUS = 22;
export const SCREW_MIN_DIST = 44;
export const SCREW_EDGE_MARGIN = 18;
export const MIN_VISIBLE_RATIO = 0.15;
export const PLATE_SCREW_MIN = 2;
export const PLATE_SCREW_MAX = 6;
export const BUFFER_CAPACITY = 5;
export const BOX_CAPACITY = 3;
export const ACTIVE_BOX_COUNT = 2;

export const ALLOWED_PLATE_TYPES = Object.freeze(["roundedRect", "bar", "lShape"]);
const ALLOWED_L_VARIANTS = Object.freeze(["TL", "TR", "BL", "BR"]);
const DEG_TO_RAD = Math.PI / 180;
const EPS = 1e-9;
const DEFAULT_DENSITY = 0.001;

function roundCoord(value) {
  return Math.round(value * 100) / 100;
}

function hasNonZeroPose(pose) {
  return (
    pose !== null &&
    pose !== undefined &&
    (pose.tx !== 0 || pose.ty !== 0 || pose.angle !== 0)
  );
}

function getLShapeRects(plate) {
  const { x, y, w, h, arm, variant } = plate;
  switch (variant) {
    case "TL":
      return [
        { x, y, w, h: arm },
        { x, y, w: arm, h },
      ];
    case "TR":
      return [
        { x, y, w, h: arm },
        { x: x + w - arm, y, w: arm, h },
      ];
    case "BL":
      return [
        { x, y: y + h - arm, w, h: arm },
        { x, y, w: arm, h },
      ];
    case "BR":
      return [
        { x, y: y + h - arm, w, h: arm },
        { x: x + w - arm, y, w: arm, h },
      ];
    default:
      return [];
  }
}

export function getLShapeDisjointRects(plate) {
  const { x, y, w, h, arm, variant } = plate;
  const vertH = Math.max(0, h - arm);
  switch (variant) {
    case "TL":
      return vertH > EPS
        ? [
            { x, y, w, h: arm },
            { x, y: y + arm, w: arm, h: vertH },
          ]
        : [{ x, y, w, h: arm }];
    case "TR":
      return vertH > EPS
        ? [
            { x, y, w, h: arm },
            { x: x + w - arm, y: y + arm, w: arm, h: vertH },
          ]
        : [{ x, y, w, h: arm }];
    case "BL":
      return vertH > EPS
        ? [
            { x, y: y + h - arm, w, h: arm },
            { x, y, w: arm, h: vertH },
          ]
        : [{ x, y: y + h - arm, w, h: arm }];
    case "BR":
      return vertH > EPS
        ? [
            { x, y: y + h - arm, w, h: arm },
            { x: x + w - arm, y, w: arm, h: vertH },
          ]
        : [{ x, y: y + h - arm, w, h: arm }];
    default:
      return [];
  }
}

function rectToPolygon(rect) {
  return [
    { x: rect.x, y: rect.y },
    { x: rect.x + rect.w, y: rect.y },
    { x: rect.x + rect.w, y: rect.y + rect.h },
    { x: rect.x, y: rect.y + rect.h },
  ];
}

export function getPlateLocalPolygons(plate) {
  if (!plate) {
    return [];
  }

  if (plate.type === "roundedRect") {
    const { x, y, w, h } = plate;
    const r = Math.max(0, Math.min(plate.r ?? 12, w / 2, h / 2));
    if (r <= 1) {
      return [rectToPolygon({ x, y, w, h })];
    }
    const pts = [];
    const corners = [
      { cx: x + w - r, cy: y + r, start: -Math.PI / 2 },
      { cx: x + w - r, cy: y + h - r, start: 0 },
      { cx: x + r, cy: y + h - r, start: Math.PI / 2 },
      { cx: x + r, cy: y + r, start: Math.PI },
    ];
    for (let c = 0; c < corners.length; c += 1) {
      const corner = corners[c];
      for (let s = 0; s < 3; s += 1) {
        const ang = corner.start + (s * Math.PI) / 4;
        pts.push({
          x: corner.cx + Math.cos(ang) * r,
          y: corner.cy + Math.sin(ang) * r,
        });
      }
    }
    return [pts];
  }

  if (plate.type === "bar") {
    const radius = plate.thickness / 2;
    const halfCore = Math.max(0, (plate.length - plate.thickness) / 2);
    const rad = plate.rotation * DEG_TO_RAD;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const pts = [];

    for (let i = 0; i < 5; i += 1) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 4;
      const lx = halfCore + Math.cos(ang) * radius;
      const ly = Math.sin(ang) * radius;
      pts.push({
        x: plate.cx + lx * cos - ly * sin,
        y: plate.cy + lx * sin + ly * cos,
      });
    }
    for (let i = 0; i < 5; i += 1) {
      const ang = Math.PI / 2 + (i * Math.PI) / 4;
      const lx = -halfCore + Math.cos(ang) * radius;
      const ly = Math.sin(ang) * radius;
      pts.push({
        x: plate.cx + lx * cos - ly * sin,
        y: plate.cy + lx * sin + ly * cos,
      });
    }
    return [pts];
  }

  if (plate.type === "lShape") {
    return getLShapeDisjointRects(plate).map(rectToPolygon);
  }

  return [];
}

export function computePolygonMassProps(poly, density = DEFAULT_DENSITY) {
  const n = poly.length;
  if (n < 3) {
    return { area: 0, mass: 0, cx: 0, cy: 0, inertia: 0 };
  }
  let doubleArea = 0;
  let cxAcc = 0;
  let cyAcc = 0;
  let inertiaAcc = 0;

  for (let i = 0; i < n; i += 1) {
    const a = poly[i];
    const b = poly[(i + 1) % n];
    const cross = a.x * b.y - b.x * a.y;
    doubleArea += cross;
    cxAcc += (a.x + b.x) * cross;
    cyAcc += (a.y + b.y) * cross;
    inertiaAcc +=
      cross *
      (a.x * a.x +
        a.x * b.x +
        b.x * b.x +
        a.y * a.y +
        a.y * b.y +
        b.y * b.y);
  }

  if (Math.abs(doubleArea) <= EPS) {
    return { area: 0, mass: 0, cx: poly[0].x, cy: poly[0].y, inertia: 0 };
  }

  const area = Math.abs(doubleArea) / 2;
  const cx = cxAcc / (3 * doubleArea);
  const cy = cyAcc / (3 * doubleArea);
  const mass = area * density;
  const inertiaOrigin = (Math.abs(inertiaAcc) / 12) * density;
  const inertia = Math.max(1e-6, inertiaOrigin - mass * (cx * cx + cy * cy));
  return { area, mass, cx, cy, inertia };
}

export function getPlateMassProperties(plate, density = DEFAULT_DENSITY) {
  const localPolys = getPlateLocalPolygons(plate);
  const parts = localPolys.map((poly) => computePolygonMassProps(poly, density));
  let totalMass = 0;
  let weightedX = 0;
  let weightedY = 0;

  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i];
    totalMass += part.mass;
    weightedX += part.cx * part.mass;
    weightedY += part.cy * part.mass;
  }

  if (totalMass <= EPS) {
    const fallback = getPlateCenter(plate);
    return {
      comX: fallback.x,
      comY: fallback.y,
      mass: 1,
      inertia: 1000,
      localPolys,
    };
  }

  const comX = weightedX / totalMass;
  const comY = weightedY / totalMass;
  let totalInertia = 0;
  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i];
    const dx = part.cx - comX;
    const dy = part.cy - comY;
    totalInertia += part.inertia + part.mass * (dx * dx + dy * dy);
  }

  return {
    comX,
    comY,
    mass: totalMass,
    inertia: Math.max(1e-6, totalInertia),
    localPolys,
  };
}

export function getPlateCenterOfMass(plate) {
  const props = getPlateMassProperties(plate, DEFAULT_DENSITY);
  return { x: props.comX, y: props.comY };
}

export function getPlateWorldCenterOfMass(plate, pose = null) {
  const com = getPlateCenterOfMass(plate);
  if (!pose) {
    return com;
  }
  return {
    x: com.x + (pose.tx ?? 0),
    y: com.y + (pose.ty ?? 0),
  };
}

export function getPlateWorldPoint(plate, x, y, pose = null, com = null) {
  if (!hasNonZeroPose(pose)) {
    return { x, y };
  }
  const c = com ?? getPlateCenterOfMass(plate);
  const a = pose.angle ?? 0;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  const dx = x - c.x;
  const dy = y - c.y;
  return {
    x: c.x + (pose.tx ?? 0) + dx * cos - dy * sin,
    y: c.y + (pose.ty ?? 0) + dx * sin + dy * cos,
  };
}

export function toPlateLocalPoint(plate, wx, wy, pose = null, com = null) {
  if (!hasNonZeroPose(pose)) {
    return { x: wx, y: wy };
  }
  const c = com ?? getPlateCenterOfMass(plate);
  const a = pose.angle ?? 0;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  const ux = wx - (c.x + (pose.tx ?? 0));
  const uy = wy - (c.y + (pose.ty ?? 0));
  return {
    x: c.x + ux * cos + uy * sin,
    y: c.y - ux * sin + uy * cos,
  };
}

export function getPlateWorldPolygons(plate, pose = null, massProps = null) {
  const props = massProps ?? getPlateMassProperties(plate, DEFAULT_DENSITY);
  if (!hasNonZeroPose(pose)) {
    return props.localPolys;
  }
  const a = pose.angle ?? 0;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  const cx = props.comX;
  const cy = props.comY;
  const wx0 = cx + (pose.tx ?? 0);
  const wy0 = cy + (pose.ty ?? 0);

  return props.localPolys.map((poly) =>
    poly.map((pt) => {
      const dx = pt.x - cx;
      const dy = pt.y - cy;
      return {
        x: wx0 + dx * cos - dy * sin,
        y: wy0 + dx * sin + dy * cos,
      };
    }),
  );
}

export function getScrewWorldPos(screw, plate = null, pose = null) {
  void plate;
  void pose;
  return { x: screw.x, y: screw.y };
}

function isPointInRect(rect, px, py, inset) {
  const x0 = rect.x + inset;
  const y0 = rect.y + inset;
  const x1 = rect.x + rect.w - inset;
  const y1 = rect.y + rect.h - inset;
  if (x1 < x0 || y1 < y0) {
    return false;
  }
  return px >= x0 - EPS && px <= x1 + EPS && py >= y0 - EPS && py <= y1 + EPS;
}

export function isPointInPlate(plate, x, y, inset = 0, pose = null) {
  if (!plate) {
    return false;
  }

  let px = x;
  let py = y;
  if (hasNonZeroPose(pose)) {
    const local = toPlateLocalPoint(plate, x, y, pose);
    px = local.x;
    py = local.y;
  }

  if (plate.type === "roundedRect") {
    const x0 = plate.x + inset;
    const y0 = plate.y + inset;
    const x1 = plate.x + plate.w - inset;
    const y1 = plate.y + plate.h - inset;
    if (x1 < x0 || y1 < y0 || px < x0 - EPS || px > x1 + EPS || py < y0 - EPS || py > y1 + EPS) {
      return false;
    }
    const iw = x1 - x0;
    const ih = y1 - y0;
    const r = Math.max(0, Math.min((plate.r ?? 12) - inset, iw / 2, ih / 2));
    if (r <= 0) {
      return true;
    }
    const innerX0 = x0 + r;
    const innerX1 = x1 - r;
    const innerY0 = y0 + r;
    const innerY1 = y1 - r;
    const dx = px < innerX0 ? innerX0 - px : px > innerX1 ? px - innerX1 : 0;
    const dy = py < innerY0 ? innerY0 - py : py > innerY1 ? py - innerY1 : 0;
    return dx * dx + dy * dy <= r * r + EPS;
  }

  if (plate.type === "bar") {
    const radius = plate.thickness / 2;
    const maxDist = radius - inset;
    if (maxDist < 0) {
      return false;
    }
    const rad = -plate.rotation * DEG_TO_RAD;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const dx0 = px - plate.cx;
    const dy0 = py - plate.cy;
    const lx = dx0 * cos - dy0 * sin;
    const ly = dx0 * sin + dy0 * cos;
    const halfCore = Math.max(0, (plate.length - plate.thickness) / 2);
    const clampedX = Math.max(-halfCore, Math.min(halfCore, lx));
    const dx = lx - clampedX;
    return dx * dx + ly * ly <= maxDist * maxDist + EPS;
  }

  if (plate.type === "lShape") {
    const rects = getLShapeRects(plate);
    return rects.some((rect) => isPointInRect(rect, px, py, inset));
  }

  return false;
}

export function getPlateBounds(plate) {
  if (plate.type === "bar") {
    const radius = plate.thickness / 2;
    const halfCore = Math.max(0, (plate.length - plate.thickness) / 2);
    const rad = plate.rotation * DEG_TO_RAD;
    const dx = Math.abs(Math.cos(rad) * halfCore);
    const dy = Math.abs(Math.sin(rad) * halfCore);
    return {
      minX: plate.cx - dx - radius,
      minY: plate.cy - dy - radius,
      maxX: plate.cx + dx + radius,
      maxY: plate.cy + dy + radius,
    };
  }
  return {
    minX: plate.x,
    minY: plate.y,
    maxX: plate.x + plate.w,
    maxY: plate.y + plate.h,
  };
}

export function getPlateCenter(plate) {
  if (plate.type === "bar") {
    return { x: plate.cx, y: plate.cy };
  }
  return {
    x: plate.x + plate.w / 2,
    y: plate.y + plate.h / 2,
  };
}

export function isPlateInBoard(plate, margin = BOARD_MARGIN) {
  const bounds = getPlateBounds(plate);
  return (
    bounds.minX >= margin - EPS &&
    bounds.minY >= margin - EPS &&
    bounds.maxX <= BOARD_WIDTH - margin + EPS &&
    bounds.maxY <= BOARD_HEIGHT - margin + EPS
  );
}

export function getPlateVisibleRatio(plate, platesAbove, samples = 10) {
  const bounds = getPlateBounds(plate);
  const w = bounds.maxX - bounds.minX;
  const h = bounds.maxY - bounds.minY;
  if (w <= 0 || h <= 0 || samples <= 0) {
    return 0;
  }
  let insideCount = 0;
  let visibleCount = 0;
  for (let iy = 0; iy < samples; iy += 1) {
    const py = bounds.minY + ((iy + 0.5) / samples) * h;
    for (let ix = 0; ix < samples; ix += 1) {
      const px = bounds.minX + ((ix + 0.5) / samples) * w;
      if (!isPointInPlate(plate, px, py, 0)) {
        continue;
      }
      insideCount += 1;
      let covered = false;
      for (let k = 0; k < platesAbove.length; k += 1) {
        if (isPointInPlate(platesAbove[k], px, py, 0)) {
          covered = true;
          break;
        }
      }
      if (!covered) {
        visibleCount += 1;
      }
    }
  }
  if (insideCount === 0) {
    return 0;
  }
  return visibleCount / insideCount;
}

export function getCoveringPlates(screw, activePlates, platePoses = null) {
  let ownerZ = null;
  if (typeof screw.plateZ === "number") {
    ownerZ = screw.plateZ;
  } else {
    for (let i = 0; i < activePlates.length; i += 1) {
      if (activePlates[i].id === screw.plateId) {
        ownerZ = activePlates[i].z;
        break;
      }
    }
  }
  if (ownerZ === null) {
    return [];
  }
  const covering = [];
  for (let i = 0; i < activePlates.length; i += 1) {
    const plate = activePlates[i];
    const pose = platePoses ? platePoses[plate.id] ?? null : null;
    if (pose && pose.state === "fallen") {
      continue;
    }
    if (plate.z > ownerZ && isPointInPlate(plate, screw.x, screw.y, 0, pose)) {
      covering.push(plate);
    }
  }
  return covering;
}

export function isScrewCovered(screw, activePlates, platePoses = null) {
  let ownerZ = null;
  if (typeof screw.plateZ === "number") {
    ownerZ = screw.plateZ;
  } else {
    for (let i = 0; i < activePlates.length; i += 1) {
      if (activePlates[i].id === screw.plateId) {
        ownerZ = activePlates[i].z;
        break;
      }
    }
  }
  if (ownerZ === null) {
    return false;
  }
  for (let i = 0; i < activePlates.length; i += 1) {
    const plate = activePlates[i];
    const pose = platePoses ? platePoses[plate.id] ?? null : null;
    if (pose && pose.state === "fallen") {
      continue;
    }
    if (plate.z > ownerZ && isPointInPlate(plate, screw.x, screw.y, 0, pose)) {
      return true;
    }
  }
  return false;
}

export function getMinScrewDistance(screws) {
  if (screws.length < 2) {
    return Infinity;
  }
  let minDistSq = Infinity;
  for (let i = 0; i < screws.length; i += 1) {
    const a = screws[i];
    for (let j = i + 1; j < screws.length; j += 1) {
      const b = screws[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const distSq = dx * dx + dy * dy;
      if (distSq < minDistSq) {
        minDistSq = distSq;
      }
    }
  }
  return Math.sqrt(minDistSq);
}

export function validateStageGeometry(stage) {
  const errors = [];
  const plates = Array.isArray(stage?.plates) ? stage.plates : [];
  const screws = Array.isArray(stage?.screws) ? stage.screws : [];

  const plateMap = new Map();
  const zSet = new Set();
  const screwCountByPlate = new Map();

  for (const plate of plates) {
    if (!ALLOWED_PLATE_TYPES.includes(plate.type)) {
      errors.push(`板 ${plate.id}: 不正な形状 "${plate.type}"`);
      continue;
    }
    if (plateMap.has(plate.id)) {
      errors.push(`板 ${plate.id}: ID が重複しています`);
    }
    plateMap.set(plate.id, plate);
    screwCountByPlate.set(plate.id, 0);

    if (plate.type === "lShape" && !ALLOWED_L_VARIANTS.includes(plate.variant)) {
      errors.push(`板 ${plate.id}: 不正な L字 variant "${plate.variant}"`);
    }
    if (plate.type === "bar") {
      if (typeof plate.rotation !== "number" || plate.rotation < -90 || plate.rotation > 90) {
        errors.push(`板 ${plate.id}: bar の rotation (${plate.rotation}) が [-90, 90] 範囲外です`);
      }
      if (!(plate.thickness > 0) || !(plate.length >= plate.thickness)) {
        errors.push(`板 ${plate.id}: bar の寸法が不正です`);
      }
    } else if (plate.rotation !== 0) {
      errors.push(`板 ${plate.id}: ${plate.type} は回転不可 (rotation=${plate.rotation})`);
    }

    if (!Number.isInteger(plate.z)) {
      errors.push(`板 ${plate.id}: z (${plate.z}) が整数ではありません`);
    } else if (zSet.has(plate.z)) {
      errors.push(`板 ${plate.id}: z (${plate.z}) が重複しています`);
    } else {
      zSet.add(plate.z);
    }

    if (!isPlateInBoard(plate, BOARD_MARGIN)) {
      const b = getPlateBounds(plate);
      errors.push(
        `板 ${plate.id}: 盤面外にはみ出しています (${roundCoord(b.minX)},${roundCoord(b.minY)})-(${roundCoord(b.maxX)},${roundCoord(b.maxY)})`,
      );
    }
  }

  for (const plate of plates) {
    if (!ALLOWED_PLATE_TYPES.includes(plate.type)) {
      continue;
    }
    const platesAbove = plates.filter((other) => other.z > plate.z);
    const ratio = getPlateVisibleRatio(plate, platesAbove, 10);
    if (ratio < MIN_VISIBLE_RATIO - EPS) {
      errors.push(`板 ${plate.id}: 可視率 ${roundCoord(ratio)} が下限 ${MIN_VISIBLE_RATIO} 未満です`);
    }
  }

  const screwIdSet = new Set();
  for (const screw of screws) {
    if (screwIdSet.has(screw.id)) {
      errors.push(`ネジ ${screw.id}: ID が重複しています`);
    }
    screwIdSet.add(screw.id);

    if (typeof screw.plateId !== "string" || !plateMap.has(screw.plateId)) {
      errors.push(`ネジ ${screw.id}: 所属板 "${screw.plateId}" が存在しません`);
      continue;
    }
    const plate = plateMap.get(screw.plateId);
    screwCountByPlate.set(plate.id, (screwCountByPlate.get(plate.id) ?? 0) + 1);

    if (!isPointInPlate(plate, screw.x, screw.y, SCREW_EDGE_MARGIN)) {
      errors.push(`ネジ ${screw.id}: 所属板 ${plate.id} の内縁余白 ${SCREW_EDGE_MARGIN} を満たしません`);
    }
  }

  for (const plate of plates) {
    const count = screwCountByPlate.get(plate.id) ?? 0;
    if (count < PLATE_SCREW_MIN || count > PLATE_SCREW_MAX) {
      errors.push(`板 ${plate.id}: ネジ本数 ${count} が [${PLATE_SCREW_MIN}, ${PLATE_SCREW_MAX}] 範囲外です`);
    }
  }

  for (let i = 0; i < screws.length; i += 1) {
    const a = screws[i];
    for (let j = i + 1; j < screws.length; j += 1) {
      const b = screws[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < SCREW_MIN_DIST - EPS) {
        errors.push(`ネジ ${a.id}-${b.id}: 中心間距離 ${roundCoord(dist)} が下限 ${SCREW_MIN_DIST} 未満です`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function plateToSvgPath(plate) {
  if (plate.type === "roundedRect") {
    const { x, y, w, h } = plate;
    const r = Math.max(0, Math.min(plate.r ?? 12, w / 2, h / 2));
    const rx = roundCoord(r);
    const x0 = roundCoord(x);
    const y0 = roundCoord(y);
    const x1 = roundCoord(x + w);
    const y1 = roundCoord(y + h);
    if (rx === 0) {
      return `M ${x0} ${y0} H ${x1} V ${y1} H ${x0} Z`;
    }
    return [
      `M ${roundCoord(x + r)} ${y0}`,
      `H ${roundCoord(x + w - r)}`,
      `A ${rx} ${rx} 0 0 1 ${x1} ${roundCoord(y + r)}`,
      `V ${roundCoord(y + h - r)}`,
      `A ${rx} ${rx} 0 0 1 ${roundCoord(x + w - r)} ${y1}`,
      `H ${roundCoord(x + r)}`,
      `A ${rx} ${rx} 0 0 1 ${x0} ${roundCoord(y + h - r)}`,
      `V ${roundCoord(y + r)}`,
      `A ${rx} ${rx} 0 0 1 ${roundCoord(x + r)} ${y0}`,
      "Z",
    ].join(" ");
  }

  if (plate.type === "bar") {
    const radius = plate.thickness / 2;
    const halfCore = Math.max(0, (plate.length - plate.thickness) / 2);
    const rad = plate.rotation * DEG_TO_RAD;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const rStr = roundCoord(radius);

    const toWorld = (lx, ly) => ({
      x: roundCoord(plate.cx + lx * cos - ly * sin),
      y: roundCoord(plate.cy + lx * sin + ly * cos),
    });

    if (halfCore <= EPS) {
      const top = toWorld(0, -radius);
      const bottom = toWorld(0, radius);
      return `M ${top.x} ${top.y} A ${rStr} ${rStr} 0 1 1 ${bottom.x} ${bottom.y} A ${rStr} ${rStr} 0 1 1 ${top.x} ${top.y} Z`;
    }

    const p1 = toWorld(-halfCore, -radius);
    const p2 = toWorld(halfCore, -radius);
    const p3 = toWorld(halfCore, radius);
    const p4 = toWorld(-halfCore, radius);

    return [
      `M ${p1.x} ${p1.y}`,
      `L ${p2.x} ${p2.y}`,
      `A ${rStr} ${rStr} 0 0 1 ${p3.x} ${p3.y}`,
      `L ${p4.x} ${p4.y}`,
      `A ${rStr} ${rStr} 0 0 1 ${p1.x} ${p1.y}`,
      "Z",
    ].join(" ");
  }

  if (plate.type === "lShape") {
    const { x, y, w, h, arm, variant } = plate;
    let pts;
    switch (variant) {
      case "TL":
        pts = [
          [x, y],
          [x + w, y],
          [x + w, y + arm],
          [x + arm, y + arm],
          [x + arm, y + h],
          [x, y + h],
        ];
        break;
      case "TR":
        pts = [
          [x, y],
          [x + w, y],
          [x + w, y + h],
          [x + w - arm, y + h],
          [x + w - arm, y + arm],
          [x, y + arm],
        ];
        break;
      case "BL":
        pts = [
          [x, y],
          [x + arm, y],
          [x + arm, y + h - arm],
          [x + w, y + h - arm],
          [x + w, y + h],
          [x, y + h],
        ];
        break;
      case "BR":
        pts = [
          [x + w - arm, y],
          [x + w, y],
          [x + w, y + h],
          [x, y + h],
          [x, y + h - arm],
          [x + w - arm, y + h - arm],
        ];
        break;
      default:
        return "";
    }
    return pts
      .map(([px, py], idx) => `${idx === 0 ? "M" : "L"} ${roundCoord(px)} ${roundCoord(py)}`)
      .join(" ") + " Z";
  }

  return "";
}
