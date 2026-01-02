// Default skin entry point
// 集中導出所有皮膚配置，方便切換

export { defaultTheme, applyTheme, type Theme } from './theme';
export { defaultMonsterConfig, getMonsterVariant, type MonsterConfig, type MonsterVariant } from './monsters';

// 皮膚元數據
export const skinMeta = {
  id: 'default',
  name: 'Default Theme',
  version: '1.0.0',
};
