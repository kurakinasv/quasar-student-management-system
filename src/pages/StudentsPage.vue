<template>
  <q-page padding>
    <div class="row items-center q-mb-md">
      <div class="text-h5">Студенты</div>
      <q-space />
      <q-badge color="primary" class="q-pa-sm">Средний балл: {{ average }}</q-badge>
    </div>

    <div class="row items-center justify-end q-gutter-sm q-mb-md">
      <q-btn flat round icon="refresh" aria-label="Обновить" :disable="busy" @click="refresh" />
      <q-btn
        v-if="selected.length"
        flat
        color="negative"
        icon="delete"
        :label="`Удалить (${selected.length})`"
        :disable="locked"
        @click="confirmDeleteSelected"
      />
      <q-input v-model="search" dense outlined placeholder="Поиск по имени">
        <template #append>
          <q-icon name="search" />
        </template>
      </q-input>
      <q-btn color="primary" icon="add" label="Добавить" :disable="locked" @click="openAdd" />
    </div>

    <template v-if="$q.screen.xs">
      <q-linear-progress v-if="loading" indeterminate />
      <StudentList
        :students="filteredStudents"
        :locked="locked"
        :no-data-label="noDataLabel"
        @grade="openGradePrompt"
        @edit="openEdit"
        @delete="confirmDelete"
      />
    </template>

    <q-table
      v-else
      v-model:pagination="pagination"
      v-model:selected="selected"
      title="Список студентов"
      :rows="filteredStudents"
      :columns="columns"
      row-key="id"
      :rows-per-page-options="[5, 10, 20]"
      selection="multiple"
      :grid="$q.screen.lt.md"
      :loading="loading"
      :no-data-label="noDataLabel"
      flat
      bordered
    >
      <template #body-cell-grade="cell">
        <q-td :props="cell">
          <GradeBadge :grade="cell.row.grade" />
        </q-td>
      </template>

      <template #body-cell-enrollmentStatus="cell">
        <q-td :props="cell">
          <q-badge v-bind="STUDENT_STATUSES[cell.row.status as StudentStatus]" />
        </q-td>
      </template>

      <template #body-cell-actions="cell">
        <q-td :props="cell">
          <StudentActions
            :id="cell.row.id"
            :locked="locked"
            @grade="openGradePrompt(cell.row)"
            @edit="openEdit(cell.row)"
            @delete="confirmDelete(cell.row)"
          />
        </q-td>
      </template>

      <template #item="cell">
        <div class="col-12 col-sm-6 q-pa-xs">
          <q-card flat bordered>
            <q-card-section class="row items-center no-wrap q-pb-none">
              <q-checkbox v-model="cell.selected" dense class="q-mr-sm" aria-label="Выбрать" />
              <div class="text-subtitle1 ellipsis">{{ cell.row.name }}</div>
              <q-space />
              <GradeBadge :grade="cell.row.grade" />
            </q-card-section>
            <q-card-section class="row items-center justify-between">
              <div>{{ cell.row.group }}</div>
              <q-badge v-bind="STUDENT_STATUSES[cell.row.status as StudentStatus]" />
            </q-card-section>
            <q-card-actions align="right">
              <StudentActions
                :id="cell.row.id"
                :locked="locked"
                @grade="openGradePrompt(cell.row)"
                @edit="openEdit(cell.row)"
                @delete="confirmDelete(cell.row)"
              />
            </q-card-actions>
          </q-card>
        </div>
      </template>
    </q-table>

    <StudentDialog v-model="dialogOpen" :student="editing" :saving="saving" @save="onSave" />
  </q-page>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useQuasar, type QTableColumn } from 'quasar';
import GradeBadge from '@/components/GradeBadge.vue';
import StudentActions from '@/components/StudentActions.vue';
import StudentDialog from '@/components/StudentDialog.vue';
import StudentList from '@/components/StudentList.vue';
import { PASS_GRADE, STUDENT_STATUSES } from '@/constants';
import { useStudentsStore } from '@/stores/students';
import type { Student, StudentFormData, StudentStatus } from '@/types/student';
import { formatDay } from '@/utils/date';

