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
exports.BulkCreateStudentsUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infrastructure/prisma/prisma.service");
const business_error_1 = require("../../domain/errors/business.error");
let BulkCreateStudentsUseCase = class BulkCreateStudentsUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(userId, dto) {
        if (dto.students.length === 0)
            return { count: 0 };
        const listIds = [...new Set(dto.students.map(s => s.listId))];
        for (const listId of listIds) {
            const list = await this.prisma.studentList.findUnique({ where: { id: listId, deletedAt: null } });
            if (!list)
                throw new business_error_1.RecordNotFoundException();
            if (list.userId !== userId)
                throw new business_error_1.UnauthorizedAccessError();
        }
        const dataToInsert = dto.students.map(s => ({
            userId,
            listId: s.listId,
            firstName: s.firstName,
            lastName: s.lastName,
            code: s.code,
            birthday: s.birthday,
            motherNumber: s.motherNumber,
            fatherNumber: s.fatherNumber,
            phoneNumber: s.phoneNumber,
        }));
        return this.prisma.student.createMany({
            data: dataToInsert
        });
    }
};
exports.BulkCreateStudentsUseCase = BulkCreateStudentsUseCase;
exports.BulkCreateStudentsUseCase = BulkCreateStudentsUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BulkCreateStudentsUseCase);
//# sourceMappingURL=bulk-create-students.use-case.js.map