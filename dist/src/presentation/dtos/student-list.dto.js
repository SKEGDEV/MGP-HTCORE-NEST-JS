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
exports.AssociateListToClassroomDto = exports.CreateStudentListDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const client_1 = require("@prisma/client");
class CreateStudentListDto {
    name;
    grade;
    section;
    level;
}
exports.CreateStudentListDto = CreateStudentListDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nombre personalizado de la lista' }),
    __metadata("design:type", String)
], CreateStudentListDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.Grade, description: 'Grado' }),
    __metadata("design:type", String)
], CreateStudentListDto.prototype, "grade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.Section, description: 'Sección' }),
    __metadata("design:type", String)
], CreateStudentListDto.prototype, "section", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.Level, description: 'Nivel' }),
    __metadata("design:type", String)
], CreateStudentListDto.prototype, "level", void 0);
class AssociateListToClassroomDto {
    classroomId;
}
exports.AssociateListToClassroomDto = AssociateListToClassroomDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID de la clase a la cual asociar' }),
    __metadata("design:type", Number)
], AssociateListToClassroomDto.prototype, "classroomId", void 0);
//# sourceMappingURL=student-list.dto.js.map