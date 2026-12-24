<template>
  <q-dialog v-model="open" persistent @before-show="fillForm">
    <q-card class="student-dialog">
      <q-form greedy @submit="onSubmit">
        <q-card-section class="text-h6">
          {{ student ? 'Редактировать студента' : 'Новый студент' }}
        </q-card-section>

        <q-card-section class="q-pt-none q-gutter-y-xs">
          <q-input
            v-model="form.name"
            label="Имя"
            outlined
            autofocus
            :disable="saving"
            lazy-rules
            :rules="[(val) => val.trim().length >= 2 || 'Не короче 2 символов']"
          />
          <q-select
            v-model="form.group"
            :options="GROUPS"
            label="Группа"
            outlined
            :disable="saving"
            lazy-rules
            :rules="[(val) => !!val || 'Выберите группу']"
          />
          <q-input
            v-model.number="form.grade"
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
          <DateField
            v-model="form.enrollmentDate"
            label="Дата поступления"
            :disable="saving"
            :rules="[(val) => !!val || 'Укажите дату']"
          />
          <q-option-group
            v-model="form.status"
            :options="statusOptions"
            :disable="saving"
            aria-label="Статус обучения"
          />
          <DateField
            v-if="form.status === 'leave'"
            v-model="form.leaveEndDate"
            label="Дата окончания отпуска"
            :disable="saving"
            :rules="[
              (val) => !!val || 'Укажите дату окончания отпуска',
              (val) => val > form.enrollmentDate || 'Должна быть позже даты поступления',
            ]"
          />
          <q-input
            v-if="form.status === 'expelled'"
            v-model="form.expelledReason"
            label="Причина отчисления"
            outlined
            :disable="saving"
            lazy-rules
            :rules="[(val) => !!val.trim() || 'Укажите причину отчисления']"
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
import { reactive } from 'vue';
import DateField from '@/components/DateField.vue';
import { GROUPS, STUDENT_STATUSES } from '@/constants';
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

const statusOptions = Object.entries(STUDENT_STATUSES).map(([value, { label }]) => ({
  value,
  label,
}));

const form = reactive(getFormValues(null));

function getFormValues(student: Student | null) {
  return {
    name: student?.name ?? '',
    group: student?.group ?? '',
    grade: student?.grade ?? null,
    enrollmentDate: student?.enrollmentDate ?? '',
    status: student?.status ?? 'active',
    leaveEndDate: student?.leaveEndDate ?? '',
    expelledReason: student?.expelledReason ?? '',
  };
}

function fillForm() {
  Object.assign(form, getFormValues(props.student));
}

// Окно закрывает родитель после успешного ответа сервера
function onSubmit() {
  if (props.saving) return;

  emit('save', {
    name: form.name.trim(),
    group: form.group,
    grade: form.grade ?? 0,
    enrollmentDate: form.enrollmentDate,
    status: form.status,
    leaveEndDate: form.status === 'leave' ? form.leaveEndDate : '',
    expelledReason: form.status === 'expelled' ? form.expelledReason.trim() : '',
  });
}
</script>

<style scoped>
.student-dialog {
  width: 400px;
}
</style>
