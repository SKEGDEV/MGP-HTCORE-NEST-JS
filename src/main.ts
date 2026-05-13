import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './infrastructure/filters/global-exception.filter';
import { StandardResponseInterceptor } from './infrastructure/interceptors/standard-response.interceptor';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Filtro de excepciones e Interceptor Global
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalInterceptors(new StandardResponseInterceptor());

  // Swagger Documentation
  const config = new DocumentBuilder()
    .setTitle('Core Service API')
    .setDescription('Microservicio principal para el manejo de listas, estudiantes, clases y actividades.')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
    
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, documentFactory);

  // Set Global Prefix
  app.setGlobalPrefix('api/v1');

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
