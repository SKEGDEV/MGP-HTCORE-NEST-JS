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
exports.ClassroomController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const create_classroom_use_case_1 = require("../../application/use-cases/create-classroom.use-case");
const get_classrooms_use_case_1 = require("../../application/use-cases/get-classrooms.use-case");
const classroom_dto_1 = require("../dtos/classroom.dto");
let ClassroomController = class ClassroomController {
    createClassroomUseCase;
    getClassroomsUseCase;
    constructor(createClassroomUseCase, getClassroomsUseCase) {
        this.createClassroomUseCase = createClassroomUseCase;
        this.getClassroomsUseCase = getClassroomsUseCase;
    }
    async createClassroom(userId, dto) {
        return this.createClassroomUseCase.execute({
            userId,
            name: dto.name,
            type: dto.type,
        });
    }
    async getClassrooms(userId, query) {
        return this.getClassroomsUseCase.execute({
            userId,
            year: query.year,
        });
    }
};
exports.ClassroomController = ClassroomController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(201),
    (0, swagger_1.ApiOperation)({ summary: 'Crear una nueva clase' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id', description: 'ID del usuario autenticado' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Clase creada exitosamente' }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, classroom_dto_1.CreateClassroomDto]),
    __metadata("design:returntype", Promise)
], ClassroomController.prototype, "createClassroom", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Listar las clases del usuario' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id', description: 'ID del usuario autenticado' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Listado de clases' }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, classroom_dto_1.GetClassroomsQueryDto]),
    __metadata("design:returntype", Promise)
], ClassroomController.prototype, "getClassrooms", null);
exports.ClassroomController = ClassroomController = __decorate([
    (0, swagger_1.ApiTags)('Classrooms'),
    (0, common_1.Controller)('classrooms'),
    __metadata("design:paramtypes", [create_classroom_use_case_1.CreateClassroomUseCase,
        get_classrooms_use_case_1.GetClassroomsUseCase])
], ClassroomController);
//# sourceMappingURL=classroom.controller.js.map