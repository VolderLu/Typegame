import { useState, useEffect, useRef } from 'react';

interface InputBoxProps {
  onSubmit: (value: string) => void;
  disabled?: boolean;
  autoFocus?: boolean;
}

export default function InputBox({ onSubmit, disabled = false, autoFocus = true }: InputBoxProps) {
  const [value, setValue] = useState('');
  const [isComposing, setIsComposing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // 自動 focus
  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  // 保持 focus（即使點擊其他地方）
  useEffect(() => {
    const handleFocus = () => {
      if (!disabled && inputRef.current) {
        inputRef.current.focus();
      }
    };

    // 每次點擊都重新聚焦
    document.addEventListener('click', handleFocus);
    return () => document.removeEventListener('click', handleFocus);
  }, [disabled]);

  const handleCompositionStart = () => {
    setIsComposing(true);
  };

  const handleCompositionEnd = () => {
    setIsComposing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // 只有在非組字狀態且按下 Enter 才提交
    if (e.key === 'Enter' && !isComposing) {
      e.preventDefault();
      const trimmedValue = value.trim();
      if (trimmedValue) {
        onSubmit(trimmedValue);
        setValue(''); // 清空輸入框
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return (
    <div className="w-full max-w-2xl">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onCompositionStart={handleCompositionStart}
        onCompositionEnd={handleCompositionEnd}
        disabled={disabled}
        className="w-full px-6 py-4 text-2xl text-center rounded-lg border-2 border-blue-500 bg-gray-800 text-white focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
        placeholder="輸入關鍵字後按 Enter..."
      />
      <p className="mt-2 text-sm text-gray-400 text-center">
        按 Enter 提交答案
      </p>
    </div>
  );
}
