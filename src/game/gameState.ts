import type { GameSession, Question, SessionResult } from './types';
import { selectQuestions } from './questionSelector';

const SESSION_TIME_LIMIT = 300; // 5分鐘 = 300秒

// 創建新的 Game Session
export function createSession(): GameSession {
  const keywords = selectQuestions(30);

  const questions: Question[] = keywords.map((kw) => ({
    keyword: kw,
    startTime: 0, // 將在題目顯示時設定
  }));

  return {
    status: 'idle',
    questions,
    currentIndex: 0,
    timeLeft: SESSION_TIME_LIMIT,
    streak: 0,
    correctCount: 0,
    charCountCorrect: 0,
    score: 0,
  };
}

// 開始遊戲
export function startSession(session: GameSession): GameSession {
  const now = Date.now();
  return {
    ...session,
    status: 'playing',
    startTime: now,
    questions: session.questions.map((q, i) =>
      i === 0 ? { ...q, startTime: now } : q
    ),
  };
}

// 計算單題分數
function calculateQuestionScore(
  keyword: string,
  streakMultiplier: number
): number {
  const base = 10 + 2 * keyword.length;
  return Math.round(base * streakMultiplier);
}

// 提交答案
export function submitAnswer(
  session: GameSession,
  userInput: string
): GameSession {
  if (session.status !== 'playing') return session;

  const currentQ = session.questions[session.currentIndex];
  const now = Date.now();
  const isCorrect = userInput.trim() === currentQ.keyword.text;

  // 更新當前題目
  const updatedQuestions = [...session.questions];
  updatedQuestions[session.currentIndex] = {
    ...currentQ,
    endTime: now,
    isCorrect,
    userInput,
  };

  // 更新連擊
  let newStreak = isCorrect ? session.streak + 1 : 0;

  // 連擊倍數（1.0 - 2.0）
  const streakMultiplier = Math.min(1.0 + newStreak * 0.1, 2.0);

  // 計分
  let scoreAdd = 0;
  let charAdd = 0;
  if (isCorrect) {
    scoreAdd = calculateQuestionScore(currentQ.keyword.text, streakMultiplier);
    charAdd = currentQ.keyword.text.length;
  }

  // 下一題 index
  const nextIndex = session.currentIndex + 1;
  const isFinished = nextIndex >= session.questions.length;

  // 設定下一題的 startTime
  if (!isFinished) {
    updatedQuestions[nextIndex] = {
      ...updatedQuestions[nextIndex],
      startTime: now,
    };
  }

  return {
    ...session,
    questions: updatedQuestions,
    currentIndex: nextIndex,
    streak: newStreak,
    correctCount: session.correctCount + (isCorrect ? 1 : 0),
    charCountCorrect: session.charCountCorrect + charAdd,
    score: session.score + scoreAdd,
    status: isFinished ? 'finished' : 'playing',
    endTime: isFinished ? now : session.endTime,
  };
}

// 時間到（強制結束）
export function timeUp(session: GameSession): GameSession {
  if (session.status !== 'playing') return session;

  return {
    ...session,
    status: 'finished',
    endTime: Date.now(),
    timeLeft: 0,
  };
}

// 每秒 tick（倒數計時）
export function tick(session: GameSession): GameSession {
  if (session.status !== 'playing') return session;

  const newTimeLeft = Math.max(0, session.timeLeft - 1);

  if (newTimeLeft === 0) {
    return timeUp(session);
  }

  return {
    ...session,
    timeLeft: newTimeLeft,
  };
}

// 計算結算結果
export function calculateResult(session: GameSession): SessionResult {
  if (!session.startTime || !session.endTime) {
    throw new Error('Session not finished');
  }

  const duration = Math.round((session.endTime - session.startTime) / 1000);
  const durationMinutes = duration / 60;

  // 計算平均每題時間（只計正確的）
  const correctQuestions = session.questions.filter((q) => q.isCorrect);
  const totalCorrectTime = correctQuestions.reduce((sum, q) => {
    if (q.startTime && q.endTime) {
      return sum + (q.endTime - q.startTime);
    }
    return sum;
  }, 0);
  const avgTimePerKill =
    correctQuestions.length > 0
      ? totalCorrectTime / correctQuestions.length / 1000
      : 0;

  // 計算 KPM / CPM
  const kpm = durationMinutes > 0 ? session.correctCount / durationMinutes : 0;
  const cpm =
    durationMinutes > 0 ? session.charCountCorrect / durationMinutes : 0;

  // 計算最高連擊
  let bestStreak = 0;
  let currentStreak = 0;
  for (const q of session.questions) {
    if (q.isCorrect) {
      currentStreak++;
      bestStreak = Math.max(bestStreak, currentStreak);
    } else {
      currentStreak = 0;
    }
  }

  return {
    date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
    timestamp: session.endTime,
    correct: session.correctCount,
    total: session.questions.length,
    kpm: Math.round(kpm * 10) / 10, // 四捨五入到小數一位
    cpm: Math.round(cpm * 10) / 10,
    bestStreak,
    avgTimePerKill: Math.round(avgTimePerKill * 10) / 10,
    duration,
    score: session.score,
  };
}
