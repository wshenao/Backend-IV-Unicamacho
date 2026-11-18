
export interface Course {
    id: number;
    title: string;
    capacity: number;
    instructorId?: number | null; // dueno del curso
}

export type CourseInput = Omit<Course, 'id'>;