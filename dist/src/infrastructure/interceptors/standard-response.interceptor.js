"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StandardResponseInterceptor = void 0;
const common_1 = require("@nestjs/common");
const operators_1 = require("rxjs/operators");
const crypto_1 = require("crypto");
let StandardResponseInterceptor = class StandardResponseInterceptor {
    intercept(context, next) {
        const ctx = context.switchToHttp();
        const response = ctx.getResponse();
        return next.handle().pipe((0, operators_1.map)(data => ({
            success: true,
            userMessage: 'Operación exitosa',
            Data: data,
            error: null,
            errorClientMessage: null,
            traceId: (0, crypto_1.randomUUID)(),
            statusCode: response.statusCode,
        })));
    }
};
exports.StandardResponseInterceptor = StandardResponseInterceptor;
exports.StandardResponseInterceptor = StandardResponseInterceptor = __decorate([
    (0, common_1.Injectable)()
], StandardResponseInterceptor);
//# sourceMappingURL=standard-response.interceptor.js.map