'use client';

import Board from '@/components/game/Board';
import BackButton from '@/components/BackButton';
import DepthOfThoughtSlider from '@/components/game/DepthOfThoughtSlider';
import WhoStartCombobox from '@/components/game/WhoStartCombobox';
import { getBestStateOfTheBoard } from '@/lib/bot';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { type CellState, type GameState, WhoStartState } from '@/lib/types';

function getCellsWithState(state: CellState) {
  return new Array<CellState>(16).fill(state);
}

export default function Page() {
  const timerToMoveRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [cells, setCells] = useState<CellState[]>(
    getCellsWithState('Disabled')
  );
  const [gameState, setGameState] = useState<GameState>('NotStarted');
  const [depthValue, setDepthValue] = useState<number[]>([2]);
  const [whoStart, setWhoStart] = useState<WhoStartState>(WhoStartState.Random);

  useEffect(() => {
    return () => {
      if (timerToMoveRef.current) clearTimeout(timerToMoveRef.current);
    };
  }, []);

  const botMove = (cellsStates: CellState[]) => {
    const newBestBoardState = getBestStateOfTheBoard(
      [...cellsStates],
      depthValue[0]
    );
    timerToMoveRef.current = setTimeout(
      () => {
        setCells(newBestBoardState);
        if (newBestBoardState.includes('NotReadyToMove')) {
          setGameState('PlayerTurn');
        } else {
          setGameState('PlayerWin');
        }
      },
      Math.ceil(Math.random() * 400 + 400)
    );
  };

  const handleGameToggle = () => {
    if (
      gameState !== 'NotStarted' &&
      gameState !== 'BotWin' &&
      gameState !== 'PlayerWin'
    ) {
      if (timerToMoveRef.current) {
        clearTimeout(timerToMoveRef.current);
      }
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
        // console.time('bot');
        botMove(readyCells);
        // console.timeEnd('bot');
      }
    }
  };

  return (
    <div className="flex h-screen w-full flex-col bg-gray-900 text-white md:flex-row">
      <BackButton className="m-2" />
      <div className="flex h-full w-full items-center justify-center p-2 md:w-2/3 md:p-4">
        <div
          className={cn(
            'relative w-full max-w-80 overflow-hidden rounded-2xl shadow-2xl md:h-full md:max-w-fit',
            gameState === 'BotWin' &&
              'shadow-[0_0_30px_5px_rgba(239,68,68,0.4)]',
            gameState === 'PlayerWin' &&
              'shadow-[0_0_30px_5px_rgba(34,197,94,0.4)]'
          )}
        >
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
              : 'bg-blue-700 hover:bg-blue-800',
            (gameState === 'BotWin' || gameState === 'PlayerWin') &&
              'bg-green-600 hover:bg-green-700'
          )}
          onClick={handleGameToggle}
        >
          {gameState === 'PlayerWin' || gameState === 'BotWin'
            ? 'Новая игра'
            : gameState !== 'NotStarted'
              ? 'Сдаться'
              : 'Начать'}
        </button>
      </div>
    </div>
  );
}
