import { defineStore } from 'pinia';
import { useLocalStorage } from '@/composables/useLocalStorage';

export type Theme = 'light' | 'dark';

export const useSettingsStore = defineStore('settings', () => {
  const theme = useLocalStorage<Theme>('theme', 'light');

  return { theme };
});
