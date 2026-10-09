import {
  Combobox,
  ComboboxContent,
  ComboboxItem,
  ComboboxList,
  ComboboxInput,
} from '@/components/ui/combobox';
import { Label } from '@/components/ui/label';
import { GameState, WhoStartState } from '@/lib/types';
import { Dispatch, SetStateAction } from 'react';

interface ComboboxProps {
  gameState: GameState;
  setValue: Dispatch<SetStateAction<WhoStartState>>;
}

export default function WhoStartCombobox({
  gameState,
  setValue,
}: ComboboxProps) {
  const comboboxItems = Object.values(WhoStartState);
  return (
    <div>
      <Label className="mb-1" id="who-start-combobox">
        Начало игры:
      </Label>
      <Combobox
        id="who-start-combobox"
        items={comboboxItems}
        disabled={
          gameState !== 'NotStarted' &&
          gameState !== 'BotWin' &&
          gameState !== 'PlayerWin'
        }
        onValueChange={(value) => {
          setValue(value as WhoStartState);
        }}
      >
        <ComboboxInput readOnly />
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
  );
}
