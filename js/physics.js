import {
  BOARD_HEIGHT,
  BOARD_WIDTH,
  getPlateMassProperties,
  getPlateWorldPolygons,
} from "./geometry.js";

export { getPlateMassProperties };

export const PHYSICS_DT = 1 / 60;
export const GRAVITY = 980;
export const PLATE_DENSITY = 0.001;
export const HANG_ANGULAR_DAMPING = 0.9;
export const FREE_LINEAR_DAMPING_X = 0.992;
export const FREE_LINEAR_DAMPING_Y = 0.994;
export const FREE_ANGULAR_DAMPING = 0.96;
export const MAX_LINEAR_SPEED_X = 600;
export const MAX_LINEAR_SPEED_Y = 900;
export const MAX_HANG_OMEGA = 10;
export const MAX_FREE_OMEGA = 8;
export const RESTITUTION = 0.1;
export const WALL_RESTITUTION = 0.3;
export const FRICTION = 0.55;
export const INITIAL_OVERLAP_EPS = 0.5;
export const COLLISION_SLOP = 0.15;
export const POSITION_CORRECTION = 0.85;
export const SUPPORT_NORMAL_Y = -0.35;
export const FALLEN_MARGIN = 40;
export const FALLEN_Y = BOARD_HEIGHT + FALLEN_MARGIN;
export const MAX_PHYSICS_STEPS = 180;
export const SWING_EVENT_RAD = 0.08;
export const MAX_UI_FRAMES = 24;

const HANG_COLLISION_EPS = 0.3;
const HANG_SLEEP_OMEGA = 0.05;
const HANG_SLEEP_ALPHA = 1.5;
const HANG_SLEEP_STEPS = 6;
const FREE_SLEEP_SPEED = 7;
const FREE_SLEEP_OMEGA = 0.14;
const FREE_SLEEP_STEPS = 8;
const CONTACT_EPS = 1.5;
const EPS = 1e-9;

function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}

function createZeroPose(ignorePlateIds = []) {
  return {
    tx: 0,
    ty: 0,
    angle: 0,
    vx: 0,
    vy: 0,
    omega: 0,
    state: "fixed",
    supportPlateIds: [],
    ignorePlateIds: ignorePlateIds.slice(),
  };
}

export function clonePoses(poses) {
  const out = {};
  const keys = Object.keys(poses);
  for (let i = 0; i < keys.length; i += 1) {
    const id = keys[i];
    const p = poses[id];
    out[id] = {
      tx: p.tx,
      ty: p.ty,
      angle: p.angle,
      vx: 0,
      vy: 0,
      omega: 0,
      state: p.state === "free" ? (p.supportPlateIds.length > 0 ? "resting" : "fallen") : p.state,
      supportPlateIds: Array.isArray(p.supportPlateIds) ? p.supportPlateIds.slice() : [],
      ignorePlateIds: Array.isArray(p.ignorePlateIds) ? p.ignorePlateIds.slice() : [],
    };
  }
  return out;
}

function cloneWorkingPoses(poses) {
  const out = {};
  const keys = Object.keys(poses);
  for (let i = 0; i < keys.length; i += 1) {
    const id = keys[i];
    const p = poses[id];
    out[id] = {
      tx: p.tx,
      ty: p.ty,
      angle: p.angle,
      vx: p.vx,
      vy: p.vy,
      omega: p.omega,
      state: p.state,
      supportPlateIds: Array.isArray(p.supportPlateIds) ? p.supportPlateIds.slice() : [],
      ignorePlateIds: Array.isArray(p.ignorePlateIds) ? p.ignorePlateIds.slice() : [],
    };
  }
  return out;
}

function snapshotFramePoses(poses) {
  const snap = {};
  const keys = Object.keys(poses);
  for (let i = 0; i < keys.length; i += 1) {
    const id = keys[i];
    const p = poses[id];
    snap[id] = {
      tx: p.tx,
      ty: p.ty,
      angle: p.angle,
      state: p.state,
    };
  }
  return snap;
}

