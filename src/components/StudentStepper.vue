<template>
  <q-stepper v-model="step" flat animated alternative-labels :contracted="$q.screen.xs">
    <q-step :name="1" title="Личные данные" icon="person" :done="step > 1">
      <q-form greedy @submit="step = 2">
        <StudentPersonalFields v-model="form" :saving="saving" />
        <q-stepper-navigation class="row justify-end q-gutter-sm">
          <q-btn v-close-popup flat color="primary" label="Отмена" no-caps />
          <q-btn type="submit" color="primary" label="Далее" no-caps />
        </q-stepper-navigation>
      </q-form>
    </q-step>

    <q-step :name="2" title="Учебные данные" icon="school" :done="step > 2">
      <q-form class="q-gutter-y-xs" greedy @submit="step = 3">
        <StudentStudyFields v-model="form" :saving="saving" />
        <q-stepper-navigation class="row justify-end q-gutter-sm">
          <q-btn flat color="primary" label="Назад" no-caps @click="step = 1" />
          <q-btn type="submit" color="primary" label="Далее" no-caps />
        </q-stepper-navigation>
      </q-form>
    </q-step>

    <q-step :name="3" title="Подтверждение" icon="check">
      <q-list dense>
        <q-item v-for="{ label, value } in summary" :key="label">
          <q-item-section>{{ label }}</q-item-section>
          <q-item-section class="text-weight-medium">{{ value }}</q-item-section>
        </q-item>
      </q-list>
      <q-stepper-navigation class="row justify-end q-gutter-sm">
        <q-btn flat color="primary" label="Назад" no-caps :disable="saving" @click="step = 2" />
        <q-btn
          color="primary"
          label="Сохранить"
          no-caps
          :loading="saving"
          @click="emit('submit')"
        />
      </q-stepper-navigation>
    </q-step>
  </q-stepper>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import StudentPersonalFields from '@/components/StudentPersonalFields.vue';
import StudentStudyFields from '@/components/StudentStudyFields.vue';
import { STUDENT_STATUSES } from '@/constants';
import type { StudentFormValues } from '@/types/student';
import { formatDay } from '@/utils/date';

const form = defineModel<StudentFormValues>({ required: true });

defineProps<{
  saving: boolean;
}>();

const emit = defineEmits<{
  submit: [];
}>();

const step = ref(1);

const summary = computed(() => {
  const { name, group, grade, enrollmentDate, status, leaveEndDate, expelledReason } = form.value;
  const rows = [
    { label: 'Имя', value: name },
    { label: 'Группа', value: group },
    { label: 'Оценка', value: grade },
    { label: 'Дата поступления', value: formatDay(enrollmentDate) },
    { label: 'Статус обучения', value: STUDENT_STATUSES[status].label },
  ];
  if (status === 'leave') rows.push({ label: 'Окончание отпуска', value: formatDay(leaveEndDate) });
  if (status === 'expelled') rows.push({ label: 'Причина отчисления', value: expelledReason });
  return rows;
});
</script>
