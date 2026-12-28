import {
  ACTIVE_BOX_COUNT,
  BOX_CAPACITY,
  BUFFER_CAPACITY,
  isScrewCovered,
} from "./geometry.js";
import { clonePoses, initPhysics, settlePhysics } from "./physics.js";

const CHAIN_GUARD_LIMIT = 100;

function cloneBoxes(boxes) {
  return boxes.map((box) => (box ? { id: box.id, color: box.color, count: box.count } : null));
}

function cloneBuffer(buffer) {
  return buffer.map((slot) => (slot ? { screwId: slot.screwId, color: slot.color } : null));
}

function createSnapshot(state) {
  return {
    platePoses: clonePoses(state.platePoses),
    activePlateIds: state.activePlateIds.slice(),
    remainingScrewIds: state.remainingScrewIds.slice(),
    boxes: cloneBoxes(state.boxes),
    nextBoxId: state.nextBoxId,
    queue: state.queue.slice(),
    buffer: cloneBuffer(state.buffer),
    moves: state.moves,
    bufferUsedCount: state.bufferUsedCount,
    comboCount: state.comboCount,
    lastPhysicsTag: state.lastPhysicsTag,
    status: state.status,
  };
}

function compareId(a, b) {
  if (a === b) {
    return 0;
  }
  return a < b ? -1 : 1;
}

export function calcStars(bufferUsedCount) {
  if (bufferUsedCount === 0) {
    return 3;
  }
  if (bufferUsedCount <= 3) {
    return 2;
  }
  return 1;
}

export function createInitialState(stage) {
  const queue = stage.boxQueue.slice();
  const boxes = [];
  let nextBoxId = 1;

  for (let i = 0; i < ACTIVE_BOX_COUNT; i += 1) {
    if (queue.length > 0) {
      boxes.push({ id: nextBoxId, color: queue.shift(), count: 0 });
      nextBoxId += 1;
    } else {
      boxes.push(null);
    }
  }

  const { massProps, poses } = initPhysics(stage.plates);

  return {
    stageId: stage.id,
    plates: stage.plates,
    screws: stage.screws,
    massProps,
    platePoses: clonePoses(poses),
    activePlateIds: stage.plates.map((plate) => plate.id),
    remainingScrewIds: stage.screws.map((screw) => screw.id),
    boxes,
    nextBoxId,
    queue,
    buffer: Array.from({ length: BUFFER_CAPACITY }, () => null),
    moves: 0,
    bufferUsedCount: 0,
    comboCount: 0,
    lastPhysicsTag: "",
    status: "playing",
    history: [],
  };
}

export function getActivePlates(state) {
  const activeSet = new Set(state.activePlateIds);
  return state.plates.filter((plate) => activeSet.has(plate.id));
}

export function getFreeScrews(state) {
  const activePlates = getActivePlates(state);
  const remainingSet = new Set(state.remainingScrewIds);
  return state.screws.filter(
    (screw) =>
      remainingSet.has(screw.id) &&
      !isScrewCovered(screw, activePlates, state.platePoses),
  );
}

export function getCoveredScrews(state) {
  const activePlates = getActivePlates(state);
  const remainingSet = new Set(state.remainingScrewIds);
  return state.screws.filter(
    (screw) =>
      remainingSet.has(screw.id) &&
      isScrewCovered(screw, activePlates, state.platePoses),
  );
}

export function getPlateRemainingCount(state, plateId) {
  const remainingSet = new Set(state.remainingScrewIds);
  let count = 0;
  for (let i = 0; i < state.screws.length; i += 1) {
    const screw = state.screws[i];
    if (screw.plateId === plateId && remainingSet.has(screw.id)) {
      count += 1;
    }
  }
  return count;
}

export function findTargetBoxIndex(boxes, color) {
  for (let i = 0; i < boxes.length; i += 1) {
    const box = boxes[i];
    if (box !== null && box.color === color && box.count < BOX_CAPACITY) {
      return i;
    }
  }
  return -1;
}

