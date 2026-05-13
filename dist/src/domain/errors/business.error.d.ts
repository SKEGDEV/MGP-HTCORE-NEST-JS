import { ErrorCode } from './error.dictionary';
export declare class BusinessError extends Error {
    readonly errorCode: ErrorCode;
    readonly statusCode: number;
    readonly errorClientMessage: string;
    constructor(errorCode: ErrorCode);
}
export declare class RecordNotFoundException extends BusinessError {
    constructor();
}
export declare class UnauthorizedAccessError extends BusinessError {
    constructor();
}
export declare class InvalidOperationError extends BusinessError {
    constructor();
}
