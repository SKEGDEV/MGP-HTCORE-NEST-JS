import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { Student } from '@prisma/client';
import { UpdateStudentDto } from '../../presentation/dtos/student.dto';
export declare class UpdateStudentUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(userId: string, studentId: number, dto: UpdateStudentDto): Promise<Student>;
}
