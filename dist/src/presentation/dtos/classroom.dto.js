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
exports.GetClassroomsQueryDto = exports.CreateClassroomDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const client_1 = require("@prisma/client");
class CreateClassroomDto {
    name;
    type;
}
exports.CreateClassroomDto = CreateClassroomDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nombre de la clase' }),
    __metadata("design:type", String)
], CreateClassroomDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.ClassroomType, description: 'Tipo de clase' }),
    __metadata("design:type", String)
], CreateClassroomDto.prototype, "type", void 0);
class GetClassroomsQueryDto {
    year;
}
exports.GetClassroomsQueryDto = GetClassroomsQueryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Año para filtrar', type: Number }),
    __metadata("design:type", Number)
], GetClassroomsQueryDto.prototype, "year", void 0);
//# sourceMappingURL=classroom.dto.js.map