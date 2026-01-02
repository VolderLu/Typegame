import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center max-w-2xl px-4">
        <h1 className="text-5xl font-bold mb-4">注音打字遊戲</h1>
        <p className="text-xl text-gray-400 mb-8">
          每天5分鐘，提升注音中文輸入速度
        </p>

        <div className="flex flex-col gap-4 max-w-sm mx-auto">
          <Link
            to="/play"
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-semibold transition-colors"
          >
            開始打怪
          </Link>

          <Link
            to="/history"
            className="px-8 py-4 bg-gray-700 hover:bg-gray-600 rounded-lg text-lg font-semibold transition-colors"
          >
            歷史記錄
          </Link>
        </div>
      </div>
    </div>
  );
}
