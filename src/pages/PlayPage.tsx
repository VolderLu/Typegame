import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { GameSession } from '../game/types';
import { createSession, startSession, submitAnswer, tick, calculateResult } from '../game/gameState';
import { saveSessionResult } from '../game/storage';
import HUD from '../ui/HUD';
import Monster from '../ui/Monster';
import InputBox from '../ui/InputBox';

export default function PlayPage() {
  const navigate = useNavigate();
  const [session, setSession] = useState<GameSession>(() => createSession());
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState(false);

  // 開始遊戲
  useEffect(() => {
    if (session.status === 'idle') {
      setSession(startSession(session));
    }
  }, []);

  // 倒數計時
  useEffect(() => {
    if (session.status !== 'playing') return;

    const timer = setInterval(() => {
      setSession((prev) => tick(prev));
    }, 1000);

    return () => clearInterval(timer);
  }, [session.status]);

  // 遊戲結束，跳轉到結算頁
  useEffect(() => {
    if (session.status === 'finished') {
      const result = calculateResult(session);
      saveSessionResult(result);

      // 延遲 1 秒後跳轉
      setTimeout(() => {
        navigate('/result', { state: { result } });
      }, 1000);
    }
  }, [session.status, navigate]);

  const handleSubmit = (answer: string) => {
    if (session.status !== 'playing') return;

    const currentKeyword = session.questions[session.currentIndex].keyword.text;
    const isCorrect = answer === currentKeyword;

    // 更新狀態
    setSession((prev) => submitAnswer(prev, answer));

    // 顯示反饋
    setLastAnswerCorrect(isCorrect);
    setShowFeedback(true);

    // 如果錯誤，顯示正解 700ms
    if (!isCorrect) {
      setTimeout(() => {
        setShowFeedback(false);
      }, 700);
    } else {
      setShowFeedback(false);
    }
  };

  if (session.status === 'idle') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-xl">準備中...</p>
        </div>
      </div>
    );
  }

  if (session.status === 'finished') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">遊戲結束！</h1>
          <p className="text-xl text-gray-400">正在計算結果...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = session.questions[session.currentIndex];

  return (
    <div className="flex flex-col items-center justify-between min-h-screen p-8 gap-8">
      {/* HUD */}
      <div className="w-full flex justify-center">
        <HUD
          timeLeft={session.timeLeft}
          currentIndex={session.currentIndex}
          total={session.questions.length}
          streak={session.streak}
          score={session.score}
        />
      </div>

      {/* Monster */}
      <div className="flex-1 flex items-center justify-center">
        <Monster keyword={currentQuestion.keyword} />
      </div>

      {/* 錯誤反饋 */}
      {showFeedback && !lastAnswerCorrect && (
        <div className="bg-red-500/20 border-2 border-red-500 px-6 py-3 rounded-lg">
          <p className="text-red-400 text-lg">
            正解：{currentQuestion.keyword.text}
          </p>
        </div>
      )}

      {/* 輸入框 */}
      <div className="w-full flex justify-center">
        <InputBox
          onSubmit={handleSubmit}
          disabled={showFeedback}
          autoFocus={true}
        />
      </div>
    </div>
  );
}
