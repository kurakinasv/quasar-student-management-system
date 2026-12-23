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

const props = defineProps<{
  id: string;
}>();

const router = useRouter();
const students = useStudents();

const student = computed(() => students.value.find(({ id }) => String(id) === props.id));
const isPassed = computed(() => !!student.value && student.value.grade >= PASS_GRADE);

function goBack() {
  void router.push('/students');
}
</script>
