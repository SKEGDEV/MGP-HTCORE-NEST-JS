import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { CreateActivityDto } from '../../presentation/dtos/activity.dto';
import { ActivityClass } from '@prisma/client';
export declare class CreateActivityUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(userId: string, dto: CreateActivityDto): Promise<ActivityClass>;
}
