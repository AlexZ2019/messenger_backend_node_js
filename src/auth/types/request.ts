import {Tokens} from "@/auth/types/tokens";

export interface CustomRequest extends Request {
  tokens: Tokens
}