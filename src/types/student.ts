export interface Student {
  id: number;
  name: string;
  group: string;
  grade: number;
  /** ГГГГ-ММ-ДД */
  addedAt: string;
}

export type StudentFormData = Pick<Student, 'name' | 'group' | 'grade'>;
