import { api } from '@/services/api';
import type { Student, StudentFormData } from '@/types/student';

export async function getStudents() {
  const { data } = await api.get<Student[]>('/students');
  return data;
}

/** id назначает сервер */
export async function createStudent(student: Omit<Student, 'id'>) {
  const { data } = await api.post<Student>('/students', student);
  return data;
}

export async function patchStudent(id: number, student: Partial<StudentFormData>) {
  const { data } = await api.patch<Student>(`/students/${id}`, student);
  return data;
}

export async function deleteStudent(id: number) {
  await api.delete(`/students/${id}`);
}
