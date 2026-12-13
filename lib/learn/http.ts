import { errorV1, handleV1Error, jsonV1 } from '../apiV1';
import { LearnError } from './sessions';

export function learnErrorResponse(error: unknown) {
  if (error instanceof LearnError) {
    return error.code === 'ENERGY_EMPTY'
      ? jsonV1({ error: error.code, message: error.message }, { status: error.status })
      : errorV1(error.code, error.status, error.message);
  }
  return handleV1Error(error);
}
