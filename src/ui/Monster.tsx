import type { Keyword } from '../game/types';
import { getMonsterVariant } from '../skins/default';

interface MonsterProps {
  keyword: Keyword;
}

export default function Monster({ keyword }: MonsterProps) {
  const variant = getMonsterVariant(keyword.difficulty);

  return (
    <div className="flex flex-col items-center gap-4 animate-float">
      {/* 怪物圖示 */}
      <div
        className="monster-body"
        style={{
          fontSize: variant.size,
          filter: variant.shadowColor
            ? `drop-shadow(0 4px 20px ${variant.shadowColor})`
            : undefined,
        }}
      >
        {variant.type === 'emoji' && <span>{variant.content}</span>}
      </div>

      {/* 關鍵字顯示 */}
      <div className="bg-gray-800/90 px-8 py-4 rounded-xl border-2 border-blue-500/50">
        <p className="text-4xl font-bold text-white tracking-wider">
          {keyword.text}
        </p>
      </div>

      {/* 難度指示 */}
      <div className="flex gap-1">
        {Array.from({ length: keyword.difficulty }).map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-yellow-400"
          />
        ))}
      </div>
    </div>
  );
}
