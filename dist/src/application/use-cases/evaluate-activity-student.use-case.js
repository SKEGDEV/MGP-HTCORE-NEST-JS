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
exports.EvaluateActivityStudentUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infrastructure/prisma/prisma.service");
const business_error_1 = require("../../domain/errors/business.error");
let EvaluateActivityStudentUseCase = class EvaluateActivityStudentUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(dto) {
        const { userId, classroomStudentId, activityClassId, declarativeQualification, attitudinalQualification, proceduralQualification } = dto;
        const classroomStudent = await this.prisma.classroomStudent.findUnique({
            where: { id: classroomStudentId, deletedAt: null },
            include: {
                classroomList: {
                    include: {
                        classroom: true
                    }
                }
            }
        });
        if (!classroomStudent) {
            throw new business_error_1.RecordNotFoundException();
        }
        if (classroomStudent.classroomList.classroom.userId !== userId) {
            throw new business_error_1.UnauthorizedAccessError();
        }
        const existingEvaluation = await this.prisma.activityStudent.findFirst({
            where: {
                classroomStudentId,
                activityClassId,
                deletedAt: null
            }
        });
        const newTotal = declarativeQualification + attitudinalQualification + proceduralQualification;
        const oldTotal = existingEvaluation
            ? (existingEvaluation.declarativeQualification + existingEvaluation.attitudinalQualification + existingEvaluation.proceduralQualification)
            : 0;
        const qualificationDiff = newTotal - oldTotal;
        return await this.prisma.$transaction(async (tx) => {
            let evaluation;
            if (existingEvaluation) {
                evaluation = await tx.activityStudent.update({
                    where: { id: existingEvaluation.id },
                    data: {
                        declarativeQualification,
                        attitudinalQualification,
                        proceduralQualification,
                    }
                });
            }
            else {
                evaluation = await tx.activityStudent.create({
                    data: {
                        classroomStudentId,
                        activityClassId,
                        declarativeQualification,
                        attitudinalQualification,
                        proceduralQualification,
                    }
                });
            }
            if (qualificationDiff !== 0) {
                await tx.classroomStudent.update({
                    where: { id: classroomStudentId },
                    data: {
                        qualification: {
                            increment: qualificationDiff
                        }
                    }
                });
            }
            return evaluation;
        });
    }
};
exports.EvaluateActivityStudentUseCase = EvaluateActivityStudentUseCase;
exports.EvaluateActivityStudentUseCase = EvaluateActivityStudentUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EvaluateActivityStudentUseCase);
//# sourceMappingURL=evaluate-activity-student.use-case.js.map