function getPolyCenter(poly) {
  let sx = 0;
  let sy = 0;
  for (let i = 0; i < poly.length; i += 1) {
    sx += poly[i].x;
    sy += poly[i].y;
  }
  const n = poly.length || 1;
  return { x: sx / n, y: sy / n };
}

function projectPoly(poly, ax, ay) {
  let min = poly[0].x * ax + poly[0].y * ay;
  let max = min;
  for (let i = 1; i < poly.length; i += 1) {
    const proj = poly[i].x * ax + poly[i].y * ay;
    if (proj < min) {
      min = proj;
    }
    if (proj > max) {
      max = proj;
    }
  }
  return { min, max };
}

function isPointInsideConvex(pt, poly, tol = CONTACT_EPS) {
  const n = poly.length;
  let hasPos = false;
  let hasNeg = false;
  for (let i = 0; i < n; i += 1) {
    const a = poly[i];
    const b = poly[(i + 1) % n];
    const ex = b.x - a.x;
    const ey = b.y - a.y;
    const len = Math.hypot(ex, ey);
    if (len <= EPS) {
      continue;
    }
    const cross = (ex * (pt.y - a.y) - ey * (pt.x - a.x)) / len;
    if (cross > tol) {
      hasPos = true;
    } else if (cross < -tol) {
      hasNeg = true;
    }
    if (hasPos && hasNeg) {
      return false;
    }
  }
  return true;
}

function computeContactPoint(polyA, polyB, nx, ny) {
  const inside = [];
  for (let i = 0; i < polyA.length; i += 1) {
    if (isPointInsideConvex(polyA[i], polyB, CONTACT_EPS)) {
      inside.push(polyA[i]);
    }
  }
  for (let i = 0; i < polyB.length; i += 1) {
    if (isPointInsideConvex(polyB[i], polyA, CONTACT_EPS)) {
      inside.push(polyB[i]);
    }
  }
  if (inside.length > 0) {
    let sx = 0;
    let sy = 0;
    for (let i = 0; i < inside.length; i += 1) {
      sx += inside[i].x;
      sy += inside[i].y;
    }
    return { x: sx / inside.length, y: sy / inside.length };
  }

  let minA = Infinity;
  for (let i = 0; i < polyA.length; i += 1) {
    const p = polyA[i].x * nx + polyA[i].y * ny;
    if (p < minA) {
      minA = p;
    }
  }
  let maxB = -Infinity;
  for (let i = 0; i < polyB.length; i += 1) {
    const p = polyB[i].x * nx + polyB[i].y * ny;
    if (p > maxB) {
      maxB = p;
    }
  }

  const ptsA = [];
  for (let i = 0; i < polyA.length; i += 1) {
    const p = polyA[i].x * nx + polyA[i].y * ny;
    if (p <= minA + CONTACT_EPS) {
      ptsA.push(polyA[i]);
    }
  }
  const ptsB = [];
  for (let i = 0; i < polyB.length; i += 1) {
    const p = polyB[i].x * nx + polyB[i].y * ny;
    if (p >= maxB - CONTACT_EPS) {
      ptsB.push(polyB[i]);
    }
  }

  const cA = getPolyCenter(ptsA.length > 0 ? ptsA : polyA);
  const cB = getPolyCenter(ptsB.length > 0 ? ptsB : polyB);
  return { x: (cA.x + cB.x) / 2, y: (cA.y + cB.y) / 2 };
}

