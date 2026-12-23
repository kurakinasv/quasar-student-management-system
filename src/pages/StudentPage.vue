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

    <q-card v-if="student" flat bordered>
      <q-card-section class="text-h5">{{ student.name }}</q-card-section>

      <q-separator />

      <q-card-section class="q-gutter-y-sm">
        <div>Оценка: {{ student.grade }}</div>
        <div>
          Статус:
          <q-badge
            :color="isPassed ? 'positive' : 'negative'"
            :label="isPassed ? 'Сдал' : 'Не сдал'"
          />
        </div>
      </q-card-section>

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
      Студент с ID «{{ id }}» не найден
    </q-banner>
  </q-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useStudents } from '@/composables/useStudents';
import { PASS_GRADE } from '@/constants';
import type { Student } from '@/types/student';

const props = defineProps<{
  id: string;
}>();

const router = useRouter();
const students = useStudents();

const index = computed(() => students.value.findIndex(({ id }) => String(id) === props.id));
const student = computed(() => students.value[index.value]);
const previous = computed(() => students.value[index.value - 1]);
const next = computed(() => students.value[index.value + 1]);
const isPassed = computed(() => !!student.value && student.value.grade >= PASS_GRADE);

function openStudent(target?: Student) {
  if (target) {
    void router.push(`/students/${target.id}`);
  }
}

function goBack() {
  void router.push('/students');
}
</script>
