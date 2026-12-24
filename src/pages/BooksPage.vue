<template>
  <q-page padding>
    <q-table
      v-model:pagination="pagination"
      title="Каталог книг"
      :rows="books"
      :columns="columns"
      row-key="id"
      :filter="filter"
      :rows-per-page-options="[5, 10, 20]"
      no-data-label="Книг нет"
      no-results-label="Ничего не найдено"
      :grid="$q.screen.xs"
      flat
      bordered
    >
      <template #top-right>
        <q-input v-model="filter" class="q-mr-sm" dense outlined debounce="300" placeholder="Поиск">
          <template #append>
            <q-icon name="search" />
          </template>
        </q-input>
        <q-btn color="primary" icon="add" label="Добавить" @click="dialogOpen = true" />
      </template>

      <template #body-cell-read="cell">
        <q-td :props="cell">
          <q-checkbox v-model="cell.row.read" dense :aria-label="`Прочитана: ${cell.row.title}`" />
        </q-td>
      </template>

      <template #body-cell-actions="cell">
        <q-td :props="cell">
          <q-btn
            flat
            round
            dense
            color="negative"
            icon="delete"
            aria-label="Удалить"
            @click="confirmDelete(cell.row)"
          />
        </q-td>
      </template>

      <template #item="cell">
        <div class="col-12 q-pa-xs">
          <q-card flat bordered>
            <q-card-section class="q-pb-none">
              <div class="text-subtitle1">{{ cell.row.title }}</div>
              <div>{{ cell.row.genre }}, {{ cell.row.pages }} стр.</div>
            </q-card-section>
            <q-card-actions align="between">
              <q-checkbox v-model="cell.row.read" label="Прочитана" />
              <q-btn
                flat
                round
                color="negative"
                icon="delete"
                aria-label="Удалить"
                @click="confirmDelete(cell.row)"
              />
            </q-card-actions>
          </q-card>
        </div>
      </template>
    </q-table>

    <BookDialog v-model="dialogOpen" @save="addBook" />
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useQuasar, type QTableColumn } from 'quasar';
import BookDialog from '@/components/BookDialog.vue';
import { useLocalStorage } from '@/composables/useLocalStorage';
import type { Book, BookFormData } from '@/types/book';

const $q = useQuasar();

const books = useLocalStorage<Book[]>('books', [
  { id: 1, title: 'Мастер и Маргарита', genre: 'Роман', pages: 480, read: true },
  { id: 2, title: 'Пикник на обочине', genre: 'Фантастика', pages: 256, read: false },
  { id: 3, title: 'Убийство в «Восточном экспрессе»', genre: 'Детектив', pages: 320, read: true },
  { id: 4, title: 'Хоббит', genre: 'Фэнтези', pages: 352, read: false },
]);

const columns: QTableColumn<Book>[] = [
  { name: 'title', label: 'Название', field: 'title', align: 'left', sortable: true },
  { name: 'genre', label: 'Жанр', field: 'genre', align: 'left', sortable: true },
  { name: 'pages', label: 'Страниц', field: 'pages', align: 'right', sortable: true },
  {
    name: 'read',
    label: 'Прочитана',
    field: 'read',
    align: 'center',
    sortable: true,
    // Поиск идёт по отформатированному значению: без этого он находил бы буквы из true/false
    format: () => '',
  },
  { name: 'actions', label: 'Действия', field: () => '', align: 'right' },
];

const filter = ref('');
const pagination = ref({ sortBy: 'title', descending: false, page: 1, rowsPerPage: 5 });
const dialogOpen = ref(false);

function addBook(data: BookFormData) {
  const nextId = Math.max(0, ...books.value.map((book) => book.id)) + 1;
  books.value.push({ id: nextId, ...data, read: false });
  $q.notify({ type: 'positive', message: `Книга «${data.title}» добавлена` });
}

function confirmDelete(book: Book) {
  $q.dialog({
    title: 'Удаление',
    message: `Удалить книгу «${book.title}»?`,
    cancel: 'Отмена',
    ok: { label: 'Удалить', color: 'negative' },
    persistent: true,
  }).onOk(() => {
    books.value = books.value.filter(({ id }) => id !== book.id);
    $q.notify({ type: 'info', message: 'Книга удалена' });
  });
}
</script>
