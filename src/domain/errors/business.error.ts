import { ErrorCode, ErrorDictionary } from './error.dictionary';

export class BusinessError extends Error {
  public readonly statusCode: number;
  public readonly errorClientMessage: string;

  constructor(public readonly errorCode: ErrorCode) {
    const errorDef = ErrorDictionary[errorCode] || ErrorDictionary.INTERNAL_SERVER_ERROR;
    super(errorDef.message);
    this.statusCode = errorDef.statusCode;
    this.errorClientMessage = errorDef.clientMessage;
    this.name = this.constructor.name;
  }
}

export class RecordNotFoundException extends BusinessError {
  constructor() {
    super('RECORD_NOT_FOUND');
  }
}

export class UnauthorizedAccessError extends BusinessError {
  constructor() {
    super('UNAUTHORIZED_ACCESS');
  }
}

export class InvalidOperationError extends BusinessError {
  constructor() {
    super('INVALID_OPERATION');
  }
}
