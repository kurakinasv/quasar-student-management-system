<template>
  <q-page padding>
    <div class="row items-center q-mb-md">
      <div class="text-h5">Студенты</div>
      <q-space />
      <q-badge color="primary" class="q-pa-sm">Средний балл: {{ average }}</q-badge>
    </div>

    <q-table
      v-model:pagination="pagination"
      v-model:selected="selected"
      title="Список студентов"
      :rows="students"
      :columns="columns"
      row-key="id"
      :filter="filter"
      :rows-per-page-options="[5, 10, 20]"
      selection="multiple"
      no-data-label="Студентов нет"
      flat
      bordered
    >
      <template #top-right>
        <q-btn
          v-if="selected.length"
          class="q-mr-sm"
          flat
          color="negative"
          icon="delete"
          :label="`Удалить (${selected.length})`"
          @click="confirmDeleteSelected"
        />
        <q-input v-model="filter" class="q-mr-sm" dense outlined debounce="300" placeholder="Поиск">
          <template #append>
            <q-icon name="search" />
          </template>
        </q-input>
        <q-btn color="primary" icon="add" label="Добавить" @click="openAdd" />
      </template>

      <template #body-cell-grade="cell">
        <q-td :props="cell">
          <q-badge
            :color="cell.row.grade >= PASS_GRADE ? 'positive' : 'negative'"
            :label="cell.row.grade"
          />
        </q-td>
      </template>

      <template #body-cell-actions="cell">
        <q-td :props="cell">
          <q-btn
            flat
            round
            dense
            color="primary"
            icon="grade"
            aria-label="Изменить оценку"
            @click="openGradePrompt(cell.row)"
          />
          <q-btn
            flat
            round
            dense
            color="primary"
            icon="edit"
            aria-label="Редактировать"
            @click="openEdit(cell.row)"
          />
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
    </q-table>

    <StudentDialog v-model="dialogOpen" :student="editing" @save="onSave" />
  </q-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { date, useQuasar, type QTableColumn } from 'quasar';
import StudentDialog from '@/components/StudentDialog.vue';
import { useLocalStorage } from '@/composables/useLocalStorage';
import { PASS_GRADE } from '@/constants';
import type { Student, StudentFormData } from '@/types/student';

const $q = useQuasar();

const students = useLocalStorage<Student[]>('students', [
  { id: 1, name: 'Ali', group: 'ФР-101', grade: 80, addedAt: '2026-09-01' },
  { id: 2, name: 'Sara', group: 'ФР-102', grade: 90, addedAt: '2026-09-03' },
  { id: 3, name: 'Omar', group: 'БЭ-201', grade: 55, addedAt: '2026-09-15' },
  { id: 4, name: 'Анна', group: 'ФР-101', grade: 95, addedAt: '2026-10-07' },
  { id: 5, name: 'Иван', group: 'БЭ-201', grade: 74, addedAt: '2026-10-21' },
  { id: 6, name: 'Мария', group: 'АН-101', grade: 48, addedAt: '2026-11-12' },
]);

const columns: QTableColumn<Student>[] = [
  { name: 'name', label: 'Имя', field: 'name', align: 'left', sortable: true },
  { name: 'group', label: 'Группа', field: 'group', align: 'left', sortable: true },
  { name: 'grade', label: 'Оценка', field: 'grade', align: 'center', sortable: true },
  {
    name: 'status',
    label: 'Статус',
    field: (row) => (row.grade >= PASS_GRADE ? 'Сдал' : 'Не сдал'),
    align: 'center',
  },
  {
    name: 'addedAt',
    label: 'Добавлен',
    field: 'addedAt',
    align: 'left',
    // Без new Date(): дата без времени парсится как UTC и может сдвинуться на день
    format: (value: string) => value.split('-').reverse().join('.'),
  },
  { name: 'actions', label: 'Действия', field: () => '', align: 'right' },
];

const filter = ref('');
const selected = ref<Student[]>([]);
const pagination = ref({ sortBy: 'grade', descending: true, page: 1, rowsPerPage: 5 });

const average = computed(() => {
  if (!students.value.length) return 0;
  const sum = students.value.reduce((acc, student) => acc + student.grade, 0);
  return Math.round(sum / students.value.length);
});

const dialogOpen = ref(false);
// null — окно открыто для добавления
const editing = ref<Student | null>(null);

function openAdd() {
  editing.value = null;
  dialogOpen.value = true;
}

function openEdit(student: Student) {
  editing.value = student;
  dialogOpen.value = true;
}

function onSave(data: StudentFormData) {
  if (editing.value) {
    Object.assign(editing.value, data);
    $q.notify({ type: 'positive', message: 'Данные сохранены' });
    return;
  }

  const nextId = Math.max(0, ...students.value.map((student) => student.id)) + 1;
  const addedAt = date.formatDate(Date.now(), 'YYYY-MM-DD');
  students.value.push({ id: nextId, ...data, addedAt });
  $q.notify({ type: 'positive', message: `Студент ${data.name} добавлен` });
}

function openGradePrompt(student: Student) {
  $q.dialog({
    title: 'Новая оценка',
    message: `${student.name}, оценка от 0 до 100`,
    prompt: { model: String(student.grade), type: 'number' },
    cancel: 'Отмена',
    ok: 'Сохранить',
  }).onOk((value: string) => {
    const grade = Number(value);
    // Пустую строку проверяем отдельно: Number('') === 0
    if (!value || !(grade >= 0 && grade <= 100)) {
      $q.notify({ type: 'negative', message: 'Введите число от 0 до 100' });
      return;
    }

    student.grade = grade;
    $q.notify({ type: 'positive', message: 'Оценка обновлена' });
  });
}

function confirmDelete(student: Student) {
  $q.dialog({
    title: 'Удаление',
    message: `Удалить студента ${student.name}?`,
    cancel: 'Отмена',
    ok: { label: 'Удалить', color: 'negative' },
    persistent: true,
  }).onOk(() => {
    removeByIds([student.id]);
    $q.notify({ type: 'info', message: 'Студент удалён' });
  });
}

function confirmDeleteSelected() {
  const ids = selected.value.map((student) => student.id);
  $q.dialog({
    title: 'Удаление',
    message: `Удалить выбранных студентов (${ids.length})?`,
    cancel: 'Отмена',
    ok: { label: 'Удалить', color: 'negative' },
    persistent: true,
  }).onOk(() => {
    removeByIds(ids);
    $q.notify({ type: 'info', message: `Удалено: ${ids.length}` });
  });
}

function removeByIds(ids: number[]) {
  students.value = students.value.filter((student) => !ids.includes(student.id));
  selected.value = selected.value.filter((student) => !ids.includes(student.id));
}
</script>