function satConvexPolys(polyA, polyB) {
  let minOverlap = Infinity;
  let normalX = 0;
  let normalY = 0;

  const checkAxes = (poly) => {
    const n = poly.length;
    for (let i = 0; i < n; i += 1) {
      const a = poly[i];
      const b = poly[(i + 1) % n];
      const ex = b.x - a.x;
      const ey = b.y - a.y;
      const len = Math.hypot(ex, ey);
      if (len <= EPS) {
        continue;
      }
      const ax = -ey / len;
      const ay = ex / len;
      const pA = projectPoly(polyA, ax, ay);
      const pB = projectPoly(polyB, ax, ay);
      const overlap = Math.min(pA.max, pB.max) - Math.max(pA.min, pB.min);
      if (overlap <= 0) {
        return false;
      }
      if (overlap < minOverlap) {
        minOverlap = overlap;
        normalX = ax;
        normalY = ay;
      }
    }
    return true;
  };

  if (!checkAxes(polyA) || !checkAxes(polyB)) {
    return null;
  }

  const cA = getPolyCenter(polyA);
  const cB = getPolyCenter(polyB);
  if ((cA.x - cB.x) * normalX + (cA.y - cB.y) * normalY < 0) {
    normalX = -normalX;
    normalY = -normalY;
  }

  const contact = computeContactPoint(polyA, polyB, normalX, normalY);
  return {
    depth: minOverlap,
    nx: normalX,
    ny: normalY,
    contact,
  };
}

function testPlatePairCollision(polysA, polysB) {
  let best = null;
  for (let i = 0; i < polysA.length; i += 1) {
    for (let j = 0; j < polysB.length; j += 1) {
      const hit = satConvexPolys(polysA[i], polysB[j]);
      if (hit && (!best || hit.depth > best.depth)) {
        best = hit;
      }
    }
  }
  return best;
}

function getBoundsFromPolys(polys) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < polys.length; i += 1) {
    const poly = polys[i];
    for (let j = 0; j < poly.length; j += 1) {
      const pt = poly[j];
      if (pt.x < minX) minX = pt.x;
      if (pt.y < minY) minY = pt.y;
      if (pt.x > maxX) maxX = pt.x;
      if (pt.y > maxY) maxY = pt.y;
    }
  }
  return { minX, minY, maxX, maxY };
}

function addUnique(arr, id) {
  if (!arr.includes(id)) {
    arr.push(id);
  }
}

export function poseFromPivot(massProps, pivot, angle, basePose = null) {
  const rx = pivot.x - massProps.comX;
  const ry = pivot.y - massProps.comY;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const tx = rx - (rx * cos - ry * sin);
  const ty = ry - (rx * sin + ry * cos);
  return {
    tx,
    ty,
    angle,
    vx: 0,
    vy: 0,
    omega: basePose ? basePose.omega : 0,
    state: "hanging",
    supportPlateIds: [],
    ignorePlateIds: basePose && Array.isArray(basePose.ignorePlateIds)
      ? basePose.ignorePlateIds.slice()
      : [],
  };
}

export function initPhysics(plates) {
  const massProps = {};
  const poses = {};
  const worldPolys = {};

  for (let i = 0; i < plates.length; i += 1) {
    const plate = plates[i];
    const props = getPlateMassProperties(plate, PLATE_DENSITY);
    massProps[plate.id] = props;
    poses[plate.id] = createZeroPose();
    worldPolys[plate.id] = props.localPolys;
  }

  for (let i = 0; i < plates.length; i += 1) {
    const a = plates[i];
    for (let j = i + 1; j < plates.length; j += 1) {
      const b = plates[j];
      const hit = testPlatePairCollision(worldPolys[a.id], worldPolys[b.id]);
      if (hit && hit.depth > INITIAL_OVERLAP_EPS) {
        addUnique(poses[a.id].ignorePlateIds, b.id);
        addUnique(poses[b.id].ignorePlateIds, a.id);
      }
    }
  }

  return { massProps, poses };
}

function downsampleFrames(rawFrames, maxFrames) {
  if (rawFrames.length <= maxFrames) {
    return rawFrames;
  }
  const result = [];
  const lastIdx = rawFrames.length - 1;
  for (let i = 0; i < maxFrames; i += 1) {
    const idx = Math.round((i * lastIdx) / (maxFrames - 1));
    result.push(rawFrames[idx]);
  }
  return result;
}

