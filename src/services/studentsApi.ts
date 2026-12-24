import axios from 'axios';
import type { Student, StudentFormData } from '@/types/student';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000,
});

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

export function errorMessage(error: unknown) {
  if (axios.isAxiosError(error) && error.response) {
    return `Ошибка сервера: HTTP ${error.response.status}`;
  }
  return 'Не удалось связаться с сервером. Проверьте API.';
}
