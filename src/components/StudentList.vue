<template>
  <q-list bordered separator>
    <q-item v-if="!students.length">
      <q-item-section>{{ noDataLabel }}</q-item-section>
    </q-item>

    <q-item
      v-for="student in students"
      :key="student.id"
      clickable
      :to="{ name: 'student', params: { id: student.id } }"
    >
      <q-item-section>
        <q-item-label lines="1">{{ student.name }}</q-item-label>
        <q-item-label caption lines="1">
          {{ student.group }} · {{ STUDENT_STATUSES[student.status].label }}
        </q-item-label>
      </q-item-section>

      <q-item-section side>
        <GradeBadge :grade="student.grade" />
      </q-item-section>

      <q-item-section side>
        <!-- .prevent: иначе нажатие на кнопку откроет страницу студента -->
        <q-btn
          flat
          round
          dense
          icon="more_vert"
          aria-label="Действия"
          :disable="locked"
          @click.stop.prevent
        >
          <q-menu auto-close>
            <q-list>
              <q-item clickable @click="emit('grade', student)">
                <q-item-section>Изменить оценку</q-item-section>
              </q-item>
              <q-item clickable @click="emit('edit', student)">
                <q-item-section>Редактировать</q-item-section>
              </q-item>
              <q-item clickable class="text-negative" @click="emit('delete', student)">
                <q-item-section>Удалить</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>
      </q-item-section>
    </q-item>
  </q-list>
</template>

<script setup lang="ts">
import GradeBadge from '@/components/GradeBadge.vue';
import { STUDENT_STATUSES } from '@/constants';
import type { Student } from '@/types/student';

defineProps<{
  students: Student[];
  locked: boolean;
  noDataLabel: string;
}>();

const emit = defineEmits<{
  grade: [student: Student];
  edit: [student: Student];
  delete: [student: Student];
}>();
</script>
