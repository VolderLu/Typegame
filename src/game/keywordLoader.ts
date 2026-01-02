import type { Keyword, KeywordsData } from './types';
import keywordsData from '../data/keywords.json';

// 載入並正規化關鍵字
export function loadKeywords(): Keyword[] {
  const data = keywordsData as KeywordsData;

  // 去重（以 text 為準）
  const uniqueMap = new Map<string, Keyword>();

  for (const kw of data.keywords) {
    // 自動補難度（如果缺失）
    let difficulty: 1 | 2 | 3 = kw.difficulty || 1;

    // 如果沒有設定難度，根據字數自動判定
    if (!kw.difficulty) {
      const len = kw.text.length;
      if (len <= 4) difficulty = 1;
      else if (len <= 8) difficulty = 2;
      else difficulty = 3;
    }

    const normalized: Keyword = {
      ...kw,
      difficulty,
    };

    // 只保留第一次出現的（去重）
    if (!uniqueMap.has(kw.text)) {
      uniqueMap.set(kw.text, normalized);
    }
  }

  return Array.from(uniqueMap.values());
}

// 根據難度篩選關鍵字
export function filterByDifficulty(
  keywords: Keyword[],
  difficulty: 1 | 2 | 3
): Keyword[] {
  return keywords.filter((kw) => kw.difficulty === difficulty);
}

// 隨機洗牌（Fisher-Yates）
export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
