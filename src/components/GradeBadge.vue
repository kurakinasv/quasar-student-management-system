<template>
  <q-badge :color="grade >= PASS_GRADE ? 'positive' : 'negative'" :label="grade" />
</template>

<script setup lang="ts">
import { PASS_GRADE } from '@/constants';

defineProps<{
  grade: number;
}>();
</script>
