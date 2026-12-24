<template>
  <q-btn
    flat
    dense
    color="primary"
    label="Подробнее"
    no-caps
    :to="{ name: 'student', params: { id } }"
  />
  <q-btn
    flat
    round
    dense
    color="primary"
    icon="grade"
    aria-label="Изменить оценку"
    :disable="locked"
    @click="emit('grade')"
  />
  <q-btn
    flat
    round
    dense
    color="primary"
    icon="edit"
    aria-label="Редактировать"
    :disable="locked"
    @click="emit('edit')"
  />
  <q-btn
    flat
    round
    dense
    color="negative"
    icon="delete"
    aria-label="Удалить"
    :disable="locked"
    @click="emit('delete')"
  />
</template>

<script setup lang="ts">
defineProps<{
  id: number;
  locked: boolean;
}>();

const emit = defineEmits<{
  grade: [];
  edit: [];
  delete: [];
}>();
</script>
