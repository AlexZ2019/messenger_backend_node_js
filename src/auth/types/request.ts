import { Tokens } from '@/auth/types/tokens';
import { ClientMeta } from '@/auth/types/meta.types';

export interface CustomRequest extends Request {
  tokens: Tokens;
  meta: ClientMeta;
}
