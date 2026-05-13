import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { Student } from '@prisma/client';
import { CreateStudentDto } from '../../presentation/dtos/student.dto';
export declare class CreateStudentWithEnrollmentUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(userId: string, dto: CreateStudentDto): Promise<Student>;
}
