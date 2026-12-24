import { computed } from 'vue';
import { date } from 'quasar';
import { defineStore } from 'pinia';
import { useLocalStorage } from '@/composables/useLocalStorage';
import { GRADE_STEP, MAX_GRADE, PASS_GRADE } from '@/constants';
import type { Student, StudentFormData } from '@/types/student';

export const useStudentsStore = defineStore('students', () => {
  const students = useLocalStorage<Student[]>('students', [
    { id: 1, name: 'Ali', group: 'ФР-101', grade: 80, addedAt: '2026-09-01' },
    { id: 2, name: 'Sara', group: 'ФР-102', grade: 90, addedAt: '2026-09-03' },
    { id: 3, name: 'Omar', group: 'БЭ-201', grade: 55, addedAt: '2026-09-15' },
    { id: 4, name: 'Анна', group: 'ФР-101', grade: 95, addedAt: '2026-10-07' },
    { id: 5, name: 'Иван', group: 'БЭ-201', grade: 74, addedAt: '2026-10-21' },
    { id: 6, name: 'Мария', group: 'АН-101', grade: 48, addedAt: '2026-11-12' },
  ]);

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

  function addStudent(data: StudentFormData) {
    const id = Math.max(0, ...students.value.map((student) => student.id)) + 1;
    const addedAt = date.formatDate(Date.now(), 'YYYY-MM-DD');
    students.value.push({ id, ...data, addedAt });
  }

  /** Возвращает false, если студента с таким id нет */
  function updateStudent(id: number, data: Partial<StudentFormData>) {
    const student = students.value.find((item) => item.id === id);
    if (!student) return false;

    Object.assign(student, data);
    return true;
  }

  function raiseGrade(id: number) {
    const student = students.value.find((item) => item.id === id);
    if (!student) return;

    student.grade = Math.min(student.grade + GRADE_STEP, MAX_GRADE);
  }

  function removeStudents(ids: number[]) {
    students.value = students.value.filter((student) => !ids.includes(student.id));
  }

  function removeStudent(id: number) {
    removeStudents([id]);
  }

  return {
    students,
    total,
    average,
    passedCount,
    failedCount,
    bestStudent,
    addStudent,
    updateStudent,
    raiseGrade,
    removeStudent,
    removeStudents,
  };
});
