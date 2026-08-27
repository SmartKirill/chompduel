'use client';

import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

interface SliderProps {
  isPlaying: boolean;
  defaultValue: number[];
}

export default function DepthOfThouthSlider({
  isPlaying,
  defaultValue,
}: SliderProps) {
  const [value, setValue] = useState<number[]>(defaultValue);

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
        min={0}
        step={1}
        disabled={isPlaying}
        onValueChange={(value) => setValue(value)}
      />
    </div>
  );
}
