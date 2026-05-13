import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { randomUUID } from 'crypto';

export interface StandardResponse<T> {
  success: boolean;
  userMessage: string;
  Data: T | null;
  error: string | null;
  errorClientMessage: string | null;
  traceId: string;
  statusCode: number;
}

@Injectable()
export class StandardResponseInterceptor<T> implements NestInterceptor<T, StandardResponse<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<StandardResponse<T>> {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse();

    return next.handle().pipe(
      map(data => ({
        success: true,
        userMessage: 'Operación exitosa',
        Data: data,
        error: null,
        errorClientMessage: null,
        traceId: randomUUID(),
        statusCode: response.statusCode,
      })),
    );
  }
}
