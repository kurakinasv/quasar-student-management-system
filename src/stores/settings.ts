import { defineStore } from 'pinia';
import { useLocalStorage } from '@/composables/useLocalStorage';

export type Theme = 'light' | 'dark' | 'auto';

export const useSettingsStore = defineStore('settings', () => {
  const theme = useLocalStorage<Theme>('theme', 'light');

  return { theme };
});
