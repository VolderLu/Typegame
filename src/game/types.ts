// 關鍵字資料結構
export interface Keyword {
  id: string;
  text: string;
  category: string;
  difficulty: 1 | 2 | 3;
  sourceHint?: string;
}

// 題目（每隻怪）
export interface Question {
  keyword: Keyword;
  startTime: number;
  endTime?: number;
  isCorrect?: boolean;
  userInput?: string;
}

// 遊戲狀態
export type GameStatus = 'idle' | 'playing' | 'finished';

// 遊戲 Session 狀態
export interface GameSession {
  status: GameStatus;
  questions: Question[];
  currentIndex: number;
  timeLeft: number; // 秒
  streak: number;
  correctCount: number;
  charCountCorrect: number;
  score: number;
  startTime?: number;
  endTime?: number;
}

// Session 結果統計
export interface SessionResult {
  date: string; // YYYY-MM-DD
  timestamp: number;
  correct: number; // 正確數 (0-30)
  total: number; // 總題數 (30)
  kpm: number; // Keywords Per Minute
  cpm: number; // Characters Per Minute
  bestStreak: number; // 最高連擊
  avgTimePerKill: number; // 平均每題時間（秒，只計正確）
  duration: number; // 實際耗時（秒）
  score: number;
}

// Keywords 資料檔格式
export interface KeywordsData {
  version: string;
  keywords: Keyword[];
}
