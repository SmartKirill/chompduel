import { cn } from '@/lib/utils';
import { type GameState, type CellState } from '@/lib/types';

export interface CellProps {
  cellState: CellState;
  gameState: GameState;
  onClick: () => void;
}

export default function Cell({ cellState, gameState, onClick }: CellProps) {
  return (
    <button
      className={cn(
        'border border-white/10 transition disabled:bg-black',
        cellState === 'Selected' && 'bg-indigo-300',
        cellState === 'ReadyToMove' && 'bg-indigo-700 hover:bg-indigo-600',
        cellState === 'NotReadyToMove' && 'bg-indigo-800 hover:bg-indigo-900',
        gameState === 'BotTurn' &&
          cellState === 'NotReadyToMove' &&
          'disabled:bg-gray-800'
      )}
      disabled={cellState === 'Disabled' || gameState === 'BotTurn'}
      onClick={onClick}
    />
  );
}