function handleBoxCompletionAndChains(
  boxIndex,
  boxes,
  queue,
  buffer,
  nextBoxIdRef,
  comboRef,
  events,
) {
  let completedBoxIndex = boxIndex;
  let guard = 0;

  while (guard < CHAIN_GUARD_LIMIT) {
    guard += 1;
    const completedBox = boxes[completedBoxIndex];
    if (!completedBox || completedBox.count < BOX_CAPACITY) {
      break;
    }

    events.push({
      type: "boxComplete",
      boxIndex: completedBoxIndex,
      boxId: completedBox.id,
      color: completedBox.color,
      comboCount: comboRef.value,
    });

    if (queue.length > 0) {
      const nextColor = queue.shift();
      const newBox = { id: nextBoxIdRef.value, color: nextColor, count: 0 };
      nextBoxIdRef.value += 1;
      boxes[completedBoxIndex] = newBox;
      events.push({
        type: "boxEnter",
        boxIndex: completedBoxIndex,
        boxId: newBox.id,
        color: newBox.color,
      });
    } else {
      boxes[completedBoxIndex] = null;
    }

    let movedAny = false;
    completedBoxIndex = -1;

    for (let i = 0; i < buffer.length; i += 1) {
      const slot = buffer[i];
      if (!slot) {
        continue;
      }
      const targetIdx = findTargetBoxIndex(boxes, slot.color);
      if (targetIdx === -1) {
        continue;
      }
      const targetBox = boxes[targetIdx];
      const slotIndex = targetBox.count;
      targetBox.count += 1;
      buffer[i] = null;
      movedAny = true;
      comboRef.value += 1;

      events.push({
        type: "bufferToBox",
        screwId: slot.screwId,
        color: slot.color,
        bufferIndex: i,
        boxIndex: targetIdx,
        boxId: targetBox.id,
        slotIndex,
        comboCount: comboRef.value,
      });

      if (targetBox.count >= BOX_CAPACITY) {
        completedBoxIndex = targetIdx;
        break;
      }
    }

    if (!movedAny || completedBoxIndex === -1) {
      break;
    }
  }
}

