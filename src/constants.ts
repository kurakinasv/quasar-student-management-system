import type { StudentStatus } from '@/types/student';

export const PASS_GRADE = 60;
export const MAX_GRADE = 100;
export const GRADE_STEP = 5;

export const MAX_LOGIN_ATTEMPTS = 3;
export const LOGIN_LOCK_SECONDS = 10;

export const GROUPS = ['ФР-101', 'ФР-102', 'БЭ-201', 'АН-101'];

export const STUDENT_STATUSES: Record<
  StudentStatus,
  { label: string; color: string; textColor?: string }
> = {
  active: { label: 'Активен', color: 'positive' },
  leave: { label: 'Академический отпуск', color: 'warning', textColor: 'black' },
  expelled: { label: 'Отчислен', color: 'negative' },
};
