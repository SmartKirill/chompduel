'use client';

import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Dispatch, SetStateAction } from 'react';
import { GameState } from '@/lib/types';

interface SliderProps {
  gameState: GameState;
  value: number[];
  setValue: Dispatch<SetStateAction<number[]>>;
}

export default function DepthOfThoughtSlider({
  gameState,
  value,
  setValue,
}: SliderProps) {
  return (
    <div>
      <div className="mb-1 flex justify-between">
        <Label htmlFor="depth-of-thought-slider">Глубина мышления бота</Label>
        <span className="text-sm">{value}</span>
      </div>
      <Slider
        id="depth-of-thought-slider"
        defaultValue={value}
        max={7}
        min={1}
        step={1}
        disabled={
          gameState !== 'NotStarted' &&
          gameState !== 'BotWin' &&
          gameState !== 'PlayerWin'
        }
        onValueChange={(value) => setValue(value)}
      />
    </div>
  );
}
