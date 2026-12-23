<template>
  <div>
    <div class="text-h6 q-mb-md">Курсы: {{ courses.length }}</div>

    <div class="row q-col-gutter-md">
      <div v-for="course in courses" :key="course.title" class="col-12 col-sm-6 col-md-4">
        <q-card class="full-height">
          <q-card-section>
            <div class="text-subtitle1">{{ course.title }}</div>
            <div class="text-caption text-grey-7">{{ course.category }}</div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Course {
  title: string;
  category: string;
}

const courses: Course[] = [
  { title: 'Основы Vue 3', category: 'Frontend' },
  { title: 'Начинающий React-разработчик', category: 'Frontend' },
  { title: 'Quasar Framework', category: 'Frontend' },
  { title: 'Системная и бизнес-аналитика 2026', category: 'Аналитика' },
  { title: 'Начинающий Backend разработчик на Python', category: 'Backend' },
  { title: 'Деплой приложений в Kubernetes', category: 'DevOps' },
];
</script>
