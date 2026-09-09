import { Dispatch, SetStateAction } from 'react';
import Cell from '@/components/game/Cell';
import { ButtonState, GameState } from '@/lib/types';

interface BoardProps {
  cells: ButtonState[];
  setCells: Dispatch<SetStateAction<ButtonState[]>>;
  gameState: GameState;
  setGameState: Dispatch<SetStateAction<GameState>>;
  botMove: (buttonStates: ButtonState[]) => void;
}

export default function Board({
  cells,
  setCells,
  gameState,
  setGameState,
  botMove,
}: BoardProps) {
  const handleClick = (buttonId: number) => {
    const buttonsStates = [...cells];
    const state = buttonsStates[buttonId];
    if (state === 'NotReadyToMove') {
      getCellsToState(
        ['Selected', 'ReadyToMove'],
        'NotReadyToMove',
        buttonsStates
      );
      handleSelect(buttonId, buttonsStates);
      setCells(buttonsStates);
    } else if (state === 'ReadyToMove') {
      setGameState('BotTurn');
      getCellsToState(['ReadyToMove'], 'NotReadyToMove', buttonsStates);
      console.log(
        'ТИП ДАННЫХ:',
        Array.isArray(buttonsStates) ? 'Массив' : typeof buttonsStates,
        buttonsStates
      );
      handleMove(buttonsStates.indexOf('Selected'), buttonId, buttonsStates);
      setCells(buttonsStates);
      botMove(buttonsStates);
    } else {
      setGameState('BotTurn');
      getCellsToState(['ReadyToMove'], 'NotReadyToMove', buttonsStates);
      buttonsStates[buttonId] = 'Disabled';
      setCells(buttonsStates);
      botMove(buttonsStates);
    }
  };

  return (
    <div className="grid aspect-square w-full grid-cols-4 grid-rows-4 md:h-full">
      {Array.from({ length: 16 }).map((_, i) => {
        const buttonId = i + 1;
        return (
          <Cell
            key={buttonId}
            id={buttonId.toString()}
            buttonState={cells[buttonId]}
            gameState={gameState}
            onClick={() => handleClick(buttonId)}
          />
        );
      })}
    </div>
  );
}

function getCellsToState(
  statesToSet: ButtonState[],
  newState: ButtonState,
  buttonsStates: ButtonState[]
) {
  for (let id = 1; id < buttonsStates.length; id++) {
    if (statesToSet.includes(buttonsStates[id])) {
      buttonsStates[id] = newState;
    }
  }
}

function handleSelect(selectedId: number, buttonsStates: ButtonState[]) {
  buttonsStates[selectedId] = 'Selected';
  const startRow = Math.ceil(selectedId / 4);
  const directions = [
    [1, true],
    [-1, true],
    [4, false],
    [-4, false],
  ] as const;
  for (const [step, checkRow] of directions) {
    for (let id = selectedId + step; id >= 1 && id <= 16; id += step) {
      if (
        (checkRow && Math.ceil(id / 4) !== startRow) ||
        buttonsStates[id] === 'Disabled'
      )
        break;
      buttonsStates[id] = 'ReadyToMove';
    }
  }
}

function handleMove(
  selectedId: number,
  readyToMoveId: number,
  buttonsStates: ButtonState[]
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
    buttonsStates[id] = 'Disabled';
  }
}
