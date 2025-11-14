
export enum AppScreen {
  SPLASH,
  AUTH,
  ONBOARDING_USERNAME,
  ONBOARDING_AVATAR,
  HOME,
  MYCODEX,
  MYCODEX_DETAIL,
  LEADERBOARD,
  FRIENDS,
  PROFILE,
  MATCHMAKING,
  GAME_VS,
  GAME_ROUND,
  GAME_SUMMARY,
  CONTRIBUTE,
  VETTING_QUEUE,
  REVIEW_MISTAKES
}

export enum Rank {
  SPORE = "Spore",
  MYCELIUM = "Mycelium",
  PINHEAD = "Pinhead",
  FORAGER = "Forager",
  EXPERT = "Expert",
  MYCOLOGIST = "Mycologist",
}

export interface User {
  id: string;
  username: string;
  avatarUrl: string;
  rank: Rank;
  xp: number;
  wins: number;
  losses: number;
  mycodexCompletion: number;
}

export interface Mushroom {
  id: string;
  scientificName: string;
  commonName: string;
  edibility: 'Choice' | 'Edible' | 'Inedible' | 'Poisonous';
  keyIdentifiers: string[];
  habitat: string;
  images: string[];
  discovered: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  user: User;
}

export interface GameHistoryEntry {
  opponent: User;
  result: 'VICTORY' | 'DEFEAT';
  xpChange: number;
}
