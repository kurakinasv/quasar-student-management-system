<template>
  <q-dialog v-model="open" @before-show="resetForm">
    <q-card class="book-dialog">
      <q-form greedy @submit="onSubmit">
        <q-card-section class="text-h6">Новая книга</q-card-section>

        <q-card-section class="q-pt-none q-gutter-y-xs">
          <q-input
            v-model="title"
            label="Название"
            outlined
            autofocus
            lazy-rules
            :rules="[(val) => !!val.trim() || 'Введите название']"
          />
          <q-select
            v-model="genre"
            label="Жанр"
            outlined
            :options="GENRES"
            lazy-rules
            :rules="[(val) => !!val || 'Выберите жанр']"
          />
          <q-input
            v-model.number="pages"
            label="Страниц"
            type="number"
            outlined
            lazy-rules
            :rules="[(val) => (Number.isInteger(val) && val > 0) || 'Целое число больше 0']"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn v-close-popup flat color="primary" label="Отмена" no-caps />
          <q-btn type="submit" color="primary" label="Добавить" no-caps />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { BookFormData } from '@/types/book';

const GENRES = ['Роман', 'Фантастика', 'Детектив', 'Фэнтези', 'Поэзия', 'Научпоп', 'Другое'];

const open = defineModel<boolean>({ required: true });

const emit = defineEmits<{
  save: [data: BookFormData];
}>();

const title = ref('');
const genre = ref('');
const pages = ref<number | null>(null);

function resetForm() {
  title.value = '';
  genre.value = '';
  pages.value = null;
}

function onSubmit() {
  emit('save', { title: title.value.trim(), genre: genre.value, pages: pages.value ?? 0 });
  open.value = false;
}
</script>

<style scoped>
.book-dialog {
  width: 400px;
}
</style>
