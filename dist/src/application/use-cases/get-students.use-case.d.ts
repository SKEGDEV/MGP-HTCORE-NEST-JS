import { PrismaService } from '../../infrastructure/prisma/prisma.service';
export interface GetStudentsQuery {
    userId: string;
    listId?: number;
    classroomListId?: number;
    unitNumber?: number;
}
export declare class GetStudentsUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(query: GetStudentsQuery): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        userId: string;
        listId: number;
        status: import("@prisma/client").$Enums.Status;
        firstName: string;
        lastName: string;
        code: string;
        birthday: Date | null;
        motherNumber: string | null;
        fatherNumber: string | null;
        phoneNumber: string | null;
    }[] | {
        id: number;
        name: string;
        code: string;
        birthday: Date | null;
        status: import("@prisma/client").$Enums.Status;
        listName: string;
        qualification: number;
    }[]>;
}
