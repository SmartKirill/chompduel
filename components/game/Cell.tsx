import { cn } from '@/lib/utils';
import { ButtonState } from '@/app/game/page';

export interface CellProps {
  id: string;
  state: ButtonState;
  onClick: () => void;
}

export default function Cell({ id, state, onClick }: CellProps) {
  return (
    <button
      id={id}
      className={cn(
        'border border-white/10 transition disabled:bg-black',
        state === ButtonState.Selected && 'bg-indigo-300',
        state === ButtonState.ReadyToMove &&
          'bg-indigo-700 hover:bg-indigo-600',
        state === ButtonState.NotReadyToMove &&
          'bg-indigo-800 hover:bg-indigo-900'
      )}
      disabled={state === ButtonState.Disabled}
      onClick={onClick}
    />
  );
}
