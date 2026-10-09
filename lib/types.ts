export type CellState =
  'Selected' | 'ReadyToMove' | 'NotReadyToMove' | 'Disabled';

export type GameState =
  'NotStarted' | 'PlayerTurn' | 'BotTurn' | 'PlayerWin' | 'BotWin';

export enum WhoStartState {
  Random = 'Случайно(по умолчанию)',
  Bot = 'Бот',
  Player = 'Игрок',
}
