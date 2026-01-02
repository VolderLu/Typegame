// Monster 視覺配置
// 這裡定義怪物的外觀，換皮膚時只需修改這個檔案

export interface MonsterConfig {
  // 怪物類型（可根據難度選擇不同外觀）
  variants: {
    [key: number]: MonsterVariant; // key 是 difficulty (1, 2, 3)
  };
  // 動畫設定
  animation: {
    float: boolean;
    floatDuration: string;
    entranceDuration: string;
  };
}

export interface MonsterVariant {
  // 使用 emoji 或 SVG path
  type: 'emoji' | 'svg';
  content: string; // emoji 字符 或 SVG path
  color: string;
  size: string;
  shadowColor?: string;
}

export const defaultMonsterConfig: MonsterConfig = {
  variants: {
    1: {
      type: 'emoji',
      content: '👾',
      color: '#3282b8',
      size: '64px',
      shadowColor: 'rgba(50, 130, 184, 0.5)',
    },
    2: {
      type: 'emoji',
      content: '👻',
      color: '#0f4c75',
      size: '72px',
      shadowColor: 'rgba(15, 76, 117, 0.5)',
    },
    3: {
      type: 'emoji',
      content: '👹',
      color: '#e94560',
      size: '80px',
      shadowColor: 'rgba(233, 69, 96, 0.5)',
    },
  },
  animation: {
    float: true,
    floatDuration: '3s',
    entranceDuration: '0.3s',
  },
};

// 根據難度獲取怪物配置
export function getMonsterVariant(difficulty: 1 | 2 | 3): MonsterVariant {
  return defaultMonsterConfig.variants[difficulty];
}
