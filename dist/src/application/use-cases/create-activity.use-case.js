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
exports.CreateActivityUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infrastructure/prisma/prisma.service");
const business_error_1 = require("../../domain/errors/business.error");
let CreateActivityUseCase = class CreateActivityUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(userId, dto) {
        const classroomList = await this.prisma.classroomList.findUnique({
            where: { id: dto.classroomListId, deletedAt: null },
            include: { classroom: true }
        });
        if (!classroomList)
            throw new business_error_1.RecordNotFoundException();
        if (classroomList.classroom.userId !== userId)
            throw new business_error_1.UnauthorizedAccessError();
        let declarative = 0, procedural = 0, attitudinal = 0;
        if (!dto.declarativeQualification || dto.declarativeQualification === 0) {
            declarative = dto.proceduralQualification * 0.05;
            procedural = dto.proceduralQualification - declarative;
        }
        else {
            declarative = dto.declarativeQualification;
            procedural = dto.proceduralQualification;
        }
        if (!dto.attitudinalQualification || dto.attitudinalQualification === 0) {
            attitudinal = dto.proceduralQualification * 0.10;
            procedural = procedural - attitudinal;
        }
        else {
            attitudinal = dto.attitudinalQualification;
        }
        if (dto.subType === 'EXAMEN' || dto.subType === 'PROYECTO') {
            procedural = dto.proceduralQualification;
        }
        return await this.prisma.$transaction(async (tx) => {
            const activity = await tx.activityClass.create({
                data: {
                    name: dto.name,
                    date: new Date(),
                    qualification: procedural,
                    classroomListId: dto.classroomListId,
                    type: dto.type,
                    subType: dto.subType,
                }
            });
            const studentsInClass = await tx.classroomStudent.findMany({
                where: {
                    classroomListId: dto.classroomListId,
                    unitNumber: dto.unitNumber,
                    deletedAt: null
                }
            });
            if (studentsInClass.length > 0) {
                const enrollments = studentsInClass.map(s => ({
                    classroomStudentId: s.id,
                    activityClassId: activity.id,
                    declarativeQualification: 0,
                    attitudinalQualification: 0,
                    proceduralQualification: 0,
                }));
                await tx.activityStudent.createMany({
                    data: enrollments
                });
            }
            return activity;
        });
    }
};
exports.CreateActivityUseCase = CreateActivityUseCase;
exports.CreateActivityUseCase = CreateActivityUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CreateActivityUseCase);
//# sourceMappingURL=create-activity.use-case.js.map