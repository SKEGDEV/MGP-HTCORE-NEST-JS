export declare class CreateStudentDto {
    firstName: string;
    lastName: string;
    code: string;
    listId: number;
    birthday?: Date;
    motherNumber?: string;
    fatherNumber?: string;
    phoneNumber?: string;
}
export declare class UpdateStudentDto {
    firstName: string;
    lastName: string;
    code: string;
    birthday?: Date;
    motherNumber?: string;
    fatherNumber?: string;
    phoneNumber?: string;
}
export declare class BulkCreateStudentsDto {
    students: CreateStudentDto[];
}
