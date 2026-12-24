<template>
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
    :rules="[(val) => (typeof val === 'number' && val >= 0 && val <= 100) || 'Число от 0 до 100']"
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
</template>

<script setup lang="ts">
import DateField from '@/components/DateField.vue';
import { GROUPS, STUDENT_STATUSES } from '@/constants';
import type { StudentFormValues } from '@/types/student';

const form = defineModel<StudentFormValues>({ required: true });

defineProps<{
  saving: boolean;
}>();

const statusOptions = Object.entries(STUDENT_STATUSES).map(([value, { label }]) => ({
  value,
  label,
}));
</script>
