import {
  ACTIVE_BOX_COUNT,
  BOX_CAPACITY,
  BUFFER_CAPACITY,
  isScrewCovered,
} from "./geometry.js";

const CHAIN_GUARD_LIMIT = 100;

function cloneBoxes(boxes) {
  return boxes.map((box) => (box ? { id: box.id, color: box.color, count: box.count } : null));
}

function cloneBuffer(buffer) {
  return buffer.map((slot) => (slot ? { screwId: slot.screwId, color: slot.color } : null));
}

function createSnapshot(state) {
  return {
    activePlateIds: state.activePlateIds.slice(),
    remainingScrewIds: state.remainingScrewIds.slice(),
    boxes: cloneBoxes(state.boxes),
    nextBoxId: state.nextBoxId,
    queue: state.queue.slice(),
    buffer: cloneBuffer(state.buffer),
    moves: state.moves,
    bufferUsedCount: state.bufferUsedCount,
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

  return {
    stageId: stage.id,
    plates: stage.plates,
    activePlateIds: stage.plates.map((plate) => plate.id),
    screws: stage.screws,
    remainingScrewIds: stage.screws.map((screw) => screw.id),
    boxes,
    nextBoxId,
    queue,
    buffer: Array.from({ length: BUFFER_CAPACITY }, () => null),
    moves: 0,
    bufferUsedCount: 0,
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
    (screw) => remainingSet.has(screw.id) && !isScrewCovered(screw, activePlates),
  );
}

export function getCoveredScrews(state) {
  const activePlates = getActivePlates(state);
  const remainingSet = new Set(state.remainingScrewIds);
  return state.screws.filter(
    (screw) => remainingSet.has(screw.id) && isScrewCovered(screw, activePlates),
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

function handleBoxCompletionAndChains(boxIndex, boxes, queue, buffer, nextBoxIdRef, events) {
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

      events.push({
        type: "bufferToBox",
        screwId: slot.screwId,
        color: slot.color,
        bufferIndex: i,
        boxIndex: targetIdx,
        boxId: targetBox.id,
        slotIndex,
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

export function tapScrew(state, screwId) {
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
    };
  }

  const activePlates = getActivePlates(state);
  if (isScrewCovered(screw, activePlates)) {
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
    };
  }

  const snapshot = createSnapshot(state);
  const nextActivePlateIds = state.activePlateIds.slice();
  const nextRemainingScrewIds = state.remainingScrewIds.slice();
  nextRemainingScrewIds.splice(remainingIdx, 1);

  const nextBoxes = cloneBoxes(state.boxes);
  const nextQueue = state.queue.slice();
  const nextBuffer = cloneBuffer(state.buffer);
  const nextBoxIdRef = { value: state.nextBoxId };
  const nextMoves = state.moves + 1;
  let nextBufferUsedCount = state.bufferUsedCount;
  const events = [];

  if (targetBoxIdx !== -1) {
    const targetBox = nextBoxes[targetBoxIdx];
    const slotIndex = targetBox.count;
    targetBox.count += 1;
    events.push({
      type: "screwToBox",
      screwId: screw.id,
      color: screw.color,
      boxIndex: targetBoxIdx,
      boxId: targetBox.id,
      slotIndex,
    });
  } else {
    nextBuffer[emptyBufferIdx] = { screwId: screw.id, color: screw.color };
    nextBufferUsedCount += 1;
    events.push({
      type: "screwToBuffer",
      screwId: screw.id,
      color: screw.color,
      bufferIndex: emptyBufferIdx,
    });
  }

  const remainingSet = new Set(nextRemainingScrewIds);
  let plateRemaining = 0;
  for (let i = 0; i < state.screws.length; i += 1) {
    const item = state.screws[i];
    if (item.plateId === screw.plateId && remainingSet.has(item.id)) {
      plateRemaining += 1;
    }
  }
  if (plateRemaining === 0) {
    const plateIdx = nextActivePlateIds.indexOf(screw.plateId);
    if (plateIdx !== -1) {
      nextActivePlateIds.splice(plateIdx, 1);
      events.push({
        type: "plateFall",
        plateId: screw.plateId,
      });
    }
  }

  if (targetBoxIdx !== -1 && nextBoxes[targetBoxIdx].count >= BOX_CAPACITY) {
    handleBoxCompletionAndChains(
      targetBoxIdx,
      nextBoxes,
      nextQueue,
      nextBuffer,
      nextBoxIdRef,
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
    const activeSet = new Set(nextActivePlateIds);
    const updatedActivePlates = state.plates.filter((plate) => activeSet.has(plate.id));
    const hasBufferMatch = nextBuffer.some(
      (slot) => slot !== null && findTargetBoxIndex(nextBoxes, slot.color) !== -1,
    );
    const hasFreeMatch = state.screws.some(
      (item) =>
        remainingSet.has(item.id) &&
        !isScrewCovered(item, updatedActivePlates) &&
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
    activePlateIds: nextActivePlateIds,
    screws: state.screws,
    remainingScrewIds: nextRemainingScrewIds,
    boxes: nextBoxes,
    nextBoxId: nextBoxIdRef.value,
    queue: nextQueue,
    buffer: nextBuffer,
    moves: nextMoves,
    bufferUsedCount: nextBufferUsedCount,
    status: nextStatus,
    history: [...state.history, snapshot],
  };

  return { state: nextState, events };
}

export function undo(state) {
  if (!state.history || state.history.length === 0) {
    return null;
  }
  const previous = state.history[state.history.length - 1];
  return {
    stageId: state.stageId,
    plates: state.plates,
    activePlateIds: previous.activePlateIds.slice(),
    screws: state.screws,
    remainingScrewIds: previous.remainingScrewIds.slice(),
    boxes: cloneBoxes(previous.boxes),
    nextBoxId: previous.nextBoxId,
    queue: previous.queue.slice(),
    buffer: cloneBuffer(previous.buffer),
    moves: previous.moves,
    bufferUsedCount: previous.bufferUsedCount,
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
      const aDrops = a.plateRemaining === 1 ? 0 : 1;
      const bDrops = b.plateRemaining === 1 ? 0 : 1;
      if (aDrops !== bDrops) {
        return aDrops - bDrops;
      }
      if (a.plateRemaining !== b.plateRemaining) {
        return a.plateRemaining - b.plateRemaining;
      }
      return compareId(a.screw.id, b.screw.id);
    });
    const best = boxCandidates[0];
    return {
      screwId: best.screw.id,
      destination: "box",
      boxIndex: best.boxIndex,
      reason:
        best.plateRemaining === 1
          ? "このネジはいまの箱に入ります（板も外せます）"
          : "このネジはいまの箱に入ります",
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
    reason: "いまの箱に入るネジがありません。残りが少ない板のネジを空き穴へ逃がします",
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
