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
exports.GetActivitiesUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infrastructure/prisma/prisma.service");
const business_error_1 = require("../../domain/errors/business.error");
let GetActivitiesUseCase = class GetActivitiesUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getActivitiesForStudent(userId, classroomStudentId) {
        const cs = await this.prisma.classroomStudent.findUnique({
            where: { id: classroomStudentId, deletedAt: null },
            include: { classroomList: { include: { classroom: true } } }
        });
        if (!cs)
            throw new business_error_1.RecordNotFoundException();
        if (cs.classroomList.classroom.userId !== userId)
            throw new business_error_1.UnauthorizedAccessError();
        const activityStudents = await this.prisma.activityStudent.findMany({
            where: {
                classroomStudentId,
                deletedAt: null
            },
            include: {
                activityClass: true
            }
        });
        return activityStudents.map(as => {
            const qualification = as.declarativeQualification + as.attitudinalQualification + as.proceduralQualification;
            return {
                id: as.activityClass.id,
                name: as.activityClass.name,
                date: as.activityClass.date,
                type: as.activityClass.type,
                subType: as.activityClass.subType,
                qualification: qualification,
            };
        });
    }
    async getStudentsForActivity(userId, activityClassId) {
        const ac = await this.prisma.activityClass.findUnique({
            where: { id: activityClassId, deletedAt: null },
            include: { classroomList: { include: { classroom: true } } }
        });
        if (!ac)
            throw new business_error_1.RecordNotFoundException();
        if (ac.classroomList.classroom.userId !== userId)
            throw new business_error_1.UnauthorizedAccessError();
        const activityStudents = await this.prisma.activityStudent.findMany({
            where: {
                activityClassId,
                deletedAt: null
            },
            include: {
                classroomStudent: {
                    include: {
                        student: {
                            include: { list: true }
                        }
                    }
                }
            }
        });
        return activityStudents.map(as => {
            const student = as.classroomStudent.student;
            const total = as.declarativeQualification + as.attitudinalQualification + as.proceduralQualification;
            return {
                id: as.id,
                name: `${student.firstName} ${student.lastName}`,
                code: student.code,
                listName: student.list.name,
                qualification: total,
                declarativeQualification: as.declarativeQualification,
                attitudinalQualification: as.attitudinalQualification,
                proceduralQualification: as.proceduralQualification,
            };
        });
    }
};
exports.GetActivitiesUseCase = GetActivitiesUseCase;
exports.GetActivitiesUseCase = GetActivitiesUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GetActivitiesUseCase);
//# sourceMappingURL=get-activities.use-case.js.map