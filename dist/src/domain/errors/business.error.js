"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidOperationError = exports.UnauthorizedAccessError = exports.RecordNotFoundException = exports.BusinessError = void 0;
const error_dictionary_1 = require("./error.dictionary");
class BusinessError extends Error {
    errorCode;
    statusCode;
    errorClientMessage;
    constructor(errorCode) {
        const errorDef = error_dictionary_1.ErrorDictionary[errorCode] || error_dictionary_1.ErrorDictionary.INTERNAL_SERVER_ERROR;
        super(errorDef.message);
        this.errorCode = errorCode;
        this.statusCode = errorDef.statusCode;
        this.errorClientMessage = errorDef.clientMessage;
        this.name = this.constructor.name;
    }
}
exports.BusinessError = BusinessError;
class RecordNotFoundException extends BusinessError {
    constructor() {
        super('RECORD_NOT_FOUND');
    }
}
exports.RecordNotFoundException = RecordNotFoundException;
class UnauthorizedAccessError extends BusinessError {
    constructor() {
        super('UNAUTHORIZED_ACCESS');
    }
}
exports.UnauthorizedAccessError = UnauthorizedAccessError;
class InvalidOperationError extends BusinessError {
    constructor() {
        super('INVALID_OPERATION');
    }
}
exports.InvalidOperationError = InvalidOperationError;
//# sourceMappingURL=business.error.js.map