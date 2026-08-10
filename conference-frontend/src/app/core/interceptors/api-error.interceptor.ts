import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { AppError, FieldErrors, ServerValidationErrors } from '../models/app-error.model';

export const apiErrorInterceptor: HttpInterceptorFn = (request, next) => {
  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      const appError = toAppError(error);
      return throwError(() => appError);
    }),
  );
};

function toAppError(error: HttpErrorResponse): AppError {
  if (error.status === 0) {
    return { message: 'Cannot reach the server. Is the API running?', fieldErrors: {} };
  }

  const validationErrors = error.error?.errors;
  if (error.status === 400 && validationErrors) {
    return {
      message: 'Please fix the errors below.',
      fieldErrors: toFieldErrors(validationErrors),
    };
  }

  return { message: `Something went wrong (HTTP ${error.status}).`, fieldErrors: {} };
}

function toFieldErrors(serverErrors: ServerValidationErrors): FieldErrors {
  const fieldErrors: FieldErrors = {};
  const fieldNames = Object.keys(serverErrors);

  for (const fieldName of fieldNames) {
    const firstLetter = fieldName.charAt(0);
    const restOfName = fieldName.slice(1);
    const nameInCamelCase = firstLetter.toLowerCase() + restOfName;

    const messagesForField = serverErrors[fieldName];
    const combinedMessage = messagesForField.join(' ');

    fieldErrors[nameInCamelCase] = combinedMessage;
  }

  return fieldErrors;
}
