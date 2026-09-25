'use client';

import Board from '@/components/game/Board';
import BackButton from '@/components/BackButton';
import DepthOfThoughtSlider from '@/components/game/DepthOfThoughtSlider';
import WhoStartCombobox from '@/components/game/WhoStartCombobox';
import { getBestMoves, getPossibleMoves } from '@/lib/bot';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { type ButtonState, type GameState, WhoStartState } from '@/lib/types';

function getCellsWithState(state: ButtonState) {
  return new Array<ButtonState>(17).fill(state);
}

export default function Page() {
  const [cells, setCells] = useState<ButtonState[]>(
    getCellsWithState('Disabled')
  );
  const [gameState, setGameState] = useState<GameState>('NotStarted');

  const [depthValue, setDepthValue] = useState<number[]>([2]);
  const [whoStart, setWhoStart] = useState<WhoStartState>(WhoStartState.Random);

  const botMove = (buttonStates: ButtonState[]) => {
    const disableds = new Array<number>();
    for (let i = 0; i < buttonStates.length; i++) {
      if (buttonStates[i] === 'Disabled') {
        disableds.push(i);
      }
    }
    const moves: Record<number, Array<number>> = {};
    const possibleMoves = getPossibleMoves(disableds);
    for (let i = 0; i < possibleMoves.length; i++) {
      moves[
        getBestMoves([...disableds, ...possibleMoves[i]], depthValue[0]) +
          Math.random() / 1000
      ] = possibleMoves[i];
    }
    const movesKeys = Object.keys(moves);
    let maxKey = 0;
    for (let i = 0; i < movesKeys.length; i++) {
      const key = Number(movesKeys[i]);
      if (maxKey < key) {
        maxKey = key;
      }
    }
    const bestMove = moves[maxKey];
    setTimeout(
      () => {
        setGameState('PlayerTurn');
        setCells((prev) => {
          const cells = [...prev];
          for (let i = 0; i < bestMove.length; i++) {
            cells[bestMove[i]] = 'Disabled';
          }
          return cells;
        });
      },
      Math.ceil(Math.random() * 400 + 400)
    );
  };

  const handleGameToggle = () => {
    if (gameState !== 'NotStarted') {
      setCells(getCellsWithState('Disabled'));
      setGameState('NotStarted');
    } else {
      const readyCells = getCellsWithState('NotReadyToMove');
      setCells(readyCells);
      if (
        (whoStart === WhoStartState.Random && Math.random() < 0.5) ||
        whoStart === WhoStartState.Player
      ) {
        setGameState('PlayerTurn');
      } else {
        setGameState('BotTurn');
        botMove(readyCells);
      }
    }
  };

  return (
    <div className="flex h-screen w-full flex-col bg-gray-900 text-white md:flex-row">
      <BackButton className="m-2" />
      <div className="flex h-full w-full items-center justify-center p-2 md:w-2/3 md:p-4">
        <div className="relative w-full max-w-80 overflow-hidden rounded-2xl shadow-2xl md:h-full md:max-w-fit">
          <Board
            cells={cells}
            setCells={setCells}
            gameState={gameState}
            setGameState={setGameState}
            botMove={botMove}
          />
        </div>
      </div>
      <div className="flex h-1/3 w-full flex-wrap items-center gap-4 border-b bg-gray-800 p-2 md:ml-auto md:h-full md:w-1/3 md:max-w-60">
        <div className="mt-2 mb-auto flex h-fit w-full flex-col gap-5">
          <DepthOfThoughtSlider
            gameState={gameState}
            value={depthValue}
            setValue={setDepthValue}
          />
          <WhoStartCombobox gameState={gameState} setValue={setWhoStart} />
        </div>

        <button
          className={cn(
            'mt-auto w-full rounded-lg p-2 font-bold transition hover:scale-[1.02] md:hover:scale-105',
            gameState !== 'NotStarted'
              ? 'bg-amber-700 hover:bg-amber-800'
              : 'bg-blue-700 hover:bg-blue-800'
          )}
          onClick={handleGameToggle}
        >
          {gameState !== 'NotStarted' ? 'Сдаться' : 'Начать'}
        </button>
      </div>
    </div>
  );
}
