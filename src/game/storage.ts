import type { SessionResult } from './types';

const STORAGE_KEY = 'typinggame.sessions';

// 儲存 Session 結果
export function saveSessionResult(result: SessionResult): void {
  try {
    const existing = getAllSessionResults();
    existing.push(result);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch (error) {
    console.error('Failed to save session result:', error);
  }
}

// 取得所有歷史記錄
export function getAllSessionResults(): SessionResult[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as SessionResult[];
  } catch (error) {
    console.error('Failed to load session results:', error);
    return [];
  }
}

// 取得最近 N 天的記錄
export function getRecentSessions(days: number = 14): SessionResult[] {
  const all = getAllSessionResults();
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  const cutoffStr = cutoffDate.toISOString().split('T')[0];

  return all.filter((result) => result.date >= cutoffStr);
}

// 取得某一天的最佳記錄
export function getBestSessionByDate(date: string): SessionResult | null {
  const all = getAllSessionResults();
  const sameDaySessions = all.filter((r) => r.date === date);

  if (sameDaySessions.length === 0) return null;

  // 以 KPM 為準找最佳
  return sameDaySessions.reduce((best, current) =>
    current.kpm > best.kpm ? current : best
  );
}

// 取得最近 14 天的每日最佳記錄（用於繪圖）
export interface DailyBest {
  date: string;
  kpm: number;
  cpm: number;
  bestStreak: number;
}

export function getLast14DaysBest(): DailyBest[] {
  const recent = getRecentSessions(14);

  // 按日期分組
  const grouped = new Map<string, SessionResult[]>();
  for (const session of recent) {
    const existing = grouped.get(session.date) || [];
    existing.push(session);
    grouped.set(session.date, existing);
  }

  // 每天取最佳
  const dailyBests: DailyBest[] = [];
  for (const [date, sessions] of grouped.entries()) {
    const best = sessions.reduce((b, c) => (c.kpm > b.kpm ? c : b));
    dailyBests.push({
      date,
      kpm: best.kpm,
      cpm: best.cpm,
      bestStreak: best.bestStreak,
    });
  }

  // 按日期排序
  return dailyBests.sort((a, b) => a.date.localeCompare(b.date));
}

// 取得個人最佳記錄
export function getPersonalBest(): SessionResult | null {
  const all = getAllSessionResults();
  if (all.length === 0) return null;

  return all.reduce((best, current) =>
    current.kpm > best.kpm ? current : best
  );
}

// 清空所有記錄（測試用）
export function clearAllSessions(): void {
  localStorage.removeItem(STORAGE_KEY);
}
