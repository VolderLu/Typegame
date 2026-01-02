import type { Keyword } from './types';
import { loadKeywords, filterByDifficulty, shuffle } from './keywordLoader';

// 每日抽題配比
interface DifficultyRatio {
  [key: number]: number; // difficulty => percentage (0-100)
}

const DEFAULT_RATIO: DifficultyRatio = {
  1: 70, // 70% 簡單
  2: 25, // 25% 中等
  3: 5,  // 5% 困難
};

// 根據配比抽取 N 題
export function selectQuestions(
  totalCount: number = 30,
  ratio: DifficultyRatio = DEFAULT_RATIO
): Keyword[] {
  const allKeywords = loadKeywords();

  // 按難度分組
  const d1 = filterByDifficulty(allKeywords, 1);
  const d2 = filterByDifficulty(allKeywords, 2);
  const d3 = filterByDifficulty(allKeywords, 3);

  // 計算各難度應抽幾題
  const count1 = Math.round((totalCount * ratio[1]) / 100);
  const count2 = Math.round((totalCount * ratio[2]) / 100);
  const count3 = totalCount - count1 - count2; // 剩餘的給 d3

  // 隨機抽取
  const selected1 = shuffle(d1).slice(0, Math.min(count1, d1.length));
  const selected2 = shuffle(d2).slice(0, Math.min(count2, d2.length));
  const selected3 = shuffle(d3).slice(0, Math.min(count3, d3.length));

  // 合併並洗牌
  const selected = [...selected1, ...selected2, ...selected3];

  // 如果總數不足 30 題，從所有題庫中補充
  if (selected.length < totalCount) {
    const remaining = totalCount - selected.length;
    const available = allKeywords.filter(
      (kw) => !selected.find((s) => s.id === kw.id)
    );
    const extra = shuffle(available).slice(0, remaining);
    selected.push(...extra);
  }

  // 最終洗牌
  return shuffle(selected).slice(0, totalCount);
}