export function tapScrew(state, screwId, options = {}) {
  const recordFrames = Boolean(options?.recordFrames);

  if (state.status !== "playing") {
    return {
      state,
      events: [
        {
          type: "blocked",
          screwId,
          reason: "notPlaying",
          message: "いまは操作できません",
        },
      ],
      frames: [],
    };
  }

  const remainingIdx = state.remainingScrewIds.indexOf(screwId);
  const screw = state.screws.find((item) => item.id === screwId);
  if (!screw || remainingIdx === -1) {
    return {
      state,
      events: [
        {
          type: "blocked",
          screwId,
          reason: "missing",
          message: "そのネジはすでに外れています",
        },
      ],
      frames: [],
    };
  }

  const activePlates = getActivePlates(state);
  if (isScrewCovered(screw, activePlates, state.platePoses)) {
    return {
      state,
      events: [
        {
          type: "blocked",
          screwId,
          reason: "covered",
          message: "上の板に覆われているため外せません",
        },
      ],
      frames: [],
    };
  }

  const targetBoxIdx = findTargetBoxIndex(state.boxes, screw.color);
  const emptyBufferIdx = state.buffer.findIndex((slot) => slot === null);

  if (targetBoxIdx === -1 && emptyBufferIdx === -1) {
    return {
      state,
      events: [
        {
          type: "blocked",
          screwId,
          reason: "bufferFull",
          message: "空き穴がいっぱいのため外せません",
        },
      ],
      frames: [],
    };
  }

  const snapshot = createSnapshot(state);
  const nextRemainingScrewIds = state.remainingScrewIds.slice();
  nextRemainingScrewIds.splice(remainingIdx, 1);

  const nextBoxes = cloneBoxes(state.boxes);
  const nextQueue = state.queue.slice();
  const nextBuffer = cloneBuffer(state.buffer);
  const nextBoxIdRef = { value: state.nextBoxId };
  const nextMoves = state.moves + 1;
  let nextBufferUsedCount = state.bufferUsedCount;
  const comboRef = { value: state.comboCount };
  const events = [];

  if (targetBoxIdx !== -1) {
    const targetBox = nextBoxes[targetBoxIdx];
    const slotIndex = targetBox.count;
    targetBox.count += 1;
    comboRef.value += 1;
    events.push({
      type: "screwToBox",
      screwId: screw.id,
      color: screw.color,
      boxIndex: targetBoxIdx,
      boxId: targetBox.id,
      slotIndex,
      comboCount: comboRef.value,
    });
  } else {
    nextBuffer[emptyBufferIdx] = { screwId: screw.id, color: screw.color };
    nextBufferUsedCount += 1;
    comboRef.value = 0;
    events.push({
      type: "screwToBuffer",
      screwId: screw.id,
      color: screw.color,
      bufferIndex: emptyBufferIdx,
    });
  }

  const physicsResult = settlePhysics(
    state.plates,
    state.screws,
    nextRemainingScrewIds,
    state.platePoses,
    state.massProps,
    { recordFrames },
  );

  const nextPlatePoses = clonePoses(physicsResult.poses);
  const nextActivePlateIds = state.plates
    .filter((plate) => nextPlatePoses[plate.id]?.state !== "fallen")
    .map((plate) => plate.id);

  const chainSet = new Set(physicsResult.chainDroppedPlateIds);
  for (let i = 0; i < physicsResult.swungPlateIds.length; i += 1) {
    const plateId = physicsResult.swungPlateIds[i];
    events.push({
      type: "plateSwing",
      plateId,
      fromAngle: state.platePoses[plateId]?.angle ?? 0,
      toAngle: nextPlatePoses[plateId]?.angle ?? 0,
    });
  }
  for (let i = 0; i < physicsResult.droppedPlateIds.length; i += 1) {
    const plateId = physicsResult.droppedPlateIds[i];
    events.push({
      type: "plateDrop",
      plateId,
      isChain: chainSet.has(plateId),
    });
  }
  for (let i = 0; i < physicsResult.landedPlateIds.length; i += 1) {
    const plateId = physicsResult.landedPlateIds[i];
    events.push({
      type: "plateRest",
      plateId,
      supportPlateIds: nextPlatePoses[plateId]?.supportPlateIds?.slice() ?? [],
    });
  }
  for (let i = 0; i < physicsResult.fallenPlateIds.length; i += 1) {
    const plateId = physicsResult.fallenPlateIds[i];
    events.push({
      type: "plateFall",
      plateId,
    });
  }

  let nextLastPhysicsTag = state.lastPhysicsTag;
  if (physicsResult.fallenPlateIds.length > 0) {
    nextLastPhysicsTag = "FALL";
  } else if (physicsResult.landedPlateIds.length > 0) {
    nextLastPhysicsTag = "REST";
  } else if (physicsResult.swungPlateIds.length > 0) {
    nextLastPhysicsTag = "SWING";
  } else if (physicsResult.droppedPlateIds.length > 0) {
    nextLastPhysicsTag = "DROP";
  }

  if (targetBoxIdx !== -1 && nextBoxes[targetBoxIdx].count >= BOX_CAPACITY) {
    handleBoxCompletionAndChains(
      targetBoxIdx,
      nextBoxes,
      nextQueue,
      nextBuffer,
      nextBoxIdRef,
      comboRef,
      events,
    );
  }

  let nextStatus = "playing";
  const allCleared =
    nextRemainingScrewIds.length === 0 && nextBuffer.every((slot) => slot === null);

  if (allCleared) {
    nextStatus = "clear";
    events.push({
      type: "clear",
      moves: nextMoves,
      bufferUsedCount: nextBufferUsedCount,
      stars: calcStars(nextBufferUsedCount),
    });
  } else if (nextBuffer.every((slot) => slot !== null)) {
    const remainingSet = new Set(nextRemainingScrewIds);
    const activeSet = new Set(nextActivePlateIds);
    const updatedActivePlates = state.plates.filter((plate) => activeSet.has(plate.id));
    const hasBufferMatch = nextBuffer.some(
      (slot) => slot !== null && findTargetBoxIndex(nextBoxes, slot.color) !== -1,
    );
    const hasFreeMatch = state.screws.some(
      (item) =>
        remainingSet.has(item.id) &&
        !isScrewCovered(item, updatedActivePlates, nextPlatePoses) &&
        findTargetBoxIndex(nextBoxes, item.color) !== -1,
    );
    if (!hasBufferMatch && !hasFreeMatch) {
      nextStatus = "deadlock";
      events.push({
        type: "deadlock",
        message: "空き穴がいっぱいで、いまの箱に入るネジがありません",
      });
    }
  }

  const nextState = {
    stageId: state.stageId,
    plates: state.plates,
    screws: state.screws,
    massProps: state.massProps,
    platePoses: nextPlatePoses,
    activePlateIds: nextActivePlateIds,
    remainingScrewIds: nextRemainingScrewIds,
    boxes: nextBoxes,
    nextBoxId: nextBoxIdRef.value,
    queue: nextQueue,
    buffer: nextBuffer,
    moves: nextMoves,
    bufferUsedCount: nextBufferUsedCount,
    comboCount: comboRef.value,
    lastPhysicsTag: nextLastPhysicsTag,
    status: nextStatus,
    history: [...state.history, snapshot],
  };

  return {
    state: nextState,
    events,
    frames: recordFrames ? physicsResult.frames ?? [] : [],
  };
}

export function undo(state) {
  if (!state.history || state.history.length === 0) {
    return null;
  }
  const previous = state.history[state.history.length - 1];
  return {
    stageId: state.stageId,
    plates: state.plates,
    screws: state.screws,
    massProps: state.massProps,
    platePoses: clonePoses(previous.platePoses),
    activePlateIds: previous.activePlateIds.slice(),
    remainingScrewIds: previous.remainingScrewIds.slice(),
    boxes: cloneBoxes(previous.boxes),
    nextBoxId: previous.nextBoxId,
    queue: previous.queue.slice(),
    buffer: cloneBuffer(previous.buffer),
    moves: previous.moves,
    bufferUsedCount: previous.bufferUsedCount,
    comboCount: previous.comboCount,
    lastPhysicsTag: previous.lastPhysicsTag,
    status: previous.status,
    history: state.history.slice(0, -1),
  };
}

