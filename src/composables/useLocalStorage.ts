import { ref, watch, type Ref } from 'vue';

export function useLocalStorage<T>(key: string, defaultValue: T): Ref<T> {
  const data = ref(defaultValue) as Ref<T>;

  try {
    const saved = localStorage.getItem(key);
    if (saved) {
      data.value = JSON.parse(saved) as T;
    }
  } catch (e) {
    console.warn('Не удалось прочитать', key, e);
  }

  watch(data, (value) => localStorage.setItem(key, JSON.stringify(value)), { deep: true });

  return data;
}
