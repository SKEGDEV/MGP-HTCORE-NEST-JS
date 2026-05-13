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
exports.GetReportDataUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infrastructure/prisma/prisma.service");
const business_error_1 = require("../../domain/errors/business.error");
let GetReportDataUseCase = class GetReportDataUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(query) {
        const { userId, reportKey, payload } = query;
        if (reportKey === 'QUALIFICATIONS') {
            const studentId = parseInt(payload.studentId, 10);
            const year = parseInt(payload.year, 10);
            return this.getQualificationsData(userId, studentId, year);
        }
        if (reportKey === 'COTEJO') {
            const classroomListId = parseInt(payload.classroomListId, 10);
            const unitNumber = parseInt(payload.unitNumber, 10);
            return this.getCotejoData(userId, classroomListId, unitNumber);
        }
        throw new Error('Report key no implementado');
    }
    async getQualificationsData(userId, studentId, year) {
        const student = await this.prisma.student.findUnique({
            where: { id: studentId, deletedAt: null },
            include: { list: true }
        });
        if (!student)
            throw new business_error_1.RecordNotFoundException();
        if (student.list.userId !== userId)
            throw new business_error_1.UnauthorizedAccessError();
        const startOfYear = new Date(year, 0, 1);
        const endOfYear = new Date(year, 11, 31, 23, 59, 59);
        const classroomStudents = await this.prisma.classroomStudent.findMany({
            where: {
                studentId,
                deletedAt: null,
                classroomList: {
                    classroom: {
                        recordDate: {
                            gte: startOfYear,
                            lte: endOfYear
                        }
                    }
                }
            },
            include: {
                classroomList: {
                    include: { classroom: true }
                }
            }
        });
        const qualificationsByClass = {};
        for (const cs of classroomStudents) {
            const className = cs.classroomList.classroom.name;
            if (!qualificationsByClass[className]) {
                qualificationsByClass[className] = { Name: className, unit1: 0, unit2: 0, unit3: 0, unit4: 0 };
            }
            qualificationsByClass[className][`unit${cs.unitNumber}`] = cs.qualification;
        }
        return Object.values(qualificationsByClass).map(q => {
            const average = (q.unit1 + q.unit2 + q.unit3 + q.unit4) / 4;
            return { ...q, average };
        });
    }
    async getCotejoData(userId, classroomListId, unitNumber) {
        const classroomList = await this.prisma.classroomList.findUnique({
            where: { id: classroomListId, deletedAt: null },
            include: { classroom: true }
        });
        if (!classroomList)
            throw new business_error_1.RecordNotFoundException();
        if (classroomList.classroom.userId !== userId)
            throw new business_error_1.UnauthorizedAccessError();
        const activityStudents = await this.prisma.activityStudent.findMany({
            where: {
                classroomStudent: {
                    classroomListId,
                    unitNumber,
                    deletedAt: null
                },
                deletedAt: null
            },
            include: {
                classroomStudent: {
                    include: { student: true }
                },
                activityClass: true
            }
        });
        const studentsMap = {};
        for (const as of activityStudents) {
            const st = as.classroomStudent.student;
            if (!studentsMap[st.id]) {
                studentsMap[st.id] = {
                    studentId: st.id,
                    studentName: `${st.lastName} ${st.firstName}`,
                    activities: [],
                    total: 0
                };
            }
            const totalAct = as.proceduralQualification + as.declarativeQualification + as.attitudinalQualification;
            studentsMap[st.id].activities.push({
                activityName: as.activityClass.name,
                procedural: as.proceduralQualification,
                declarative: as.declarativeQualification,
                attitudinal: as.attitudinalQualification,
                total: totalAct
            });
            studentsMap[st.id].total += totalAct;
        }
        return Object.values(studentsMap);
    }
};
exports.GetReportDataUseCase = GetReportDataUseCase;
exports.GetReportDataUseCase = GetReportDataUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GetReportDataUseCase);
//# sourceMappingURL=get-report-data.use-case.js.map