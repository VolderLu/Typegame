# 注音打字遊戲

一個幫助新同事練習注音中文輸入速度的遊戲化系統。

## 功能特色

- ✅ **注音 IME 友善**：完整支援注音輸入法，使用 `compositionstart/end` 處理組字狀態
- ✅ **30 題關鍵字練習**：每次遊戲從題庫中抽取 30 題，依難度配比（70% 簡單、25% 中等、5% 困難）
- ✅ **即時統計**：顯示 KPM（關鍵字/分鐘）、CPM（字元/分鐘）、連擊、分數等指標
- ✅ **歷史記錄**：使用 localStorage 保存歷史，顯示 14 天折線圖
- ✅ **可換皮膚**：遊戲邏輯與視覺完全分離，支援換皮膚

## 快速開始

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run dev
```

在瀏覽器中打開 `http://localhost:5173`

### 編譯生產版本

```bash
npm run build
```

### 預覽生產版本

```bash
npm run preview
```

## 使用說明

1. **開始遊戲**：點擊首頁的「開始打怪」按鈕
2. **打字遊戲**：
   - 畫面會顯示一個怪物和關鍵字
   - 用注音輸入法打出完整關鍵字
   - 按 **Enter** 提交答案
   - 正確擊倒怪物後會進入下一題
   - 錯誤會短暫顯示正解（700ms）
3. **時間限制**：5 分鐘（300 秒）或完成 30 題
4. **查看結果**：遊戲結束後自動跳轉到結算頁面
5. **歷史記錄**：點擊「歷史記錄」查看過去 14 天的進度

## 專案結構

```
src/
├── data/              # 資料檔案
│   └── keywords.json  # 關鍵字題庫（可替換）
├── game/              # 遊戲邏輯（純 TypeScript）
│   ├── types.ts       # 類型定義
│   ├── keywordLoader.ts   # 題庫載入
│   ├── questionSelector.ts # 抽題邏輯
│   ├── gameState.ts   # 遊戲狀態機
│   └── storage.ts     # localStorage 管理
├── ui/                # UI 元件
│   ├── InputBox.tsx   # IME 友善輸入框
│   ├── Monster.tsx    # 怪物顯示
│   ├── HUD.tsx        # 抬頭顯示器
│   └── LineChart.tsx  # 折線圖
├── skins/             # 皮膚配置（可替換）
│   └── default/
│       ├── theme.ts   # 顏色、字體等
│       ├── monsters.ts # 怪物外觀
│       └── index.ts
└── pages/             # 路由頁面
    ├── HomePage.tsx
    ├── PlayPage.tsx
    ├── ResultPage.tsx
    └── HistoryPage.tsx
```

## 換皮膚

要創建新皮膚：

1. 複製 `src/skins/default/` 到 `src/skins/your-skin/`
2. 修改 `theme.ts` 中的顏色、字體等
3. 修改 `monsters.ts` 中的怪物外觀
4. 在 `src/App.tsx` 中切換 skin import

```typescript
// 從
import { defaultTheme, applyTheme } from './skins/default';

// 改為
import { defaultTheme, applyTheme } from './skins/your-skin';
```

## 更換題庫

編輯 `src/data/keywords.json`：

```json
{
  "version": "1.0",
  "keywords": [
    {
      "id": "kw_001",
      "text": "關鍵字",
      "category": "分類",
      "difficulty": 1,
      "sourceHint": "提示文字"
    }
  ]
}
```

- `difficulty`: 1 (簡單, 2-4字) | 2 (中等, 5-8字) | 3 (困難, 9+字)
- 如果不提供 `difficulty`，系統會根據字數自動判定

## 技術架構

- **框架**：React 18 + TypeScript
- **建置工具**：Vite
- **路由**：React Router DOM
- **樣式**：Tailwind CSS
- **儲存**：localStorage

## 核心設計原則

1. **Game logic 與 UI/skin 分離**：`src/game/*` 不依賴 `src/skins/*`
2. **所有顏色/字體/怪物樣式從 skin 配置讀取**：禁止硬編碼在元件內
3. **IME 友善**：使用 `compositionstart/end` + Enter 提交，避免注音誤判

## License

MIT
