import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { AppError, FieldErrors, ServerValidationErrors } from '../models/app-error.model';

export const apiErrorInterceptor: HttpInterceptorFn = (request, next) => {
  return next(request).pipe(
    catchError((error: HttpErrorResponse) => throwError(() => toAppError(error)))
  );
};

function toAppError(error: HttpErrorResponse): AppError {
  if (error.status === 0) {
    return { message: 'Cannot reach the server. Is the API running?', fieldErrors: {} };
  }

  const validationErrors = error.error?.errors;
  if (error.status === 400 && validationErrors) {
    return { message: 'Please fix the errors below.', fieldErrors: toFieldErrors(validationErrors) };
  }

  return { message: `Something went wrong (HTTP ${error.status}).`, fieldErrors: {} };
}

function toFieldErrors(serverErrors: ServerValidationErrors): FieldErrors {
  const fieldErrors: FieldErrors = {};

  for (const fieldName of Object.keys(serverErrors)) {
    const nameInCamelCase = fieldName.charAt(0).toLowerCase() + fieldName.slice(1);
    fieldErrors[nameInCamelCase] = serverErrors[fieldName].join(' ');
  }

  return fieldErrors;
}
