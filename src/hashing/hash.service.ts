import { Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';
import * as crypto from 'crypto';
import { AppConfigService } from '@/config/application/service/config.service';

@Injectable()
export class HashService {
  private phonePepper: string;

  constructor(private configService: AppConfigService) {
    this.phonePepper = this.configService.getPhoneHashSecret();
  }

  async hash(string: string): Promise<string> {
    return argon2.hash(string);
  }
  async verify(string: string, hash: string): Promise<boolean> {
    return argon2.verify(hash, string);
  }

  addPaperForHash(clientHash: string): string {
    return crypto
      .createHmac('sha256', this.phonePepper)
      .update(clientHash)
      .digest('hex');
  }
}
