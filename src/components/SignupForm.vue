<template>
  <q-form class="signup-form q-gutter-xs" @submit="onSubmit" @reset="onReset">
    <q-input
      v-model="name"
      label="Имя"
      outlined
      lazy-rules
      :rules="[(val) => val.trim().length >= 2 || 'Не короче 2 символов']"
    />
    <q-input
      v-model="email"
      label="Почта"
      type="email"
      outlined
      lazy-rules
      :rules="[(val) => EMAIL_PATTERN.test(val) || 'Почта должна содержать @ и точку']"
    />
    <q-input
      v-model.number="age"
      label="Возраст"
      type="number"
      outlined
      lazy-rules
      :rules="[(val) => (val >= 18 && val <= 100) || 'Возраст от 18 до 100']"
    />
    <q-toggle v-model="agreed" label="Согласен с условиями" />
    <div class="q-gutter-sm">
      <q-btn type="submit" color="primary" label="Отправить" no-caps :disable="!agreed" />
      <q-btn type="reset" flat color="primary" label="Очистить" no-caps />
    </div>
    <q-banner v-if="submitted" class="bg-positive text-white" rounded>
      <template #avatar>
        <q-icon name="check_circle" />
      </template>
      Данные отправлены: {{ submitted.name }}, {{ submitted.email }}, {{ submitted.age }} лет
    </q-banner>
  </q-form>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface SignupData {
  name: string;
  email: string;
  age: number;
}

// Что-то до @, что-то после, и в доменной части есть точка
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const name = ref('');
const email = ref('');
const age = ref<number | null>(null);
const agreed = ref(false);
// Копия данных на момент отправки, чтобы баннер не менялся при правке полей
const submitted = ref<SignupData | null>(null);

function onSubmit() {
  submitted.value = { name: name.value.trim(), email: email.value, age: age.value ?? 0 };
}

function onReset() {
  name.value = '';
  email.value = '';
  age.value = null;
  agreed.value = false;
  submitted.value = null;
}
</script>

<style scoped>
.signup-form {
  max-width: 360px;
}
</style>