export function restart(stage) {
  return createInitialState(stage);
}

export function getHint(state) {
  if (state.status !== "playing") {
    return null;
  }

  const freeScrews = getFreeScrews(state);
  if (freeScrews.length === 0) {
    return null;
  }

  const plateById = new Map(state.plates.map((plate) => [plate.id, plate]));
  const plateRemainingCache = new Map();
  const getRemaining = (plateId) => {
    if (!plateRemainingCache.has(plateId)) {
      plateRemainingCache.set(plateId, getPlateRemainingCount(state, plateId));
    }
    return plateRemainingCache.get(plateId);
  };

  const boxCandidates = freeScrews
    .map((screw) => {
      const boxIndex = findTargetBoxIndex(state.boxes, screw.color);
      if (boxIndex === -1) {
        return null;
      }
      return {
        screw,
        boxIndex,
        plateRemaining: getRemaining(screw.plateId),
      };
    })
    .filter((item) => item !== null);

  if (boxCandidates.length > 0) {
    boxCandidates.sort((a, b) => {
      const aRank = a.plateRemaining === 1 ? 0 : a.plateRemaining === 2 ? 1 : 2;
      const bRank = b.plateRemaining === 1 ? 0 : b.plateRemaining === 2 ? 1 : 2;
      if (aRank !== bRank) {
        return aRank - bRank;
      }
      if (a.plateRemaining !== b.plateRemaining) {
        return a.plateRemaining - b.plateRemaining;
      }
      return compareId(a.screw.id, b.screw.id);
    });
    const best = boxCandidates[0];
    let reason = "このネジはいまの箱に入ります";
    if (best.plateRemaining === 1) {
      reason = "このネジはいまの箱に入ります（板が落下します）";
    } else if (best.plateRemaining === 2) {
      reason = "このネジはいまの箱に入ります（板がぶら下がります）";
    }
    return {
      screwId: best.screw.id,
      destination: "box",
      boxIndex: best.boxIndex,
      reason,
    };
  }

  const hasEmptyBuffer = state.buffer.some((slot) => slot === null);
  if (!hasEmptyBuffer) {
    return null;
  }

  const bufferCandidates = freeScrews.map((screw) => ({
    screw,
    plate: plateById.get(screw.plateId),
    plateRemaining: getRemaining(screw.plateId),
  }));

  bufferCandidates.sort((a, b) => {
    if (a.plateRemaining !== b.plateRemaining) {
      return a.plateRemaining - b.plateRemaining;
    }
    if (a.plate.z !== b.plate.z) {
      return b.plate.z - a.plate.z;
    }
    const plateCmp = compareId(a.plate.id, b.plate.id);
    if (plateCmp !== 0) {
      return plateCmp;
    }
    return compareId(a.screw.id, b.screw.id);
  });

  const best = bufferCandidates[0];
  return {
    screwId: best.screw.id,
    destination: "buffer",
    reason: "いまの箱に入るネジがありません。残りが少ない板のネジを空き穴行きにします",
  };
}

export function verifySolution(stage) {
  let state = createInitialState(stage);
  if (!Array.isArray(stage.solution) || stage.solution.length !== stage.screws.length) {
    return {
      ok: false,
      moves: 0,
      bufferUsedCount: 0,
      error: "solution の長さがネジ総数と一致しません",
    };
  }

  for (let i = 0; i < stage.solution.length; i += 1) {
    const screwId = stage.solution[i];
    const result = tapScrew(state, screwId);
    const blocked = result.events.find((ev) => ev.type === "blocked");
    if (blocked) {
      return {
        ok: false,
        moves: state.moves,
        bufferUsedCount: state.bufferUsedCount,
        error: `step ${i} (${screwId}): ${blocked.reason} - ${blocked.message}`,
      };
    }
    state = result.state;
  }

  if (state.status !== "clear") {
    return {
      ok: false,
      moves: state.moves,
      bufferUsedCount: state.bufferUsedCount,
      error: `終了状態が clear ではなく ${state.status} です`,
    };
  }

  if (state.bufferUsedCount !== 0) {
    return {
      ok: false,
      moves: state.moves,
      bufferUsedCount: state.bufferUsedCount,
      error: `空き穴使用回数が ${state.bufferUsedCount} 回です（0回必須）`,
    };
  }

  return {
    ok: true,
    moves: state.moves,
    bufferUsedCount: state.bufferUsedCount,
  };
}
