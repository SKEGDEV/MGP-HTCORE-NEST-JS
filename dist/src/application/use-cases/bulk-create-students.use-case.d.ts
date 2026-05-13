import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { BulkCreateStudentsDto } from '../../presentation/dtos/student.dto';
export declare class BulkCreateStudentsUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(userId: string, dto: BulkCreateStudentsDto): Promise<import("@prisma/client").Prisma.BatchPayload>;
}