export function settlePhysics(
  plates,
  screws,
  remainingScrewIds,
  currentPoses,
  massProps,
  options = {},
) {
  const recordFrames = Boolean(options.recordFrames);
  const maxSteps =
    Number.isInteger(options.maxSteps) && options.maxSteps > 0
      ? options.maxSteps
      : MAX_PHYSICS_STEPS;

  const remainingSet = new Set(remainingScrewIds);
  const screwsByPlate = new Map();
  for (let i = 0; i < plates.length; i += 1) {
    screwsByPlate.set(plates[i].id, []);
  }
  for (let i = 0; i < screws.length; i += 1) {
    const s = screws[i];
    if (remainingSet.has(s.id) && screwsByPlate.has(s.plateId)) {
      screwsByPlate.get(s.plateId).push(s);
    }
  }

  const poses = cloneWorkingPoses(currentPoses);
  const prevStates = {};
  const startAngles = {};
  const sleepCounters = {};
  const sleeping = {};
  const ignoreSets = {};

  const swungSet = new Set();
  const droppedSet = new Set();
  const landedSet = new Set();
  const fallenSet = new Set();
  const chainDroppedSet = new Set();

  for (let i = 0; i < plates.length; i += 1) {
    const plate = plates[i];
    const id = plate.id;
    const pose = poses[id];
    prevStates[id] = pose.state;
    startAngles[id] = pose.angle;
    sleepCounters[id] = 0;
    ignoreSets[id] = new Set(pose.ignorePlateIds);

    const remScrews = screwsByPlate.get(id);
    const remCount = remScrews.length;

    if (remCount >= 2) {
      pose.state = "fixed";
      pose.tx = 0;
      pose.ty = 0;
      pose.angle = 0;
      pose.vx = 0;
      pose.vy = 0;
      pose.omega = 0;
      pose.supportPlateIds = [];
      sleeping[id] = true;
    } else if (remCount === 1) {
      const wasHanging = prevStates[id] === "hanging";
      pose.state = "hanging";
      pose.vx = 0;
      pose.vy = 0;
      pose.supportPlateIds = [];
      if (!wasHanging) {
        pose.omega = 0;
        const pivot = remScrews[0];
        const aligned = poseFromPivot(massProps[id], pivot, pose.angle, pose);
        pose.tx = aligned.tx;
        pose.ty = aligned.ty;
        sleeping[id] = false;
      } else {
        sleeping[id] = false;
      }
    } else if (prevStates[id] === "fallen") {
      pose.state = "fallen";
      pose.vx = 0;
      pose.vy = 0;
      pose.omega = 0;
      pose.supportPlateIds = [];
      sleeping[id] = true;
    } else {
      pose.state = prevStates[id] === "resting" ? "resting" : "free";
      if (pose.state === "free") {
        sleeping[id] = false;
        droppedSet.add(id);
      } else {
        sleeping[id] = true;
      }
    }
  }

  // Wake up resting plates whose support changed (chain drop trigger)
  const wakeQueue = [];
  for (let i = 0; i < plates.length; i += 1) {
    const id = plates[i].id;
    const pose = poses[id];
    if (pose.state !== "resting") {
      continue;
    }
    const supports = pose.supportPlateIds;
    let shouldWake = supports.length === 0;
    if (!shouldWake) {
      for (let s = 0; s < supports.length; s += 1) {
        const supId = supports[s];
        const supPose = poses[supId];
        if (!supPose) {
          shouldWake = true;
          break;
        }
        const supPrev = prevStates[supId];
        if (
          supPose.state === "fallen" ||
          supPose.state === "free" ||
          (supPrev === "fixed" && supPose.state === "hanging")
        ) {
          shouldWake = true;
          break;
        }
      }
    }
    if (shouldWake) {
      wakeQueue.push(id);
    }
  }

  let wakeGuard = 0;
  while (wakeQueue.length > 0 && wakeGuard < plates.length * plates.length + 10) {
    wakeGuard += 1;
    const id = wakeQueue.shift();
    const pose = poses[id];
    if (pose.state !== "resting") {
      continue;
    }
    pose.state = "free";
    pose.supportPlateIds = [];
    pose.vx = 0;
    pose.vy = 0;
    pose.omega = 0;
    sleeping[id] = false;
    sleepCounters[id] = 0;
    droppedSet.add(id);
    chainDroppedSet.add(id);

    for (let i = 0; i < plates.length; i += 1) {
      const otherId = plates[i].id;
      const otherPose = poses[otherId];
      if (otherPose.state === "resting" && otherPose.supportPlateIds.includes(id)) {
        wakeQueue.push(otherId);
      }
    }
  }

  let anyActive = false;
  for (let i = 0; i < plates.length; i += 1) {
    const id = plates[i].id;
    const st = poses[id].state;
    if (!sleeping[id] && (st === "hanging" || st === "free")) {
      anyActive = true;
      break;
    }
  }

  if (!anyActive) {
    const finalPoses = clonePoses(poses);
    const result = {
      poses: finalPoses,
      swungPlateIds: [],
      droppedPlateIds: [],
      landedPlateIds: [],
      fallenPlateIds: [],
      chainDroppedPlateIds: [],
      steps: 0,
    };
    if (recordFrames) {
      result.frames = [{ step: 0, poses: snapshotFramePoses(finalPoses) }];
    }
    return result;
  }

  const worldPolys = {};
  for (let i = 0; i < plates.length; i += 1) {
    const plate = plates[i];
    worldPolys[plate.id] = getPlateWorldPolygons(plate, poses[plate.id], massProps[plate.id]);
  }

  const rawFrames = recordFrames ? [{ step: 0, poses: snapshotFramePoses(poses) }] : null;
  let stepsExecuted = 0;

  const wakeDependents = (supportId) => {
    for (let k = 0; k < plates.length; k += 1) {
      const dep = plates[k];
      const depPose = poses[dep.id];
      if (depPose.state === "resting" && depPose.supportPlateIds.includes(supportId)) {
        depPose.state = "free";
        depPose.supportPlateIds = [];
        depPose.vx = 0;
        depPose.vy = 0;
        depPose.omega = 0;
        sleeping[dep.id] = false;
        sleepCounters[dep.id] = 0;
        droppedSet.add(dep.id);
        chainDroppedSet.add(dep.id);
      }
    }
  };

  for (let step = 0; step < maxSteps; step += 1) {
    stepsExecuted += 1;
    let activeThisStep = 0;

    // Update hanging plates
    for (let i = 0; i < plates.length; i += 1) {
      const plate = plates[i];
      const id = plate.id;
      const pose = poses[id];
      if (pose.state !== "hanging" || sleeping[id]) {
        continue;
      }
      activeThisStep += 1;

      const props = massProps[id];
      const pivot = screwsByPlate.get(id)[0];
      const rx = pivot.x - props.comX;
      const ry = pivot.y - props.comY;
      const worldComX = props.comX + pose.tx;
      const tau = (worldComX - pivot.x) * props.mass * GRAVITY;
      const iPivot = Math.max(1e-6, props.inertia + props.mass * (rx * rx + ry * ry));
      const alpha = tau / iPivot;

      pose.omega = clamp((pose.omega + alpha * PHYSICS_DT) * HANG_ANGULAR_DAMPING, -MAX_HANG_OMEGA, MAX_HANG_OMEGA);

      const oldAngle = pose.angle;
      const candAngle = oldAngle + pose.omega * PHYSICS_DT;
      const candPose = poseFromPivot(props, pivot, candAngle, pose);
      const candPolys = getPlateWorldPolygons(plate, candPose, props);

      let hitAny = false;
      const ignored = ignoreSets[id];
      for (let j = 0; j < plates.length; j += 1) {
        if (i === j) {
          continue;
        }
        const other = plates[j];
        const otherId = other.id;
        if (ignored.has(otherId) || poses[otherId].state === "fallen" || poses[otherId].state === "free") {
          continue;
        }
        const hit = testPlatePairCollision(candPolys, worldPolys[otherId]);
        if (hit && hit.depth > HANG_COLLISION_EPS) {
          hitAny = true;
          break;
        }
      }

      if (hitAny) {
        let lo = oldAngle;
        let hi = candAngle;
        let bestAngle = oldAngle;
        for (let iter = 0; iter < 4; iter += 1) {
          const mid = (lo + hi) / 2;
          const midPose = poseFromPivot(props, pivot, mid, pose);
          const midPolys = getPlateWorldPolygons(plate, midPose, props);
          let midHit = false;
          for (let j = 0; j < plates.length; j += 1) {
            if (i === j) {
              continue;
            }
            const otherId = plates[j].id;
            if (ignored.has(otherId) || poses[otherId].state === "fallen" || poses[otherId].state === "free") {
              continue;
            }
            const hit = testPlatePairCollision(midPolys, worldPolys[otherId]);
            if (hit && hit.depth > HANG_COLLISION_EPS) {
              midHit = true;
              break;
            }
          }
          if (midHit) {
            hi = mid;
          } else {
            lo = mid;
            bestAngle = mid;
          }
        }
        const applied = poseFromPivot(props, pivot, bestAngle, pose);
        pose.tx = applied.tx;
        pose.ty = applied.ty;
        pose.angle = applied.angle;
        pose.omega = Math.abs(pose.omega) > 0.4 ? -pose.omega * 0.2 : 0;
      } else {
        pose.tx = candPose.tx;
        pose.ty = candPose.ty;
        pose.angle = candPose.angle;
      }

      worldPolys[id] = getPlateWorldPolygons(plate, pose, props);

      if (Math.abs(pose.angle - startAngles[id]) > SWING_EVENT_RAD) {
        swungSet.add(id);
        wakeDependents(id);
      }

      if (Math.abs(pose.omega) < HANG_SLEEP_OMEGA && (Math.abs(alpha) < HANG_SLEEP_ALPHA || hitAny)) {
        sleepCounters[id] += 1;
        if (sleepCounters[id] >= HANG_SLEEP_STEPS) {
          pose.omega = 0;
          sleeping[id] = true;
        }
      } else {
        sleepCounters[id] = 0;
      }
    }

    // Update free plates
    for (let i = 0; i < plates.length; i += 1) {
      const plate = plates[i];
      const id = plate.id;
      const pose = poses[id];
      if (pose.state !== "free" || sleeping[id]) {
        continue;
      }
      activeThisStep += 1;

      const props = massProps[id];
      pose.vy += GRAVITY * PHYSICS_DT;
      pose.vx = clamp(pose.vx * FREE_LINEAR_DAMPING_X, -MAX_LINEAR_SPEED_X, MAX_LINEAR_SPEED_X);
      pose.vy = clamp(pose.vy * FREE_LINEAR_DAMPING_Y, -MAX_LINEAR_SPEED_Y, MAX_LINEAR_SPEED_Y);
      pose.omega = clamp(pose.omega * FREE_ANGULAR_DAMPING, -MAX_FREE_OMEGA, MAX_FREE_OMEGA);

      pose.tx += pose.vx * PHYSICS_DT;
      pose.ty += pose.vy * PHYSICS_DT;
      pose.angle += pose.omega * PHYSICS_DT;

      let polys = getPlateWorldPolygons(plate, pose, props);
      let bounds = getBoundsFromPolys(polys);

      if (bounds.minY > FALLEN_Y) {
        pose.state = "fallen";
        pose.vx = 0;
        pose.vy = 0;
        pose.omega = 0;
        pose.supportPlateIds = [];
        sleeping[id] = true;
        fallenSet.add(id);
        wakeDependents(id);
        continue;
      }

      // Left/Right wall bounce
      if (bounds.minX < 0) {
        pose.tx -= bounds.minX;
        if (pose.vx < 0) {
          pose.vx *= -WALL_RESTITUTION;
        }
        pose.vy *= 0.9;
        polys = getPlateWorldPolygons(plate, pose, props);
        bounds = getBoundsFromPolys(polys);
      } else if (bounds.maxX > BOARD_WIDTH) {
        pose.tx -= bounds.maxX - BOARD_WIDTH;
        if (pose.vx > 0) {
          pose.vx *= -WALL_RESTITUTION;
        }
        pose.vy *= 0.9;
        polys = getPlateWorldPolygons(plate, pose, props);
        bounds = getBoundsFromPolys(polys);
      }

      const stepSupports = [];
      const ignored = ignoreSets[id];
      const invMassA = 1 / props.mass;
      const invInertiaA = 1 / props.inertia;

      for (let j = 0; j < plates.length; j += 1) {
        if (i === j) {
          continue;
        }
        const other = plates[j];
        const otherId = other.id;
        const otherPose = poses[otherId];
        if (ignored.has(otherId) || otherPose.state === "fallen") {
          continue;
        }

        const hit = testPlatePairCollision(polys, worldPolys[otherId]);
        if (!hit || hit.depth <= 0) {
          continue;
        }

        const otherProps = massProps[otherId];
        const otherDynamic = otherPose.state === "free" && !sleeping[otherId];
        const invMassB = otherDynamic ? 1 / otherProps.mass : 0;
        const invInertiaB = otherDynamic ? 1 / otherProps.inertia : 0;
        const invMassSum = invMassA + invMassB;

        const corrMag =
          (Math.max(0, hit.depth - COLLISION_SLOP) / invMassSum) * POSITION_CORRECTION;
        if (corrMag > 0) {
          pose.tx += hit.nx * corrMag * invMassA;
          pose.ty += hit.ny * corrMag * invMassA;
          if (otherDynamic) {
            otherPose.tx -= hit.nx * corrMag * invMassB;
            otherPose.ty -= hit.ny * corrMag * invMassB;
            worldPolys[otherId] = getPlateWorldPolygons(other, otherPose, otherProps);
          }
          polys = getPlateWorldPolygons(plate, pose, props);
        }

        const comAX = props.comX + pose.tx;
        const comAY = props.comY + pose.ty;
        const rAx = hit.contact.x - comAX;
        const rAy = hit.contact.y - comAY;
        const vAx = pose.vx - pose.omega * rAy;
        const vAy = pose.vy + pose.omega * rAx;

        let rBx = 0;
        let rBy = 0;
        let vBx = 0;
        let vBy = 0;
        if (otherDynamic) {
          const comBX = otherProps.comX + otherPose.tx;
          const comBY = otherProps.comY + otherPose.ty;
          rBx = hit.contact.x - comBX;
          rBy = hit.contact.y - comBY;
          vBx = otherPose.vx - otherPose.omega * rBy;
          vBy = otherPose.vy + otherPose.omega * rBx;
        }

        const rvx = vAx - vBx;
        const rvy = vAy - vBy;
        const velAlongNormal = rvx * hit.nx + rvy * hit.ny;

        if (velAlongNormal < 0) {
          const rACrossN = rAx * hit.ny - rAy * hit.nx;
          const rBCrossN = rBx * hit.ny - rBy * hit.nx;
          const denom =
            invMassSum +
            rACrossN * rACrossN * invInertiaA +
            rBCrossN * rBCrossN * invInertiaB;
          const jn = (-(1 + RESTITUTION) * velAlongNormal) / denom;

          pose.vx += jn * hit.nx * invMassA;
          pose.vy += jn * hit.ny * invMassA;
          pose.omega += rACrossN * jn * invInertiaA;
          if (otherDynamic) {
            otherPose.vx -= jn * hit.nx * invMassB;
            otherPose.vy -= jn * hit.ny * invMassB;
            otherPose.omega -= rBCrossN * jn * invInertiaB;
          }

          let tx = rvx - velAlongNormal * hit.nx;
          let ty = rvy - velAlongNormal * hit.ny;
          const tLen = Math.hypot(tx, ty);
          if (tLen > 1e-6) {
            tx /= tLen;
            ty /= tLen;
            const rACrossT = rAx * ty - rAy * tx;
            const rBCrossT = rBx * ty - rBy * tx;
            const tDenom =
              invMassSum +
              rACrossT * rACrossT * invInertiaA +
              rBCrossT * rBCrossT * invInertiaB;
            let jt = -(rvx * tx + rvy * ty) / tDenom;
            const maxFriction = FRICTION * jn;
            jt = clamp(jt, -maxFriction, maxFriction);

            pose.vx += jt * tx * invMassA;
            pose.vy += jt * ty * invMassA;
            pose.omega += rACrossT * jt * invInertiaA;
            if (otherDynamic) {
              otherPose.vx -= jt * tx * invMassB;
              otherPose.vy -= jt * ty * invMassB;
              otherPose.omega -= rBCrossT * jt * invInertiaB;
            }
          }
        }

        if (hit.ny < SUPPORT_NORMAL_Y) {
          addUnique(stepSupports, otherId);
        }
      }

      worldPolys[id] = polys;
      pose.supportPlateIds = stepSupports;

      if (
        stepSupports.length > 0 &&
        Math.abs(pose.vx) < FREE_SLEEP_SPEED &&
        Math.abs(pose.vy) < FREE_SLEEP_SPEED &&
        Math.abs(pose.omega) < FREE_SLEEP_OMEGA
      ) {
        sleepCounters[id] += 1;
        if (sleepCounters[id] >= FREE_SLEEP_STEPS) {
          pose.state = "resting";
          pose.vx = 0;
          pose.vy = 0;
          pose.omega = 0;
          sleeping[id] = true;
          landedSet.add(id);
        }
      } else {
        sleepCounters[id] = 0;
      }
    }

    if (recordFrames) {
      rawFrames.push({ step: step + 1, poses: snapshotFramePoses(poses) });
    }

    if (activeThisStep === 0) {
      break;
    }
  }

  // Force-finalize any remaining transient "free" state so Undo never captures "free"
  for (let i = 0; i < plates.length; i += 1) {
    const id = plates[i].id;
    const pose = poses[id];
    if (pose.state === "free") {
      pose.vx = 0;
      pose.vy = 0;
      pose.omega = 0;
      if (pose.supportPlateIds.length > 0) {
        pose.state = "resting";
        landedSet.add(id);
      } else {
        pose.state = "fallen";
        pose.supportPlateIds = [];
        fallenSet.add(id);
      }
    }
  }

  const finalPoses = clonePoses(poses);
  const result = {
    poses: finalPoses,
    swungPlateIds: Array.from(swungSet),
    droppedPlateIds: Array.from(droppedSet),
    landedPlateIds: Array.from(landedSet),
    fallenPlateIds: Array.from(fallenSet),
    chainDroppedPlateIds: Array.from(chainDroppedSet),
    steps: stepsExecuted,
  };

  if (recordFrames) {
    rawFrames.push({ step: stepsExecuted, poses: snapshotFramePoses(finalPoses) });
    // Avoid duplicating final frame if already equal step
    if (
      rawFrames.length >= 2 &&
      rawFrames[rawFrames.length - 1].step === rawFrames[rawFrames.length - 2].step
    ) {
      rawFrames[rawFrames.length - 2] = rawFrames[rawFrames.length - 1];
      rawFrames.pop();
    }
    result.frames = downsampleFrames(rawFrames, MAX_UI_FRAMES);
  }

  return result;
}