const $q = useQuasar();

const store = useStudentsStore();
const { students, average, loading, saving, busy, loaded, error } = storeToRefs(store);

const locked = computed(() => busy.value || !loaded.value);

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
    name: 'enrollmentStatus',
    label: 'Статус обучения',
    field: 'status',
    align: 'center',
    sortable: true,
  },
  {
    name: 'addedAt',
    label: 'Добавлен',
    field: 'addedAt',
    align: 'left',
    format: formatDay,
  },
  { name: 'actions', label: 'Действия', field: () => '', align: 'right' },
];

const search = ref('');
const selected = ref<Student[]>([]);
const pagination = ref({ sortBy: 'grade', descending: true, page: 1, rowsPerPage: 5 });

const filteredStudents = computed(() => {
  const query = search.value.trim().toLowerCase();
  return students.value.filter((student) => student.name.toLowerCase().includes(query));
});

const noDataLabel = computed(() => {
  if (!loaded.value) return 'Данные не загружены';
  return search.value ? 'Ничего не найдено' : 'Студентов нет';
});

watch(search, () => {
  pagination.value.page = 1;
});

function refresh() {
  selected.value = [];
  void store.loadStudents();
}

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

function notifyError() {
  $q.notify({ type: 'negative', message: error.value || 'Повторите позже' });
}

async function onSave(data: StudentFormData) {
  const student = editing.value;
  const ok = student ? await store.updateStudent(student.id, data) : await store.addStudent(data);
  if (!ok) {
    notifyError();
    return;
  }

  dialogOpen.value = false;
  $q.notify({
    type: 'positive',
    message: student ? 'Данные сохранены' : `Студент ${data.name} добавлен`,
  });
}

function openGradePrompt(student: Student, value = String(student.grade)) {
  $q.dialog({
    title: 'Новая оценка',
    message: `${student.name}, оценка от 0 до 100`,
    prompt: {
      model: value,
      type: 'number',
      // Пустую строку проверяем отдельно: Number('') === 0
      isValid: (val) => !!val && Number(val) >= 0 && Number(val) <= 100,
    },
    cancel: 'Отмена',
    ok: 'Сохранить',
  }).onOk((newValue: string) => void saveGrade(student, newValue));
}

async function saveGrade(student: Student, value: string) {
  if (!(await store.updateStudent(student.id, { grade: Number(value) }))) {
    notifyError();
    // Окно уже закрылось: открываем снова с введённым значением
    openGradePrompt(student, value);
    return;
  }

  $q.notify({ type: 'positive', message: 'Оценка обновлена' });
}

function confirmDelete(student: Student) {
  $q.dialog({
    title: 'Удаление',
    message: `Удалить студента ${student.name}?`,
    cancel: 'Отмена',
    ok: { label: 'Удалить', color: 'negative' },
    persistent: true,
  }).onOk(() => void removeByIds([student.id], 'Студент удалён'));
}

function confirmDeleteSelected() {
  const ids = selected.value.map((student) => student.id);
  $q.dialog({
    title: 'Удаление',
    message: `Удалить выбранных студентов (${ids.length})?`,
    cancel: 'Отмена',
    ok: { label: 'Удалить', color: 'negative' },
    persistent: true,
  }).onOk(() => void removeByIds(ids, `Удалено: ${ids.length}`));
}

async function removeByIds(ids: number[], message: string) {
  const ok = await store.removeStudents(ids);
  // И при ошибке тоже: часть записей могла успеть удалиться
  selected.value = selected.value.filter(({ id }) => students.value.some((s) => s.id === id));

  if (!ok) {
    notifyError();
    return;
  }

  $q.notify({ type: 'info', message });
}
</script>
