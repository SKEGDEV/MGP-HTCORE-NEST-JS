export type ErrorCode = 'RECORD_NOT_FOUND' | 'UNAUTHORIZED_ACCESS' | 'INVALID_OPERATION' | 'INTERNAL_SERVER_ERROR';
export interface ErrorDefinition {
    statusCode: number;
    message: string;
    clientMessage: string;
}
export declare const ErrorDictionary: Record<ErrorCode, ErrorDefinition>;
