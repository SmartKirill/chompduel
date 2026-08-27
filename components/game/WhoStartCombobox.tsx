import {
  Combobox,
  ComboboxContent,
  ComboboxItem,
  ComboboxList,
  ComboboxInput,
} from '@/components/ui/combobox';
import { Label } from '@/components/ui/label';

interface ComboboxProps {
  isPlaying: boolean;
}

export default function WhoStartCombobox({ isPlaying }: ComboboxProps) {
  const comboboxItems = ['Cлучайно(по умолчанию)', 'Бот', 'Игрок'] as const;

  return (
    <div>
      <Label className="mb-1" id="who-start-combobox">
        Начало игры:
      </Label>
      <Combobox
        id="who-start-combobox"
        items={comboboxItems}
        disabled={isPlaying}
        onInputValueChange={() => {}}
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
