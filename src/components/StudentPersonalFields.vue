<template>
  <q-input
    v-model="form.name"
    label="Имя"
    outlined
    autofocus
    :disable="saving"
    lazy-rules
    :rules="[(val) => val.trim().length >= 2 || 'Не короче 2 символов']"
  />
</template>

<script setup lang="ts">
import type { StudentFormValues } from '@/types/student';

const form = defineModel<StudentFormValues>({ required: true });

defineProps<{
  saving: boolean;
}>();
</script>
