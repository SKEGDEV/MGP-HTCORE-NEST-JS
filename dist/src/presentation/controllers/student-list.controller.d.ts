import { CreateStudentListUseCase } from '../../application/use-cases/create-student-list.use-case';
import { GetStudentListsUseCase } from '../../application/use-cases/get-student-lists.use-case';
import { AssociateListToClassroomUseCase } from '../../application/use-cases/associate-list-to-classroom.use-case';
import { CreateStudentListDto, AssociateListToClassroomDto } from '../dtos/student-list.dto';
export declare class StudentListController {
    private readonly createListUseCase;
    private readonly getListsUseCase;
    private readonly associateUseCase;
    constructor(createListUseCase: CreateStudentListUseCase, getListsUseCase: GetStudentListsUseCase, associateUseCase: AssociateListToClassroomUseCase);
    createList(userId: string, dto: CreateStudentListDto): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        userId: string;
        status: import("@prisma/client").$Enums.Status;
        recordDate: Date;
        grade: import("@prisma/client").$Enums.Grade;
        section: import("@prisma/client").$Enums.Section;
        level: import("@prisma/client").$Enums.Level;
    }>;
    getLists(userId: string): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        userId: string;
        status: import("@prisma/client").$Enums.Status;
        recordDate: Date;
        grade: import("@prisma/client").$Enums.Grade;
        section: import("@prisma/client").$Enums.Section;
        level: import("@prisma/client").$Enums.Level;
    }[]>;
    associateList(userId: string, listId: number, dto: AssociateListToClassroomDto): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        classroomId: number;
        listId: number;
    }>;
}
