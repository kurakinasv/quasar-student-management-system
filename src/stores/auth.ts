import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { useLocalStorage } from '@/composables/useLocalStorage';
import { LOGIN_LOCK_SECONDS, MAX_LOGIN_ATTEMPTS } from '@/constants';
import { findUser } from '@/services/authApi';
import type { AuthUser } from '@/types/user';

export const useAuthStore = defineStore('auth', () => {
  const user = useLocalStorage<AuthUser | null>('auth-user', null);

  const isAuthenticated = computed(() => !!user.value);

  let failedAttempts = 0;
  /** 0 — вход не заблокирован. Хранится в сторе, чтобы блокировка не снималась при уходе со страницы */
  const lockSeconds = ref(0);

  function registerFailedAttempt() {
    failedAttempts += 1;
    if (failedAttempts < MAX_LOGIN_ATTEMPTS) return;

    failedAttempts = 0;
    lockSeconds.value = LOGIN_LOCK_SECONDS;
    const timer = setInterval(() => {
      lockSeconds.value -= 1;
      if (!lockSeconds.value) clearInterval(timer);
    }, 1000);
  }

  /** Возвращает false при неверных данных, ошибки сети и сервера пробрасывает */
  async function login(username: string, password: string) {
    const found = await findUser(username, password);
    if (!found) {
      registerFailedAttempt();
      return false;
    }

    failedAttempts = 0;
    user.value = { id: found.id, username: found.username, name: found.name };
    return true;
  }

  function logout() {
    user.value = null;
  }

  return { user, isAuthenticated, lockSeconds, login, logout };
});
