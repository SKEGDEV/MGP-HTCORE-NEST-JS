"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const global_exception_filter_1 = require("./infrastructure/filters/global-exception.filter");
const standard_response_interceptor_1 = require("./infrastructure/interceptors/standard-response.interceptor");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalFilters(new global_exception_filter_1.GlobalExceptionFilter());
    app.useGlobalInterceptors(new standard_response_interceptor_1.StandardResponseInterceptor());
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Core Service API')
        .setDescription('Microservicio principal para el manejo de listas, estudiantes, clases y actividades.')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    const documentFactory = () => swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, documentFactory);
    app.setGlobalPrefix('api/v1');
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
//# sourceMappingURL=main.js.map