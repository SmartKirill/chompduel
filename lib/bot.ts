import { CellState } from '@/lib/types';

export function getBestMoves(
  cellsStates: CellState[],
  maxDepth: number,
  depth: number = 0
) {
  const possibleMoves = getPossibleMoves(cellsStates);
  const possibleMovesLength = possibleMoves.length;
  const isBot = depth % 2 === 0;
  if (possibleMovesLength === 0) {
    if (isBot) {
      return 0;
    } else {
      return maxDepth - depth;
    }
  }

  if (depth === maxDepth) {
    return 0.5;
  }

  const results = Array<number>();
  for (let i = 0; i < possibleMovesLength; i++) {
    const result = getBestMoves([...cellsStates], maxDepth, depth + 1);
    results.push(result);
  }

  let points;
  if (!isBot) {
    points = Math.max(...results);
  } else {
    let sum = 0;
    for (let i = 0; i < results.length; i++) {
      sum += results[i] > 1 ? 1 : results[i];
    }
    points = sum / results.length;
  }
  return points;
}

function getPossibleMovesBit(cellsStates: number): Uint16Array {
  const possibleMoves = new Uint16Array(64);
  let countOfMoves = 0;
  for (let i = 0; i < 16; i++) {
    if ((cellsStates & (1 << i)) === 0) {
      possibleMoves[countOfMoves] = 1 << i;
      countOfMoves++;
      const row = i >> 2;
      const column = i & 3;
      if (row < 3 && (cellsStates & (1 << (i + 1))) === 0) {
        possibleMoves[countOfMoves] = (1 << i) | (1 << (i + 1));
        countOfMoves++;
        if (row < 2 && (cellsStates & (1 << (i + 2))) === 0) {
          possibleMoves[countOfMoves] =
            (1 << i) | (1 << (i + 1)) | (1 << (i + 2));
          countOfMoves++;
          if (row < 1 && (cellsStates & (1 << (i + 3))) === 0) {
            possibleMoves[countOfMoves] =
              (1 << i) | (1 << (i + 1)) | (1 << (i + 2)) | (1 << (i + 3));
            countOfMoves++;
          }
        }
      }
      if (column < 3 && (cellsStates & (1 << (i + 4))) === 0) {
        possibleMoves[countOfMoves] = (1 << i) | (1 << (i + 4));
        countOfMoves++;
        if (column < 2 && (cellsStates & (1 << (i + 8))) === 0) {
          possibleMoves[countOfMoves] =
            (1 << i) | (1 << (i + 4)) | (1 << (i + 8));
          countOfMoves++;
          if (column < 1 && (cellsStates & (1 << (i + 12))) === 0) {
            possibleMoves[countOfMoves] =
              (1 << i) | (1 << (i + 4)) | (1 << (i + 8)) | (1 << (i + 12));
            countOfMoves++;
          }
        }
      }
    }
  }
  return possibleMoves;
}

function getPossibleMoves(cellsStates: CellState[]): Array<Array<number>> {
  let possibleMoves = Array<Array<number>>();
  for (let i = 0; i < 16; i++) {
    const row = Math.floor(i / 4);
    const column = i % 4;
    if (cellsStates[i] === 'Disabled') {
      possibleMoves.push([i]);
      possibleMoves = [
        ...possibleMoves,
        ...getPossibleMovesForCell(i, row, 1, cellsStates),
      ];
      possibleMoves = [
        ...possibleMoves,
        ...getPossibleMovesForCell(i, column, 4, cellsStates),
      ];
    }
  }
  return possibleMoves;
}

function getPossibleMovesForCell(
  cellNum: number,
  axis: number,
  step: number,
  cellsStates: CellState[]
): Array<Array<number>> {
  const possibleMoves = Array<Array<number>>();
  if (axis < 3 && cellsStates[cellNum + step] === 'Disabled') {
    possibleMoves.push([cellNum, cellNum + step]);
    if (axis < 2 && cellsStates[cellNum + step * 2] === 'Disabled') {
      possibleMoves.push([cellNum, cellNum + step, cellNum + step * 2]);
      if (axis < 1 && cellsStates[cellNum + step * 3] === 'Disabled') {
        possibleMoves.push([
          cellNum,
          cellNum + step,
          cellNum + step * 2,
          cellNum + step * 3,
        ]);
      }
    }
  }
  return possibleMoves;
}
