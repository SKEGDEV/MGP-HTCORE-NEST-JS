"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorDictionary = void 0;
exports.ErrorDictionary = {
    RECORD_NOT_FOUND: {
        statusCode: 404,
        message: 'Registro no encontrado',
        clientMessage: 'No se pudo encontrar la información solicitada',
    },
    UNAUTHORIZED_ACCESS: {
        statusCode: 403,
        message: 'El usuario no tiene acceso a este recurso',
        clientMessage: 'Acceso denegado',
    },
    INVALID_OPERATION: {
        statusCode: 400,
        message: 'Operación inválida',
        clientMessage: 'La operación solicitada no es válida',
    },
    INTERNAL_SERVER_ERROR: {
        statusCode: 500,
        message: 'Error interno del servidor',
        clientMessage: 'Ocurrió un error inesperado, por favor contacte a soporte',
    }
};
//# sourceMappingURL=error.dictionary.js.map