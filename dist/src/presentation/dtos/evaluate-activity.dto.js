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
exports.EvaluateActivityDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class EvaluateActivityDto {
    classroomStudentId;
    activityClassId;
    proceduralQualification;
    declarativeQualification;
    attitudinalQualification;
}
exports.EvaluateActivityDto = EvaluateActivityDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID de la asignación del estudiante a la clase' }),
    __metadata("design:type", Number)
], EvaluateActivityDto.prototype, "classroomStudentId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID de la actividad de la clase' }),
    __metadata("design:type", Number)
], EvaluateActivityDto.prototype, "activityClassId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nota procedimental' }),
    __metadata("design:type", Number)
], EvaluateActivityDto.prototype, "proceduralQualification", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nota declarativa' }),
    __metadata("design:type", Number)
], EvaluateActivityDto.prototype, "declarativeQualification", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nota actitudinal' }),
    __metadata("design:type", Number)
], EvaluateActivityDto.prototype, "attitudinalQualification", void 0);
//# sourceMappingURL=evaluate-activity.dto.js.map