<template>
  <q-page padding>
    <q-btn
      class="q-mb-md"
      flat
      color="primary"
      icon="arrow_back"
      label="Назад к списку"
      no-caps
      @click="goBack"
    />

    <q-spinner v-if="loading" class="block" color="primary" size="40px" />

    <div v-else-if="!loaded">Данные ещё не загружены.</div>

    <q-card v-else-if="student" flat bordered>
      <q-card-section class="text-h5">{{ student.name }}</q-card-section>

      <q-tabs v-model="tab" align="left" active-color="primary" no-caps>
        <q-tab name="info" icon="person" label="Информация" />
        <q-tab name="history" icon="history" label="История изменений" />
      </q-tabs>

      <q-separator />

      <q-tab-panels v-model="tab" animated>
        <q-tab-panel name="info" class="q-gutter-y-sm">
          <div>Группа: {{ student.group }}</div>
          <div>Дата поступления: {{ formatDay(student.enrollmentDate) }}</div>
          <div>
            Статус обучения:
            <q-badge v-bind="STUDENT_STATUSES[student.status]" />
          </div>
          <div v-if="student.status === 'leave'">
            Окончание отпуска: {{ formatDay(student.leaveEndDate) }}
          </div>
          <div v-if="student.status === 'expelled'" class="text-negative">
            Причина отчисления: {{ student.expelledReason }}
          </div>
          <div>Оценка: {{ student.grade }}</div>
          <div>
            Статус:
            <q-badge
              :color="isPassed ? 'positive' : 'negative'"
              :label="isPassed ? 'Сдал' : 'Не сдал'"
            />
          </div>
          <q-btn
            color="primary"
            icon="trending_up"
            :label="`Повысить оценку на ${GRADE_STEP}`"
            no-caps
            :loading="saving"
            :disable="student.grade >= MAX_GRADE"
            @click="raiseGrade(student.id)"
          />
        </q-tab-panel>

        <q-tab-panel name="history">
          <q-timeline class="q-my-none">
            <q-timeline-entry
              v-for="entry in HISTORY"
              :key="entry.date"
              :title="entry.title"
              :subtitle="formatDay(entry.date)"
              :icon="entry.icon"
            />
          </q-timeline>
        </q-tab-panel>
      </q-tab-panels>

      <q-separator />

      <q-card-actions align="between">
        <q-btn
          flat
          color="primary"
          icon="chevron_left"
          label="Предыдущий"
          no-caps
          :disable="!previous"
          @click="openStudent(previous)"
        />
        <q-btn
          flat
          color="primary"
          icon-right="chevron_right"
          label="Следующий"
          no-caps
          :disable="!next"
          @click="openStudent(next)"
        />
      </q-card-actions>
    </q-card>

    <q-banner v-else class="bg-negative text-white" rounded role="alert">
      <template #avatar>
        <q-icon name="error" />
      </template>
      Студент с ID «{{ id }}» не найден. Через 3 секунды откроется список студентов
    </q-banner>
  </q-page>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useQuasar } from 'quasar';
import { useRoute, useRouter } from 'vue-router';
import { GRADE_STEP, MAX_GRADE, PASS_GRADE, STUDENT_STATUSES } from '@/constants';
import { useStudentsStore } from '@/stores/students';
import type { Student } from '@/types/student';
import { formatDay } from '@/utils/date';

const REDIRECT_DELAY_MS = 3000;

// Заглушка: сервер историю изменений не хранит
const HISTORY = [
  { date: '2026-12-10', title: 'Оценка изменена', icon: 'grade' },
  { date: '2026-11-02', title: 'Данные студента отредактированы', icon: 'edit' },
  { date: '2026-09-01', title: 'Студент добавлен', icon: 'person_add' },
];

const props = defineProps<{
  id: string;
}>();

const $q = useQuasar();
const route = useRoute();
const router = useRouter();
const store = useStudentsStore();
const { students, loading, saving, loaded, error } = storeToRefs(store);

// Вкладка хранится в адресе (?tab=history), чтобы на неё можно было дать ссылку
const tab = computed({
  get: () => (route.query.tab === 'history' ? 'history' : 'info'),
  set: (value) => void router.replace({ query: { ...route.query, tab: value } }),
});

const index = computed(() => students.value.findIndex(({ id }) => String(id) === props.id));
const student = computed(() => students.value[index.value]);
const previous = computed(() => students.value[index.value - 1]);
const next = computed(() => students.value[index.value + 1]);
const isMissing = computed(() => loaded.value && !loading.value && !student.value);
const isPassed = computed(() => !!student.value && student.value.grade >= PASS_GRADE);

function openStudent(target?: Student) {
  if (target) {
    void router.push({ name: 'student', params: { id: target.id }, query: route.query });
  }
}

async function raiseGrade(id: number) {
  if (await store.raiseGrade(id)) {
    $q.notify({ type: 'positive', message: 'Оценка повышена' });
  } else {
    $q.notify({ type: 'negative', message: error.value || 'Повторите позже' });
  }
}

function goBack() {
  void router.push({ name: 'students' });
}

// watch, а не onMounted: при смене :id компонент не пересоздаётся
watch(
  [() => props.id, isMissing],
  (_value, _oldValue, onCleanup) => {
    if (!isMissing.value) return;

    const timer = setTimeout(goBack, REDIRECT_DELAY_MS);
    onCleanup(() => clearTimeout(timer));
  },
  { immediate: true },
);
</script>
