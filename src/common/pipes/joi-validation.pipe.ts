import {
  BadRequestException,
  Injectable,
  Logger,
  PipeTransform,
} from '@nestjs/common';
import { Schema } from 'joi';

@Injectable()
export class JoiValidationPipe implements PipeTransform {
  private logger: Logger;
  constructor(private schema: Schema, private isRequired = true) {
    this.logger = new Logger('JOI_VALIDATION_PIPE');
  }

  transform(incomingValue: unknown): unknown {
    const { error, value } = this.schema.validate(incomingValue);
    if (error && this.isRequired) {
      this.logger.error(error);
      throw new BadRequestException(error.details[0].message);
    }

    return value;
  }
}
