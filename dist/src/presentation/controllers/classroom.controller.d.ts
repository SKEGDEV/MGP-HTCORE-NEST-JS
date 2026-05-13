import { CreateClassroomUseCase } from '../../application/use-cases/create-classroom.use-case';
import { GetClassroomsUseCase } from '../../application/use-cases/get-classrooms.use-case';
import { CreateClassroomDto, GetClassroomsQueryDto } from '../dtos/classroom.dto';
export declare class ClassroomController {
    private readonly createClassroomUseCase;
    private readonly getClassroomsUseCase;
    constructor(createClassroomUseCase: CreateClassroomUseCase, getClassroomsUseCase: GetClassroomsUseCase);
    createClassroom(userId: string, dto: CreateClassroomDto): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        userId: string;
        type: import("@prisma/client").$Enums.ClassroomType;
        status: import("@prisma/client").$Enums.Status;
        recordDate: Date;
    }>;
    getClassrooms(userId: string, query: GetClassroomsQueryDto): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        userId: string;
        type: import("@prisma/client").$Enums.ClassroomType;
        status: import("@prisma/client").$Enums.Status;
        recordDate: Date;
    }[]>;
}
