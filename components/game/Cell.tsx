import { cn } from '@/lib/utils';
import { type GameState, type ButtonState } from '@/lib/types';

export interface CellProps {
  id: string;
  buttonState: ButtonState;
  gameState: GameState;
  onClick: () => void;
}

export default function Cell({
  id,
  buttonState,
  gameState,
  onClick,
}: CellProps) {
  return (
    <button
      id={id}
      className={cn(
        'border border-white/10 transition disabled:bg-black',
        buttonState === 'Selected' && 'bg-indigo-300',
        buttonState === 'ReadyToMove' && 'bg-indigo-700 hover:bg-indigo-600',
        buttonState === 'NotReadyToMove' && 'bg-indigo-800 hover:bg-indigo-900',
        gameState === 'BotTurn' &&
          buttonState === 'NotReadyToMove' &&
          'disabled:bg-gray-800'
      )}
      disabled={buttonState === 'Disabled' || gameState === 'BotTurn'}
      onClick={onClick}
    />
  );
}
