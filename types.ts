
export interface LevelData {
  id: string;
  title: string;
  description: string;
  color: string;
  image: string;
}

export interface GameState {
  currentLevel: number;
  scrollProgress: number;
  wisdom: string;
}
