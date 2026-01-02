// Default theme configuration
// 所有顏色、字體、間距等視覺配置都在這裡
// 換皮膚時只需複製這個檔案到新的 skin 資料夾並修改

export interface Theme {
  colors: {
    bgPrimary: string;
    bgSecondary: string;
    fgPrimary: string;
    fgSecondary: string;
    accentPrimary: string;
    accentSecondary: string;
    danger: string;
    success: string;
    warning: string;
  };
  fonts: {
    primary: string;
    mono: string;
  };
  spacing: {
    baseUnit: number; // 4px
  };
  borderRadius: {
    sm: string;
    md: string;
    lg: string;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
  };
}

export const defaultTheme: Theme = {
  colors: {
    bgPrimary: '#1a1a2e',
    bgSecondary: '#16213e',
    fgPrimary: '#ffffff',
    fgSecondary: '#a0a0a0',
    accentPrimary: '#0f4c75',
    accentSecondary: '#3282b8',
    danger: '#e94560',
    success: '#00d9a3',
    warning: '#ffc107',
  },
  fonts: {
    primary: 'system-ui, -apple-system, sans-serif',
    mono: '"Courier New", monospace',
  },
  spacing: {
    baseUnit: 4,
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '16px',
  },
  shadows: {
    sm: '0 1px 3px rgba(0, 0, 0, 0.12)',
    md: '0 4px 6px rgba(0, 0, 0, 0.16)',
    lg: '0 10px 20px rgba(0, 0, 0, 0.24)',
  },
};

// 將 theme 應用到 CSS variables
export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.style.setProperty('--bg-primary', theme.colors.bgPrimary);
  root.style.setProperty('--bg-secondary', theme.colors.bgSecondary);
  root.style.setProperty('--fg-primary', theme.colors.fgPrimary);
  root.style.setProperty('--fg-secondary', theme.colors.fgSecondary);
  root.style.setProperty('--accent-primary', theme.colors.accentPrimary);
  root.style.setProperty('--accent-secondary', theme.colors.accentSecondary);
  root.style.setProperty('--danger', theme.colors.danger);
  root.style.setProperty('--success', theme.colors.success);
  root.style.setProperty('--warning', theme.colors.warning);
}
