import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { AppError } from '../models/app-error.model';

export const apiErrorInterceptor: HttpInterceptorFn = (request, next) => {
  return next(request).pipe(
    catchError((error: HttpErrorResponse) => throwError(() => toAppError(error)))
  );
};

function toAppError(error: HttpErrorResponse): AppError {
  if (error.status === 0) {
    return { message: 'Cannot reach the server. Is the API running?', fieldErrors: {} };
  }

  const responseBody = error.error;
  const validationErrors = responseBody?.errors;
  if (error.status === 400 && validationErrors) {
    return { message: 'Please fix the errors below.', fieldErrors: toFieldErrors(validationErrors) };
  }

  return { message: `Something went wrong (HTTP ${error.status}).`, fieldErrors: {} };
}

function toFieldErrors(validationErrors: Record<string, string[]>): Record<string, string> {
  const fieldErrors: Record<string, string> = {};

  for (const field of Object.keys(validationErrors)) {
    const camelCaseField = field.charAt(0).toLowerCase() + field.slice(1);
    fieldErrors[camelCaseField] = validationErrors[field].join(' ');
  }

  return fieldErrors;
}
