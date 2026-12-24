<template>
  <q-page class="flex flex-center">
    <q-card class="login-card">
      <q-card-section class="text-h6">Вход в систему</q-card-section>

      <q-form greedy @submit="onSubmit">
        <q-card-section class="q-pt-none q-gutter-y-xs">
          <q-input
            v-model="username"
            label="Логин"
            outlined
            autocomplete="username"
            lazy-rules
            :rules="[(val) => !!val || 'Введите логин']"
          />
          <q-input
            v-model="password"
            label="Пароль"
            type="password"
            outlined
            autocomplete="current-password"
            lazy-rules
            :rules="[(val) => !!val || 'Введите пароль']"
          />
          <div v-if="errorText" class="text-negative" role="alert">{{ errorText }}</div>
        </q-card-section>

        <q-card-actions>
          <q-btn
            class="full-width"
            type="submit"
            color="primary"
            :label="auth.lockSeconds ? `Войти (${auth.lockSeconds} с)` : 'Войти'"
            no-caps
            :loading="loading"
            :disable="auth.lockSeconds > 0"
          />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { errorMessage } from '@/services/api';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();

const username = ref('');
const password = ref('');
const errorText = ref('');
const loading = ref(false);

async function onSubmit() {
  if (loading.value || auth.lockSeconds) return;

  errorText.value = '';
  loading.value = true;
  try {
    if (await auth.login(username.value, password.value)) {
      const { redirect } = route.query;
      await router.push(typeof redirect === 'string' ? redirect : '/students');
    } else {
      errorText.value = auth.lockSeconds
        ? 'Три неудачные попытки подряд. Вход временно заблокирован'
        : 'Неверный логин или пароль';
    }
  } catch (e) {
    errorText.value = errorMessage(e);
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.login-card {
  width: 320px;
}
</style>
