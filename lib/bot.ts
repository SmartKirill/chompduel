const allMoves = [
  [1],
  [2],
  [3],
  [4],
  [5],
  [6],
  [7],
  [8],
  [9],
  [10],
  [11],
  [12],
  [13],
  [14],
  [15],
  [16],
  [1, 2],
  [1, 2, 3],
  [1, 2, 3, 4],
  [2, 3],
  [2, 3, 4],
  [3, 4],
  [5, 6],
  [5, 6, 7],
  [5, 6, 7, 8],
  [6, 7],
  [6, 7, 8],
  [7, 8],
  [9, 10],
  [9, 10, 11],
  [9, 10, 11, 12],
  [10, 11],
  [10, 11, 12],
  [11, 12],
  [13, 14],
  [13, 14, 15],
  [13, 14, 15, 16],
  [14, 15],
  [14, 15, 16],
  [15, 16],
  [1, 5],
  [1, 5, 9],
  [1, 5, 9, 13],
  [5, 9],
  [5, 9, 13],
  [9, 13],
  [2, 6],
  [2, 6, 10],
  [2, 6, 10, 14],
  [6, 10],
  [6, 10, 14],
  [10, 14],
  [3, 7],
  [3, 7, 11],
  [3, 7, 11, 15],
  [7, 11],
  [7, 11, 15],
  [11, 15],
  [4, 8],
  [4, 8, 12],
  [4, 8, 12, 16],
  [8, 12],
  [8, 12, 16],
  [12, 16],
];

export function getBestMoves(
  disableds: number[],
  maxDepth: number,
  depth: number = 0
) {
  const possibleMoves = getPossibleMoves(disableds);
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
    const result = getBestMoves(
      [...disableds, ...possibleMoves[i]],
      maxDepth,
      depth + 1
    );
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

export function getPossibleMoves(disableds: number[]): Array<Array<number>> {
  return allMoves
    .filter((singleMove) => !singleMove.some((num) => disableds.includes(num)))
    .map((innerArray) => [...innerArray]);
}
