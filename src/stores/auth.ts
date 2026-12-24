import { computed } from 'vue';
import { defineStore } from 'pinia';
import { useLocalStorage } from '@/composables/useLocalStorage';
import { findUser } from '@/services/authApi';
import type { AuthUser } from '@/types/user';

export const useAuthStore = defineStore('auth', () => {
  const user = useLocalStorage<AuthUser | null>('auth-user', null);

  const isAuthenticated = computed(() => !!user.value);

  /** Возвращает false при неверных данных, ошибки сети и сервера пробрасывает */
  async function login(username: string, password: string) {
    const found = await findUser(username, password);
    if (!found) return false;

    user.value = { id: found.id, username: found.username, name: found.name };
    return true;
  }

  function logout() {
    user.value = null;
  }

  return { user, isAuthenticated, login, logout };
});
