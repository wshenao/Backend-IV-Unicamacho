export interface Instructor {
  id: number;
  name: string;
  email: string;
}

export type InstructorInput = Omit<Instructor, 'id'>;
