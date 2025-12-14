export interface GameState {
  army: number;
  gold: number;
  population: number;
  faith: number;
  year: number;
  isGameOver: boolean;
  gameOverReason: string | null;
  characterName: string;
}

export interface Impact {
  army?: number;
  gold?: number;
  population?: number;
  faith?: number;
}

export interface GameCard {
  id: string;
  text: string;
  character: string;
  subtext?: string;
  yesLabel: string;
  noLabel: string;
  yesImpact: Impact;
  noImpact: Impact;
  imageKeyword?: string; // used to fetch placeholder image
  visualDescription: string; // used for AI generation
}

export enum Screen {
  MENU = 'MENU',
  GAME = 'GAME',
  TUTORIAL = 'TUTORIAL'
}