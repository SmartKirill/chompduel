'use client';

import Board from '@/components/game/Board';
import BackButton from '@/components/BackButton';
import DepthOfThouthSlider from '@/components/game/DepthOfThouthSlider';
import WhoStartCombobox from '@/components/game/WhoStartCombobox';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export enum ButtonState {
  Selected,
  ReadyToMove,
  NotReadyToMove,
  Disabled,
}

export default function Page() {
  const [cells, setCells] = useState<Record<number, ButtonState>>(
    Object.fromEntries(
      Array.from({ length: 16 }, (_, i) => [i + 1, ButtonState.Disabled])
    )
  );
  const [isPlaying, setIsPlaying] = useState(false);

  const generateCells = (state: ButtonState) => {
    return Object.fromEntries(
      Array.from({ length: 16 }, (_, i) => [i + 1, state])
    );
  };

  const handleGameToggle = () => {
    if (isPlaying) {
      setCells(generateCells(ButtonState.Disabled));
      setIsPlaying(false);
    } else {
      setCells(generateCells(ButtonState.NotReadyToMove));
      setIsPlaying(true);
    }
  };

  return (
    <div className="flex h-screen w-full flex-col bg-gray-900 text-white md:flex-row">
      <BackButton className="m-2" />
      <div className="flex h-full w-full items-center justify-center p-2 md:w-2/3 md:p-4">
        <div className="relative w-full max-w-80 overflow-hidden rounded-2xl shadow-2xl md:h-full md:max-w-fit">
          <Board cells={cells} setCells={setCells} />
        </div>
      </div>
      <div className="flex h-1/3 w-full flex-wrap items-center gap-4 border-b bg-gray-800 p-2 md:ml-auto md:h-full md:w-1/3 md:max-w-60">
        <div className="mt-2 mb-auto flex h-fit w-full flex-col gap-5">
          <DepthOfThouthSlider isPlaying={isPlaying} defaultValue={[2]} />
          <WhoStartCombobox isPlaying={isPlaying} />
        </div>

        <button
          className={cn(
            'mt-auto w-full rounded-lg p-2 font-bold transition hover:scale-[1.02] md:hover:scale-105',
            isPlaying
              ? 'bg-amber-700 hover:bg-amber-800'
              : 'bg-blue-700 hover:bg-blue-800'
          )}
          onClick={handleGameToggle}
        >
          {isPlaying ? 'Сдаться' : 'Начать'}
        </button>
      </div>
    </div>
  );
}
