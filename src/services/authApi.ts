import { api } from '@/services/api';
import type { User } from '@/types/user';

/** Учебная проверка: пароль лежит в db.json открытым текстом, совпадение ищет фильтр JSON Server */
export async function findUser(username: string, password: string) {
  const { data } = await api.get<User[]>('/users', { params: { username, password } });
  return data[0] ?? null;
}
