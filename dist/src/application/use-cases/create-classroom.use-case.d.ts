import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { ClassroomType, Classroom } from '@prisma/client';
export interface CreateClassroomDto {
    userId: string;
    name: string;
    type: ClassroomType;
}
export declare class CreateClassroomUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(dto: CreateClassroomDto): Promise<Classroom>;
}
