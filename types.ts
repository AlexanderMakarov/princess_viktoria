
export enum TileType {
  FLOOR = 'FLOOR',
  WALL = 'WALL',
  CRYSTAL = 'CRYSTAL',
  EXIT = 'EXIT'
}

export interface Position {
  x: number;
  y: number;
}

export interface GameState {
  level: number;
  crystals: number;
  playerPos: Position;
  maze: TileType[][];
  isGameOver: boolean;
  isLevelComplete: boolean;
}

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
