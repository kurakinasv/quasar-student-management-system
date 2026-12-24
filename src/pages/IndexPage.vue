<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">Управление студентами</div>

    <q-card flat bordered class="q-mb-md">
      <q-card-section>
        <div>Всего студентов: {{ total }}</div>
        <div>Средний балл: {{ average }}</div>
        <div>Сдали: {{ passedCount }}</div>
        <div>Не сдали: {{ failedCount }}</div>
        <div v-if="bestStudent">
          Лучший студент: {{ bestStudent.name }}, оценка {{ bestStudent.grade }}
        </div>
      </q-card-section>
    </q-card>

    <q-list v-if="students.length" bordered separator>
      <q-item
        v-for="student in students"
        :key="student.id"
        clickable
        :to="{ name: 'student', params: { id: student.id } }"
      >
        <q-item-section>{{ student.name }}</q-item-section>
        <q-item-section side>{{ student.grade }}</q-item-section>
      </q-item>
    </q-list>

    <q-btn class="q-mt-md" color="primary" label="К таблице" no-caps :to="{ name: 'students' }" />
  </q-page>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useStudentsStore } from '@/stores/students';

const { students, total, average, passedCount, failedCount, bestStudent } =
  storeToRefs(useStudentsStore());
</script>
