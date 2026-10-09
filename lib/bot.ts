import { CellState } from '@/lib/types';

const MOVES_ARRAYS_POOL = Array.from({ length: 16 }, () => new Uint16Array(65));

export function getBestStateOfTheBoard(
  cellsStates: CellState[],
  depth: number
): CellState[] {
  let cellsStatesBit = 0;
  for (let i = 0; i < cellsStates.length; i++) {
    if (cellsStates[i] === 'Disabled') {
      cellsStatesBit = cellsStatesBit | (1 << i);
    }
  }
  const possibleMoves = getPossibleMoves(cellsStatesBit, depth);
  let bestMove = possibleMoves[0];
  let bestPointsOfMove = -10;
  for (let i = 0; i < possibleMoves[64]; i++) {
    const move = possibleMoves[i];
    const pointsOfMove = getPointsOfMove(cellsStatesBit | move, depth - 1);
    console.log(pointsOfMove);
    if (pointsOfMove > bestPointsOfMove) {
      bestPointsOfMove = pointsOfMove;
      bestMove = move;
    }
  }
  cellsStatesBit = cellsStatesBit | bestMove;
  for (let i = 0; i < 16; i++) {
    cellsStates[i] = cellsStatesBit & (1 << i) ? 'Disabled' : 'NotReadyToMove';
  }
  return cellsStates;
}

function getPointsOfMove(
  cellsStates: number,
  depth: number,
  isBot: number = 0,
  alpha: number = -10,
  beta: number = 10
): number {
  if (cellsStates === 65535) {
    return isBot ? 1 : -1;
  }

  if (depth === 0) {
    return 0.3;
  }

  const possibleMoves = getPossibleMoves(cellsStates, depth);
  const lengthOfPossibleMoves = possibleMoves[64];
  const sign = (isBot << 1) - 1;

  let finalPointsOfMove = -10 * sign;
  for (let i = 0; i < lengthOfPossibleMoves; i++) {
    const pointsOfMove = getPointsOfMove(
      cellsStates | possibleMoves[i],
      depth - 1,
      isBot ^ 1,
      alpha,
      beta
    );
    if ((pointsOfMove - finalPointsOfMove) * sign > 0) {
      finalPointsOfMove = pointsOfMove;
    }
    if (isBot) {
      alpha = alpha > pointsOfMove ? alpha : pointsOfMove;
    } else {
      beta = beta < pointsOfMove ? beta : pointsOfMove;
    }
    if (beta <= alpha) {
      break;
    }
  }
  return finalPointsOfMove;
}

function getPossibleMoves(cellsStates: number, depth: number): Uint16Array {
  const possibleMoves = MOVES_ARRAYS_POOL[depth];
  let countOfMoves = 0;
  for (let i = 0; i < 16; i++) {
    if ((cellsStates & (1 << i)) === 0) {
      possibleMoves[countOfMoves] = 1 << i;
      countOfMoves++;
      const column = i & 3;
      const row = i >> 2;
      if (column < 3 && (cellsStates & (1 << (i + 1))) === 0) {
        possibleMoves[countOfMoves] = (1 << i) | (1 << (i + 1));
        countOfMoves++;
        if (column < 2 && (cellsStates & (1 << (i + 2))) === 0) {
          possibleMoves[countOfMoves] =
            (1 << i) | (1 << (i + 1)) | (1 << (i + 2));
          countOfMoves++;
          if (column < 1 && (cellsStates & (1 << (i + 3))) === 0) {
            possibleMoves[countOfMoves] =
              (1 << i) | (1 << (i + 1)) | (1 << (i + 2)) | (1 << (i + 3));
            countOfMoves++;
          }
        }
      }
      if (row < 3 && (cellsStates & (1 << (i + 4))) === 0) {
        possibleMoves[countOfMoves] = (1 << i) | (1 << (i + 4));
        countOfMoves++;
        if (row < 2 && (cellsStates & (1 << (i + 8))) === 0) {
          possibleMoves[countOfMoves] =
            (1 << i) | (1 << (i + 4)) | (1 << (i + 8));
          countOfMoves++;
          if (row < 1 && (cellsStates & (1 << (i + 12))) === 0) {
            possibleMoves[countOfMoves] =
              (1 << i) | (1 << (i + 4)) | (1 << (i + 8)) | (1 << (i + 12));
            countOfMoves++;
          }
        }
      }
    }
  }
  possibleMoves[64] = countOfMoves;
  return possibleMoves;
}
