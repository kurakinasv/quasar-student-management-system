import { useLocalStorage } from '@/composables/useLocalStorage';
import type { Student } from '@/types/student';

export function useStudents() {
  return useLocalStorage<Student[]>('students', [
    { id: 1, name: 'Ali', group: 'ФР-101', grade: 80, addedAt: '2026-09-01' },
    { id: 2, name: 'Sara', group: 'ФР-102', grade: 90, addedAt: '2026-09-03' },
    { id: 3, name: 'Omar', group: 'БЭ-201', grade: 55, addedAt: '2026-09-15' },
    { id: 4, name: 'Анна', group: 'ФР-101', grade: 95, addedAt: '2026-10-07' },
    { id: 5, name: 'Иван', group: 'БЭ-201', grade: 74, addedAt: '2026-10-21' },
    { id: 6, name: 'Мария', group: 'АН-101', grade: 48, addedAt: '2026-11-12' },
  ]);
}
