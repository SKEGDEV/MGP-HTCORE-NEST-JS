import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { ActivityStudent } from '@prisma/client';
export interface EvaluateActivityStudentDto {
    userId: string;
    classroomStudentId: number;
    activityClassId: number;
    declarativeQualification: number;
    attitudinalQualification: number;
    proceduralQualification: number;
}
export declare class EvaluateActivityStudentUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(dto: EvaluateActivityStudentDto): Promise<ActivityStudent>;
}
