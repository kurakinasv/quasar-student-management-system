<template>
  <router-view />
</template>

<script setup lang="ts">
import { watch } from 'vue';
import { useQuasar } from 'quasar';
import { useSettingsStore } from '@/stores/settings';

const $q = useQuasar();
const settings = useSettingsStore();

watch(
  () => settings.theme,
  (theme) => $q.dark.set(theme === 'auto' ? 'auto' : theme === 'dark'),
  { immediate: true },
);
</script>
