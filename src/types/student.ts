export type StudentStatus = 'active' | 'leave' | 'expelled';

export interface Student {
  id: number;
  name: string;
  group: string;
  grade: number;
  /** ГГГГ-ММ-ДД */
  enrollmentDate: string;
  status: StudentStatus;
  /** ГГГГ-ММ-ДД, пустая строка вне академического отпуска */
  leaveEndDate: string;
  /** Пустая строка, если студент не отчислен */
  expelledReason: string;
  /** ГГГГ-ММ-ДД */
  addedAt: string;
}

export type StudentFormData = Omit<Student, 'id' | 'addedAt'>;

/** Значения полей формы: оценка может быть ещё не введена */
export type StudentFormValues = Omit<StudentFormData, 'grade'> & { grade: number | null };
