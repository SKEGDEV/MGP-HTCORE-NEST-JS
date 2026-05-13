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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivityController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const evaluate_activity_student_use_case_1 = require("../../application/use-cases/evaluate-activity-student.use-case");
const create_activity_use_case_1 = require("../../application/use-cases/create-activity.use-case");
const get_activities_use_case_1 = require("../../application/use-cases/get-activities.use-case");
const evaluate_activity_dto_1 = require("../dtos/evaluate-activity.dto");
const activity_dto_1 = require("../dtos/activity.dto");
let ActivityController = class ActivityController {
    evaluateActivityUseCase;
    createActivityUseCase;
    getActivitiesUseCase;
    constructor(evaluateActivityUseCase, createActivityUseCase, getActivitiesUseCase) {
        this.evaluateActivityUseCase = evaluateActivityUseCase;
        this.createActivityUseCase = createActivityUseCase;
        this.getActivitiesUseCase = getActivitiesUseCase;
    }
    async createActivity(userId, dto) {
        return this.createActivityUseCase.execute(userId, dto);
    }
    async getActivitiesForStudent(userId, classroomStudentId) {
        return this.getActivitiesUseCase.getActivitiesForStudent(userId, classroomStudentId);
    }
    async getStudentsForActivity(userId, activityClassId) {
        return this.getActivitiesUseCase.getStudentsForActivity(userId, activityClassId);
    }
    async evaluateStudentActivity(userId, dto) {
        const result = await this.evaluateActivityUseCase.execute({
            userId,
            classroomStudentId: dto.classroomStudentId,
            activityClassId: dto.activityClassId,
            declarativeQualification: dto.declarativeQualification,
            attitudinalQualification: dto.attitudinalQualification,
            proceduralQualification: dto.proceduralQualification,
        });
        return result;
    }
};
exports.ActivityController = ActivityController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(201),
    (0, swagger_1.ApiOperation)({ summary: 'Crear una nueva actividad y matricular a la clase' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id' }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, activity_dto_1.CreateActivityDto]),
    __metadata("design:returntype", Promise)
], ActivityController.prototype, "createActivity", null);
__decorate([
    (0, common_1.Get)('student/:classroomStudentId'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Obtener las actividades de un estudiante' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id' }),
    (0, swagger_1.ApiParam)({ name: 'classroomStudentId' }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __param(1, (0, common_1.Param)('classroomStudentId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", Promise)
], ActivityController.prototype, "getActivitiesForStudent", null);
__decorate([
    (0, common_1.Get)(':activityClassId/students'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Obtener los estudiantes matriculados en una actividad' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id' }),
    (0, swagger_1.ApiParam)({ name: 'activityClassId' }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __param(1, (0, common_1.Param)('activityClassId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", Promise)
], ActivityController.prototype, "getStudentsForActivity", null);
__decorate([
    (0, common_1.Post)('evaluate'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Evaluar actividad de un estudiante y recalcular su nota total' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id', description: 'ID del usuario autenticado inyectado por API Gateway', required: true }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Evaluación procesada exitosamente' }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, evaluate_activity_dto_1.EvaluateActivityDto]),
    __metadata("design:returntype", Promise)
], ActivityController.prototype, "evaluateStudentActivity", null);
exports.ActivityController = ActivityController = __decorate([
    (0, swagger_1.ApiTags)('Activities'),
    (0, common_1.Controller)('activities'),
    __metadata("design:paramtypes", [evaluate_activity_student_use_case_1.EvaluateActivityStudentUseCase,
        create_activity_use_case_1.CreateActivityUseCase,
        get_activities_use_case_1.GetActivitiesUseCase])
], ActivityController);
//# sourceMappingURL=activity.controller.js.map