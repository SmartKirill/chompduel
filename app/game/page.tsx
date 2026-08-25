'use client';

import Link from 'next/link';
import Board from '@/components/Board';
import { useState } from 'react';
import clsx from 'clsx';
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox';
import { Slider } from '@/components/ui/slider';

export enum ButtonState {
  Selected,
  ReadyToMove,
  NotReadyToMove,
  Disabled,
}

export default function Page() {
  const comboboxItems = ['Cлучайно(по умолчанию)', 'Бот', 'Игрок'] as const;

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
      <div className="flex">
        <Link
          href="../"
          className="m-2 flex h-10 w-30 items-center justify-center rounded-2xl bg-blue-950 p-2"
        >
          ←Назад
        </Link>
      </div>
      <div className="flex h-full w-full items-center justify-center p-2 md:w-2/3 md:p-4">
        <div className="relative w-full max-w-80 overflow-hidden rounded-2xl shadow-2xl md:h-full md:max-w-fit">
          <Board cells={cells} setCells={setCells} />
        </div>
      </div>
      <div className="flex h-1/3 w-full flex-wrap items-center gap-4 border-b bg-gray-800 p-2 md:ml-auto md:h-full md:w-1/3 md:max-w-60">
        <div className="mt-2 mb-auto flex h-fit w-full flex-col justify-between gap-3">
          <div>
            <Slider
              id="depth-of-thought-slider"
              defaultValue={[2]}
              max={7}
              min={0}
              step={1}
              disabled={isPlaying}
            />
          </div>
          <Combobox items={comboboxItems} disabled={isPlaying}>
            <ComboboxInput placeholder="Выберите кто ходит первый"></ComboboxInput>
            <ComboboxContent>
              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>

        <button
          className={clsx(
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
