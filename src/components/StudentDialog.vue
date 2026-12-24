<template>
  <q-dialog v-model="open" persistent @before-show="fillForm">
    <q-card class="student-dialog">
      <q-form @submit="onSubmit">
        <q-card-section class="text-h6">
          {{ student ? 'Редактировать студента' : 'Новый студент' }}
        </q-card-section>

        <q-card-section class="q-pt-none q-gutter-y-xs">
          <q-input
            v-model="name"
            label="Имя"
            outlined
            autofocus
            :disable="saving"
            lazy-rules
            :rules="[(val) => val.trim().length >= 2 || 'Не короче 2 символов']"
          />
          <q-input
            v-model="group"
            label="Группа"
            outlined
            :disable="saving"
            lazy-rules
            :rules="[(val) => !!val.trim() || 'Укажите группу']"
          />
          <q-input
            v-model.number="grade"
            label="Оценка"
            type="number"
            step="any"
            outlined
            :disable="saving"
            lazy-rules
            :rules="[
              (val) => (typeof val === 'number' && val >= 0 && val <= 100) || 'Число от 0 до 100',
            ]"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn v-close-popup flat color="primary" label="Отмена" no-caps :disable="saving" />
          <q-btn type="submit" color="primary" label="Сохранить" no-caps :loading="saving" />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { Student, StudentFormData } from '@/types/student';

const open = defineModel<boolean>({ required: true });

const props = defineProps<{
  /** null — добавление нового студента */
  student: Student | null;
  saving: boolean;
}>();

const emit = defineEmits<{
  save: [data: StudentFormData];
}>();

const name = ref('');
const group = ref('');
const grade = ref<number | null>(null);

function fillForm() {
  name.value = props.student?.name ?? '';
  group.value = props.student?.group ?? '';
  grade.value = props.student?.grade ?? null;
}

// Окно закрывает родитель после успешного ответа сервера
function onSubmit() {
  if (props.saving) return;

  emit('save', {
    name: name.value.trim(),
    group: group.value.trim(),
    grade: grade.value ?? 0,
  });
}
</script>

<style scoped>
.student-dialog {
  width: 400px;
}
</style>
