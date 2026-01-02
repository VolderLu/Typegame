interface HUDProps {
  timeLeft: number; // 秒
  currentIndex: number; // 當前題號（0-based）
  total: number; // 總題數
  streak: number; // 連擊
  score: number; // 分數
}

export default function HUD({ timeLeft, currentIndex, total, streak, score }: HUDProps) {
  // 格式化時間 MM:SS
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeStr = `${minutes}:${seconds.toString().padStart(2, '0')}`;

  // 時間警告（少於 60 秒變紅）
  const timeColor = timeLeft < 60 ? 'text-red-500' : 'text-white';

  return (
    <div className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-4">
      {/* 倒數計時 */}
      <div className="bg-gray-800/80 px-4 py-3 rounded-lg text-center">
        <p className="text-xs text-gray-400 mb-1">時間</p>
        <p className={`text-2xl font-bold ${timeColor}`}>{timeStr}</p>
      </div>

      {/* 進度 */}
      <div className="bg-gray-800/80 px-4 py-3 rounded-lg text-center">
        <p className="text-xs text-gray-400 mb-1">進度</p>
        <p className="text-2xl font-bold text-white">
          {currentIndex + 1}/{total}
        </p>
      </div>

      {/* 連擊 */}
      <div className="bg-gray-800/80 px-4 py-3 rounded-lg text-center">
        <p className="text-xs text-gray-400 mb-1">連擊</p>
        <p className="text-2xl font-bold text-yellow-400">
          {streak > 0 ? `${streak}x` : '-'}
        </p>
      </div>

      {/* 分數 */}
      <div className="bg-gray-800/80 px-4 py-3 rounded-lg text-center">
        <p className="text-xs text-gray-400 mb-1">分數</p>
        <p className="text-2xl font-bold text-blue-400">{score}</p>
      </div>
    </div>
  );
}
