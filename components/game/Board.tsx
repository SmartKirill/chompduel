import { Dispatch, SetStateAction } from 'react';
import Cell from '@/components/game/Cell';
import { ButtonState } from '@/app/game/page';

interface BoardProps {
  cells: Record<number, ButtonState>;
  setCells: Dispatch<SetStateAction<Record<number, ButtonState>>>;
}

export default function Board({ cells, setCells }: BoardProps) {
  const setNotReadyToMove = (
    statesToNotReady: ButtonState[],
    buttonsStates: Record<number, ButtonState>
  ): Record<number, ButtonState> => {
    for (const [id, state] of Object.entries(buttonsStates)) {
      if (statesToNotReady.includes(state)) {
        buttonsStates[Number(id)] = ButtonState.NotReadyToMove;
      }
    }
    return buttonsStates;
  };

  const handleClick = (buttonId: number) => {
    setCells((prev) => {
      let buttonsStates = { ...prev };
      if (buttonsStates[buttonId] === ButtonState.NotReadyToMove) {
        buttonsStates = setNotReadyToMove(
          [ButtonState.Selected, ButtonState.ReadyToMove],
          buttonsStates
        );
        return handleSelect(buttonId, buttonsStates);
      }
      if (buttonsStates[buttonId] === ButtonState.ReadyToMove) {
        buttonsStates = setNotReadyToMove(
          [ButtonState.ReadyToMove],
          buttonsStates
        );
        return handleMove(
          Number(
            Object.keys(buttonsStates).find(
              (k) => buttonsStates[+k] === ButtonState.Selected
            )
          ),
          buttonId,
          buttonsStates
        );
      } else {
        buttonsStates = setNotReadyToMove(
          [ButtonState.ReadyToMove],
          buttonsStates
        );
        buttonsStates[buttonId] = ButtonState.Disabled;
        return buttonsStates;
      }
    });
  };

  const handleSelect = (
    selectedId: number,
    buttonsStates: Record<number, ButtonState>
  ) => {
    buttonsStates[selectedId] = ButtonState.Selected;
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
          buttonsStates[id] === ButtonState.Disabled
        )
          break;
        buttonsStates[id] = ButtonState.ReadyToMove;
      }
    }
    return buttonsStates;
  };

  const handleMove = (
    selectedId: number,
    readyToMoveId: number,
    buttonsStates: Record<number, ButtonState>
  ) => {
    const step =
      (readyToMoveId - selectedId) % 4 === 0
        ? readyToMoveId > selectedId
          ? 4
          : -4
        : readyToMoveId > selectedId
          ? 1
          : -1;
    for (let id = selectedId; id !== readyToMoveId + step; id += step) {
      buttonsStates[id] = ButtonState.Disabled;
    }
    return buttonsStates;
  };

  return (
    <div className="grid aspect-square w-full grid-cols-4 grid-rows-4 md:h-full">
      {Array.from({ length: 16 }).map((_, i) => {
        const buttonId = i + 1;
        return (
          <Cell
            key={buttonId}
            id={buttonId.toString()}
            state={cells[buttonId]}
            onClick={() => handleClick(buttonId)}
          />
        );
      })}
    </div>
  );
}
