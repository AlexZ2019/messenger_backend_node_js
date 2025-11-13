import { TokensTypes } from '@/auth/types/tokens.types';
import { ClientMeta } from '@/auth/types/meta.types';

export interface CustomRequest extends Request {
  tokens: TokensTypes;
  meta: ClientMeta;
}
