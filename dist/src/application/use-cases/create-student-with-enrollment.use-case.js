"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateStudentWithEnrollmentUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infrastructure/prisma/prisma.service");
const business_error_1 = require("../../domain/errors/business.error");
let CreateStudentWithEnrollmentUseCase = class CreateStudentWithEnrollmentUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(userId, dto) {
        const list = await this.prisma.studentList.findUnique({
            where: { id: dto.listId, deletedAt: null },
            include: {
                classroomLists: {
                    include: {
                        activityClasses: true
                    }
                }
            }
        });
        if (!list)
            throw new business_error_1.RecordNotFoundException();
        if (list.userId !== userId)
            throw new business_error_1.UnauthorizedAccessError();
        return await this.prisma.$transaction(async (tx) => {
            const student = await tx.student.create({
                data: {
                    userId,
                    listId: dto.listId,
                    firstName: dto.firstName,
                    lastName: dto.lastName,
                    code: dto.code,
                    birthday: dto.birthday,
                    motherNumber: dto.motherNumber,
                    fatherNumber: dto.fatherNumber,
                    phoneNumber: dto.phoneNumber,
                }
            });
            for (const classroomList of list.classroomLists) {
                const existingClassroomStudents = await tx.classroomStudent.findMany({
                    where: { classroomListId: classroomList.id },
                    distinct: ['unitNumber'],
                    select: { unitNumber: true }
                });
                for (const ec of existingClassroomStudents) {
                    const classroomStudent = await tx.classroomStudent.create({
                        data: {
                            studentId: student.id,
                            classroomListId: classroomList.id,
                            unitNumber: ec.unitNumber,
                            qualification: 0
                        }
                    });
                    for (const activity of classroomList.activityClasses) {
                        await tx.activityStudent.create({
                            data: {
                                classroomStudentId: classroomStudent.id,
                                activityClassId: activity.id,
                                declarativeQualification: 0,
                                attitudinalQualification: 0,
                                proceduralQualification: 0,
                            }
                        });
                    }
                }
            }
            return student;
        });
    }
};
exports.CreateStudentWithEnrollmentUseCase = CreateStudentWithEnrollmentUseCase;
exports.CreateStudentWithEnrollmentUseCase = CreateStudentWithEnrollmentUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CreateStudentWithEnrollmentUseCase);
//# sourceMappingURL=create-student-with-enrollment.use-case.js.map