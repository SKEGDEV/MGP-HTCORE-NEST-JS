import { PrismaService } from '../../infrastructure/prisma/prisma.service';
export interface AssociateListDto {
    userId: string;
    listId: number;
    classroomId: number;
}
export declare class AssociateListToClassroomUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(dto: AssociateListDto): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        classroomId: number;
        listId: number;
    }>;
}
