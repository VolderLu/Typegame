import { useLocation, useNavigate, Link } from 'react-router-dom';
import type { SessionResult } from '../game/types';
import { getPersonalBest } from '../game/storage';

export default function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result as SessionResult | undefined;

  if (!result) {
    // 如果沒有結果資料，重定向到首頁
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">找不到結果</h1>
          <Link to="/" className="text-blue-400 hover:underline">
            返回首頁
          </Link>
        </div>
      </div>
    );
  }

  const personalBest = getPersonalBest();
  const isNewRecord = personalBest && result.kpm >= personalBest.kpm;

  const handlePlayAgain = () => {
    navigate('/play');
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-8">
      <div className="max-w-2xl w-full">
        {/* 標題 */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-2">完成！</h1>
          {isNewRecord && (
            <p className="text-2xl text-yellow-400 animate-pulse">
              🎉 新紀錄！
            </p>
          )}
        </div>

        {/* 主要指標 */}
        <div className="bg-gray-800/60 rounded-2xl p-8 mb-6">
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="text-center">
              <p className="text-sm text-gray-400 mb-1">KPM</p>
              <p className="text-4xl font-bold text-blue-400">{result.kpm}</p>
              <p className="text-xs text-gray-500 mt-1">關鍵字/分鐘</p>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-400 mb-1">CPM</p>
              <p className="text-4xl font-bold text-green-400">{result.cpm}</p>
              <p className="text-xs text-gray-500 mt-1">字元/分鐘</p>
            </div>
          </div>

          {/* 次要指標 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-700">
            <div className="text-center">
              <p className="text-xs text-gray-400 mb-1">正確率</p>
              <p className="text-xl font-bold text-white">
                {result.correct}/{result.total}
              </p>
              <p className="text-xs text-gray-500">
                {Math.round((result.correct / result.total) * 100)}%
              </p>
            </div>

            <div className="text-center">
              <p className="text-xs text-gray-400 mb-1">最高連擊</p>
              <p className="text-xl font-bold text-yellow-400">
                {result.bestStreak}x
              </p>
            </div>

            <div className="text-center">
              <p className="text-xs text-gray-400 mb-1">平均時間</p>
              <p className="text-xl font-bold text-white">
                {result.avgTimePerKill.toFixed(1)}s
              </p>
            </div>

            <div className="text-center">
              <p className="text-xs text-gray-400 mb-1">總分</p>
              <p className="text-xl font-bold text-purple-400">
                {result.score}
              </p>
            </div>
          </div>
        </div>

        {/* 個人最佳 */}
        {personalBest && (
          <div className="bg-gray-800/40 rounded-lg p-4 mb-6 text-center">
            <p className="text-sm text-gray-400 mb-2">個人最佳 KPM</p>
            <p className="text-2xl font-bold text-yellow-400">
              {personalBest.kpm}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {personalBest.date}
            </p>
          </div>
        )}

        {/* 按鈕 */}
        <div className="flex flex-col gap-3">
          <button
            onClick={handlePlayAgain}
            className="w-full px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-semibold transition-colors"
          >
            再玩一次
          </button>

          <Link
            to="/history"
            className="w-full px-8 py-4 bg-gray-700 hover:bg-gray-600 rounded-lg text-lg font-semibold transition-colors text-center"
          >
            查看歷史記錄
          </Link>

          <Link
            to="/"
            className="w-full px-8 py-4 text-gray-400 hover:text-white transition-colors text-center"
          >
            返回首頁
          </Link>
        </div>
      </div>
    </div>
  );
}
