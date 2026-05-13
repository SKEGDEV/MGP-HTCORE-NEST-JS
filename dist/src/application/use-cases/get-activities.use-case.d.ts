import { PrismaService } from '../../infrastructure/prisma/prisma.service';
export declare class GetActivitiesUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getActivitiesForStudent(userId: string, classroomStudentId: number): Promise<{
        id: number;
        name: string;
        date: Date;
        type: import("@prisma/client").$Enums.ActivityType;
        subType: import("@prisma/client").$Enums.ActivitySubType;
        qualification: number;
    }[]>;
    getStudentsForActivity(userId: string, activityClassId: number): Promise<{
        id: number;
        name: string;
        code: string;
        listName: string;
        qualification: number;
        declarativeQualification: number;
        attitudinalQualification: number;
        proceduralQualification: number;
    }[]>;
}
