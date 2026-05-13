import { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
export interface StandardResponse<T> {
    success: boolean;
    userMessage: string;
    Data: T | null;
    error: string | null;
    errorClientMessage: string | null;
    traceId: string;
    statusCode: number;
}
export declare class StandardResponseInterceptor<T> implements NestInterceptor<T, StandardResponse<T>> {
    intercept(context: ExecutionContext, next: CallHandler): Observable<StandardResponse<T>>;
}
