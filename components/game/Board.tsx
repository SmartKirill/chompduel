import { Dispatch, SetStateAction } from 'react';
import Cell from '@/components/game/Cell';
import { CellState, GameState } from '@/lib/types';

interface BoardProps {
  cells: CellState[];
  setCells: Dispatch<SetStateAction<CellState[]>>;
  gameState: GameState;
  setGameState: Dispatch<SetStateAction<GameState>>;
  botMove: (cellsStates: CellState[]) => void;
}

export default function Board({
  cells,
  setCells,
  gameState,
  setGameState,
  botMove,
}: BoardProps) {
  const handleClick = (cellId: number) => {
    const cellsStates = [...cells];
    const state = cellsStates[cellId];
    if (state === 'NotReadyToMove') {
      getCellsToState(
        ['Selected', 'ReadyToMove'],
        'NotReadyToMove',
        cellsStates
      );
      handleSelect(cellId, cellsStates);
      setCells(cellsStates);
    } else if (state === 'ReadyToMove') {
      setGameState('BotTurn');
      getCellsToState(['ReadyToMove'], 'NotReadyToMove', cellsStates);
      handleMove(cellsStates.indexOf('Selected'), cellId, cellsStates);
      setCells(cellsStates);
      if (cellsStates.includes('NotReadyToMove')) {
        botMove(cellsStates);
      } else {
        setGameState('BotWin');
      }
    } else {
      setGameState('BotTurn');
      getCellsToState(['ReadyToMove'], 'NotReadyToMove', cellsStates);
      cellsStates[cellId] = 'Disabled';
      setCells(cellsStates);
      if (cellsStates.includes('NotReadyToMove')) {
        botMove(cellsStates);
      } else {
        setGameState('BotWin');
      }
    }
  };

  return (
    <div className="grid aspect-square w-full grid-cols-4 grid-rows-4 md:h-full">
      {Array.from({ length: 16 }).map((_, i) => {
        const cellId = i;
        return (
          <Cell
            key={cellId}
            cellState={cells[cellId]}
            gameState={gameState}
            onClick={() => handleClick(cellId)}
          />
        );
      })}
    </div>
  );
}

function getCellsToState(
  statesToSet: CellState[],
  newState: CellState,
  cellsStates: CellState[]
) {
  for (let id = 0; id < cellsStates.length; id++) {
    if (statesToSet.includes(cellsStates[id])) {
      cellsStates[id] = newState;
    }
  }
}

function handleSelect(selectedId: number, cellsStates: CellState[]) {
  cellsStates[selectedId] = 'Selected';
  const startRow = Math.floor(selectedId / 4);
  const directions = [
    [1, true],
    [-1, true],
    [4, false],
    [-4, false],
  ] as const;
  for (const [step, checkRow] of directions) {
    for (let id = selectedId + step; id >= 0 && id <= 15; id += step) {
      if (
        (checkRow && Math.floor(id / 4) !== startRow) ||
        cellsStates[id] === 'Disabled'
      )
        break;
      cellsStates[id] = 'ReadyToMove';
    }
  }
}

function handleMove(
  selectedId: number,
  readyToMoveId: number,
  cellsStates: CellState[]
) {
  const step =
    (readyToMoveId - selectedId) % 4 === 0
      ? readyToMoveId > selectedId
        ? 4
        : -4
      : readyToMoveId > selectedId
        ? 1
        : -1;
  for (let id = selectedId; id !== readyToMoveId + step; id += step) {
    cellsStates[id] = 'Disabled';
  }
}
