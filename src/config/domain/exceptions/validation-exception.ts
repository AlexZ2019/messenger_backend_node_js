export class ValidationException extends Error {
  constructor(message = 'VALIDATION EXCEPTION') {
    super(message);
  }
}
