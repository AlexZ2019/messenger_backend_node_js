import {Injectable} from "@nestjs/common";
import {ConfigService} from "@nestjs/config";
import * as argon2 from 'argon2';
import * as crypto from 'crypto';
import {AppConfigService} from "@/config/application/service/config.service";

@Injectable()
export class HashService {
  private phonePepper: string;

  constructor(private configService: AppConfigService) {
    this.phonePepper = this.configService.getPhoneHashSecret()
  }

  async hash(password: string): Promise<string> {
    return argon2.hash(password);
  }
  async verify(password: string, hash: string): Promise<boolean> {
    return argon2.verify(hash, password);
  }

  hashPhone(phone: string): string {
    const normalized = phone.replace(/\D/g, '');
    return crypto
      .createHmac('sha256', this.phonePepper)
      .update(normalized)
      .digest('hex');
  }
}
