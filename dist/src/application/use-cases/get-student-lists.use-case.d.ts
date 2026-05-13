import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { StudentList } from '@prisma/client';
export declare class GetStudentListsUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(userId: string): Promise<StudentList[]>;
}
