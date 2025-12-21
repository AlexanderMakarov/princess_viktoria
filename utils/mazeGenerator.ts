
import { TileType } from '../types';

export const generateMaze = (size: number): TileType[][] => {
  const maze: TileType[][] = Array(size).fill(null).map(() => Array(size).fill(TileType.WALL));

  const isValid = (x: number, y: number) => x >= 1 && x < size - 1 && y >= 1 && y < size - 1;

  const carve = (x: number, y: number) => {
    maze[y][x] = TileType.FLOOR;

    const dirs = [
      [0, -2], [0, 2], [-2, 0], [2, 0]
    ].sort(() => Math.random() - 0.5);

    for (const [dx, dy] of dirs) {
      const nx = x + dx;
      const ny = y + dy;
      if (isValid(nx, ny) && maze[ny][nx] === TileType.WALL) {
        maze[y + dy / 2][x + dx / 2] = TileType.FLOOR;
        carve(nx, ny);
      }
    }
  };

  carve(1, 1);

  // Set entrance and exit
  maze[1][1] = TileType.FLOOR; 
  maze[size - 2][size - 2] = TileType.EXIT;

  // Ensure exit is reachable
  if (maze[size - 2][size - 3] === TileType.WALL && maze[size - 3][size - 2] === TileType.WALL) {
    maze[size - 2][size - 3] = TileType.FLOOR;
  }

  // Scatter crystals (1 to 2 crystals maximum)
  const maxCrystals = Math.floor(Math.random() * 2) + 1;
  let crystalsPlaced = 0;
  let attempts = 0;
  while (crystalsPlaced < maxCrystals && attempts < 200) {
    attempts++;
    const rx = Math.floor(Math.random() * (size - 2)) + 1;
    const ry = Math.floor(Math.random() * (size - 2)) + 1;
    if (maze[ry][rx] === TileType.FLOOR && !(rx === 1 && ry === 1) && !(rx === size - 2 && ry === size - 2)) {
      maze[ry][rx] = TileType.CRYSTAL;
      crystalsPlaced++;
    }
  }

  return maze;
};
