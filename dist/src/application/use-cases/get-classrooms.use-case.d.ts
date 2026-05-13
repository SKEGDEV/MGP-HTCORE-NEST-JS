import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { Classroom } from '@prisma/client';
export interface GetClassroomsQuery {
    userId: string;
    year?: number;
}
export declare class GetClassroomsUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(query: GetClassroomsQuery): Promise<Classroom[]>;
}
