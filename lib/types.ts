export type ButtonState =
  'Selected' | 'ReadyToMove' | 'NotReadyToMove' | 'Disabled';

export type GameState = 'NotStarted' | 'PlayerTurn' | 'BotTurn';

export enum WhoStartState {
  Random = 'Случайно(по умолчанию)',
  Bot = 'Бот',
  Player = 'Игрок',
}
