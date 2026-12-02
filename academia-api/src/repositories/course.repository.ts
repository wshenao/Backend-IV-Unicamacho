import { Prisma } from "@prisma/client";
import {prisma} from '../lib/prisma';
import { Course, CourseInput } from "../models/course.model";


function isNotFound(error: unknown): boolean {
    return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025';
}

// Cada curso con el numero de matriculas confirmadas, en UNA sola consulta.
const withEnrolled = {
    _count: { select: { enrollments: { where: { status: 'CONFIRMED' } } } },
} satisfies Prisma.CourseInclude;

type CourseRow = Course & { _count: { enrollments: number } };

// De { ..., _count: { enrollments: 12 } } a { ..., enrolled: 12 }
function toCourse({ _count, ...course }: CourseRow) {
    return { ...course, enrolled: _count.enrollments };
}

export async function findPage({ search, page, limit }: { search?: string; page: number; limit: number }) {
    const where: Prisma.CourseWhereInput = search
        ? { title: { contains: search, mode: 'insensitive' } }
        : {};
    const [rows, total] = await Promise.all([
        prisma.course.findMany({
            where,
            orderBy: { id: 'asc' },
            skip: (page - 1) * limit,
            take: limit,
            include: withEnrolled,
        }),
        prisma.course.count({ where }),
    ]);
    return { courses: rows.map(toCourse), total };
}

export async function findById(id: number) {
    const row = await prisma.course.findUnique({ where: { id }, include: withEnrolled });
    return row ? toCourse(row) : null;
}

// Los cursos del instructor que corresponde a una cuenta de usuario.
export async function findByInstructorUser(userId: number) {
    const rows = await prisma.course.findMany({
        where: { instructor: { userId } },
        orderBy: { id: 'asc' },
        include: withEnrolled,
    });
    return rows.map(toCourse);
}

export function create(data: CourseInput) {
    return prisma.course.create({ data });
}

export async function update(id: number, data: Partial<CourseInput>) {
    try {
        return await prisma.course.update({ where: {id}, data });
    } catch (error){
        if (isNotFound(error)) return null;
        throw error;
    }
}

export async function remove(id: number): Promise<boolean> {
    try{
        await prisma.course.delete({ where: { id } });
        return true;
    } catch (error){
        if (isNotFound(error)) return false;
        throw error;
    }
}

// El curso junto con el usuario dueno (el userId de su instructor).
export function findWithOwner(id: number) {
    return prisma.course.findUnique({
        where: { id },
        include: { instructor: { select: { userId: true } } },
    });
}
