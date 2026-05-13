import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';
import { randomUUID } from 'crypto';
import { BusinessError } from '../../domain/errors/business.error';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    
    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let errorMessage = 'Ocurrió un error inesperado';
    let errorClientMessage = 'Ocurrió un error en la operación';

    if (exception instanceof BusinessError) {
      statusCode = exception.statusCode;
      errorMessage = exception.message;
      errorClientMessage = exception.errorClientMessage;
    } else if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const res = exception.getResponse() as any;
      errorMessage = res.message || exception.message;
      errorClientMessage = 'Error en la petición';
    } else if (exception instanceof Error) {
      errorMessage = exception.message;
    }

    // Asegurar estructura estándar de error
    response.status(statusCode).json({
      success: false,
      userMessage: 'Ocurrió un error',
      Data: null,
      error: errorMessage,
      errorClientMessage: errorClientMessage,
      traceId: randomUUID(),
      statusCode: statusCode,
    });
  }
}
