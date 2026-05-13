import { Grade, Section, Level } from '@prisma/client';
export declare class CreateStudentListDto {
    name: string;
    grade: Grade;
    section: Section;
    level: Level;
}
export declare class AssociateListToClassroomDto {
    classroomId: number;
}
