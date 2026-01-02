import { Link } from 'react-router-dom';
import { getLast14DaysBest, getPersonalBest, getAllSessionResults } from '../game/storage';
import LineChart from '../ui/LineChart';

export default function HistoryPage() {
  const last14Days = getLast14DaysBest();
  const personalBest = getPersonalBest();
  const allSessions = getAllSessionResults();

  const chartData = last14Days.map((d) => ({
    date: d.date,
    value: d.kpm,
  }));

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        {/* 標題 */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">歷史記錄</h1>
          <Link
            to="/"
            className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
          >
            返回首頁
          </Link>
        </div>

        {/* 個人最佳 */}
        {personalBest && (
          <div className="bg-gradient-to-r from-yellow-900/30 to-yellow-800/30 border-2 border-yellow-500/50 rounded-2xl p-6 mb-8">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">
              🏆 個人最佳紀錄
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-400">KPM</p>
                <p className="text-3xl font-bold text-yellow-400">
                  {personalBest.kpm}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400">CPM</p>
                <p className="text-3xl font-bold text-green-400">
                  {personalBest.cpm}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400">正確率</p>
                <p className="text-3xl font-bold text-white">
                  {Math.round((personalBest.correct / personalBest.total) * 100)}%
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400">日期</p>
                <p className="text-lg font-bold text-white">
                  {personalBest.date}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 最近 14 天趨勢 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">最近 14 天趨勢</h2>
          {last14Days.length > 0 ? (
            <LineChart
              data={chartData}
              label="KPM (關鍵字/分鐘)"
              width={Math.min(800, window.innerWidth - 80)}
              height={300}
              color="#3b82f6"
            />
          ) : (
            <div className="bg-gray-800/40 rounded-lg p-8 text-center">
              <p className="text-gray-400">尚無歷史資料</p>
              <Link
                to="/play"
                className="inline-block mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                開始第一場遊戲
              </Link>
            </div>
          )}
        </div>

        {/* 統計摘要 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">統計摘要</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-gray-800/40 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-400 mb-1">總遊戲次數</p>
              <p className="text-3xl font-bold text-blue-400">
                {allSessions.length}
              </p>
            </div>

            {allSessions.length > 0 && (
              <>
                <div className="bg-gray-800/40 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-400 mb-1">平均 KPM</p>
                  <p className="text-3xl font-bold text-green-400">
                    {(
                      allSessions.reduce((sum, s) => sum + s.kpm, 0) /
                      allSessions.length
                    ).toFixed(1)}
                  </p>
                </div>

                <div className="bg-gray-800/40 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-400 mb-1">平均正確率</p>
                  <p className="text-3xl font-bold text-yellow-400">
                    {Math.round(
                      (allSessions.reduce(
                        (sum, s) => sum + s.correct / s.total,
                        0
                      ) /
                        allSessions.length) *
                        100
                    )}
                    %
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* 近期記錄列表 */}
        {allSessions.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4">近期記錄</h2>
            <div className="space-y-2">
              {allSessions
                .slice()
                .reverse()
                .slice(0, 10)
                .map((session, i) => (
                  <div
                    key={i}
                    className="bg-gray-800/40 rounded-lg p-4 flex items-center justify-between hover:bg-gray-800/60 transition-colors"
                  >
                    <div>
                      <p className="font-semibold">{session.date}</p>
                      <p className="text-sm text-gray-400">
                        {session.correct}/{session.total} 正確
                      </p>
                    </div>
                    <div className="flex gap-6 text-right">
                      <div>
                        <p className="text-sm text-gray-400">KPM</p>
                        <p className="text-xl font-bold text-blue-400">
                          {session.kpm}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">CPM</p>
                        <p className="text-xl font-bold text-green-400">
                          {session.cpm}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">連擊</p>
                        <p className="text-xl font-bold text-yellow-400">
                          {session.bestStreak}x
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
