import { ActivityType, ActivitySubType } from '@prisma/client';
export declare class CreateActivityDto {
    name: string;
    declarativeName?: string;
    attitudinalName?: string;
    proceduralQualification: number;
    declarativeQualification?: number;
    attitudinalQualification?: number;
    classroomListId: number;
    unitNumber: number;
    type: ActivityType;
    subType: ActivitySubType;
}
