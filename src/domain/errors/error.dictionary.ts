export type ErrorCode = 
  | 'RECORD_NOT_FOUND'
  | 'UNAUTHORIZED_ACCESS'
  | 'INVALID_OPERATION'
  | 'INTERNAL_SERVER_ERROR';

export interface ErrorDefinition {
  statusCode: number;
  message: string;
  clientMessage: string;
}

export const ErrorDictionary: Record<ErrorCode, ErrorDefinition> = {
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
