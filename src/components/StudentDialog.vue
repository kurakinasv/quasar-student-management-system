<template>
  <q-dialog v-model="open" persistent @before-show="fillForm">
    <q-card :class="student ? 'edit-card' : 'add-card'">
      <q-card-section class="text-h6">
        {{ student ? 'Редактировать студента' : 'Новый студент' }}
      </q-card-section>

      <q-form v-if="student" greedy @submit="onSubmit">
        <q-card-section class="q-pt-none q-gutter-y-xs">
          <StudentPersonalFields v-model="form" :saving="saving" />
          <StudentStudyFields v-model="form" :saving="saving" />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn v-close-popup flat color="primary" label="Отмена" no-caps :disable="saving" />
          <q-btn type="submit" color="primary" label="Сохранить" no-caps :loading="saving" />
        </q-card-actions>
      </q-form>

      <StudentStepper v-else v-model="form" :saving="saving" @submit="onSubmit" />
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import StudentPersonalFields from '@/components/StudentPersonalFields.vue';
import StudentStepper from '@/components/StudentStepper.vue';
import StudentStudyFields from '@/components/StudentStudyFields.vue';
import type { Student, StudentFormData, StudentFormValues } from '@/types/student';

const open = defineModel<boolean>({ required: true });

const props = defineProps<{
  /** null — добавление нового студента */
  student: Student | null;
  saving: boolean;
}>();

const emit = defineEmits<{
  save: [data: StudentFormData];
}>();

const form = ref(getFormValues(null));

function getFormValues(student: Student | null): StudentFormValues {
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
  form.value = getFormValues(props.student);
}

// Окно закрывает родитель после успешного ответа сервера
function onSubmit() {
  if (props.saving) return;

  const { name, grade, status, leaveEndDate, expelledReason } = form.value;
  emit('save', {
    ...form.value,
    name: name.trim(),
    grade: grade ?? 0,
    leaveEndDate: status === 'leave' ? leaveEndDate : '',
    expelledReason: status === 'expelled' ? expelledReason.trim() : '',
  });
}
</script>

<style scoped>
.edit-card {
  width: 400px;
}

.add-card {
  width: 560px;
}
</style>
