import { ClassroomType } from '@prisma/client';
export declare class CreateClassroomDto {
    name: string;
    type: ClassroomType;
}
export declare class GetClassroomsQueryDto {
    year?: number;
}
