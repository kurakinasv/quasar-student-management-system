<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">Настройки</div>

    <q-card flat bordered>
      <q-card-section>
        <div class="text-subtitle1">Тема оформления</div>
        <q-option-group
          v-model="settings.theme"
          :options="themeOptions"
          aria-label="Тема оформления"
        />
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { useSettingsStore, type Theme } from '@/stores/settings';

const settings = useSettingsStore();

const themeOptions: { label: string; value: Theme }[] = [
  { label: 'Светлая', value: 'light' },
  { label: 'Тёмная', value: 'dark' },
  { label: 'Как в системе', value: 'auto' },
];
</script>
