import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { Grade, Section, Level, StudentList } from '@prisma/client';
export interface CreateStudentListDto {
    userId: string;
    name: string;
    grade: Grade;
    section: Section;
    level: Level;
}
export declare class CreateStudentListUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(dto: CreateStudentListDto): Promise<StudentList>;
}
