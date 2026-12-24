import { computed, ref } from 'vue';
import { date } from 'quasar';
import { defineStore } from 'pinia';
import { GRADE_STEP, MAX_GRADE, PASS_GRADE } from '@/constants';
import { errorMessage } from '@/services/api';
import { createStudent, deleteStudent, getStudents, patchStudent } from '@/services/studentsApi';
import type { Student, StudentFormData } from '@/types/student';

export const useStudentsStore = defineStore('students', () => {
  const students = ref<Student[]>([]);
  const loading = ref(false);
  const saving = ref(false);
  /** Остаётся true, если повторная загрузка не удалась: старые данные ещё можно показывать */
  const loaded = ref(false);
  const error = ref('');

  const busy = computed(() => loading.value || saving.value);

  const total = computed(() => students.value.length);

  const average = computed(() => {
    if (!students.value.length) return 0;
    const sum = students.value.reduce((acc, student) => acc + student.grade, 0);
    return Math.round(sum / students.value.length);
  });

  const passedCount = computed(
    () => students.value.filter((student) => student.grade >= PASS_GRADE).length,
  );

  const failedCount = computed(() => total.value - passedCount.value);

  const bestStudent = computed(() =>
    students.value.reduce<Student | null>(
      (best, student) => (best && best.grade >= student.grade ? best : student),
      null,
    ),
  );

  async function loadStudents() {
    if (busy.value) return false;

    loading.value = true;
    error.value = '';
    try {
      students.value = await getStudents();
      loaded.value = true;
      return true;
    } catch (e) {
      error.value = errorMessage(e);
      return false;
    } finally {
      loading.value = false;
    }
  }

  /** Возвращает true только после успешного ответа сервера */
  async function mutate(task: () => Promise<void>) {
    if (busy.value || !loaded.value) return false;

    saving.value = true;
    error.value = '';
    try {
      await task();
      return true;
    } catch (e) {
      error.value = errorMessage(e);
      return false;
    } finally {
      saving.value = false;
    }
  }

  function addStudent(data: StudentFormData) {
    return mutate(async () => {
      const addedAt = date.formatDate(Date.now(), 'YYYY-MM-DD');
      students.value.push(await createStudent({ ...data, addedAt }));
    });
  }

  function updateStudent(id: number, data: Partial<StudentFormData>) {
    return mutate(async () => {
      const updated = await patchStudent(id, data);
      students.value = students.value.map((student) => (student.id === id ? updated : student));
    });
  }

  async function raiseGrade(id: number) {
    const student = students.value.find((item) => item.id === id);
    if (!student) return false;

    return updateStudent(id, { grade: Math.min(student.grade + GRADE_STEP, MAX_GRADE) });
  }

  function removeStudents(ids: number[]) {
    return mutate(async () => {
      // По одному: при ошибке в сторе останутся только неудалённые записи
      for (const id of ids) {
        await deleteStudent(id);
        students.value = students.value.filter((student) => student.id !== id);
      }
    });
  }

  function removeStudent(id: number) {
    return removeStudents([id]);
  }

  return {
    students,
    loading,
    saving,
    loaded,
    error,
    busy,
    total,
    average,
    passedCount,
    failedCount,
    bestStudent,
    loadStudents,
    addStudent,
    updateStudent,
    raiseGrade,
    removeStudent,
    removeStudents,
  };
});
