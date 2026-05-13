"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GlobalExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const business_error_1 = require("../../domain/errors/business.error");
let GlobalExceptionFilter = class GlobalExceptionFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        let statusCode = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        let errorMessage = 'Ocurrió un error inesperado';
        let errorClientMessage = 'Ocurrió un error en la operación';
        if (exception instanceof business_error_1.BusinessError) {
            statusCode = exception.statusCode;
            errorMessage = exception.message;
            errorClientMessage = exception.errorClientMessage;
        }
        else if (exception instanceof common_1.HttpException) {
            statusCode = exception.getStatus();
            const res = exception.getResponse();
            errorMessage = res.message || exception.message;
            errorClientMessage = 'Error en la petición';
        }
        else if (exception instanceof Error) {
            errorMessage = exception.message;
        }
        response.status(statusCode).json({
            success: false,
            userMessage: 'Ocurrió un error',
            Data: null,
            error: errorMessage,
            errorClientMessage: errorClientMessage,
            traceId: (0, crypto_1.randomUUID)(),
            statusCode: statusCode,
        });
    }
};
exports.GlobalExceptionFilter = GlobalExceptionFilter;
exports.GlobalExceptionFilter = GlobalExceptionFilter = __decorate([
    (0, common_1.Catch)()
], GlobalExceptionFilter);
//# sourceMappingURL=global-exception.filter.js.map