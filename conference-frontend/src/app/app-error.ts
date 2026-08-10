export type ServerValidationErrors = { [fieldName: string]: string[] };

export type FieldErrors = { [fieldName: string]: string };

export interface AppError {
  message: string;
  fieldErrors: FieldErrors;
}
