import {TokensTypes} from "@/auth/types/tokens.types";

export interface CustomRequest extends Request {
  tokens: TokensTypes
}