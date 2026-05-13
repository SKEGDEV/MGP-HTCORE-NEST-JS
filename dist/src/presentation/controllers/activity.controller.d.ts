import { EvaluateActivityStudentUseCase } from '../../application/use-cases/evaluate-activity-student.use-case';
import { CreateActivityUseCase } from '../../application/use-cases/create-activity.use-case';
import { GetActivitiesUseCase } from '../../application/use-cases/get-activities.use-case';
import { EvaluateActivityDto } from '../dtos/evaluate-activity.dto';
import { CreateActivityDto } from '../dtos/activity.dto';
export declare class ActivityController {
    private readonly evaluateActivityUseCase;
    private readonly createActivityUseCase;
    private readonly getActivitiesUseCase;
    constructor(evaluateActivityUseCase: EvaluateActivityStudentUseCase, createActivityUseCase: CreateActivityUseCase, getActivitiesUseCase: GetActivitiesUseCase);
    createActivity(userId: string, dto: CreateActivityDto): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        classroomListId: number;
        qualification: number;
        type: import("@prisma/client").$Enums.ActivityType;
        subType: import("@prisma/client").$Enums.ActivitySubType;
        date: Date;
        ref: number | null;
    }>;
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
    evaluateStudentActivity(userId: string, dto: EvaluateActivityDto): Promise<{
        id: number;
        classroomStudentId: number;
        activityClassId: number;
        declarativeQualification: number;
        attitudinalQualification: number;
        proceduralQualification: number;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
}
