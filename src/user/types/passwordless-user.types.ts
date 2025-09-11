import {User} from "@/user/entities/user.entity";


export type PasswordlessUser = Pick<
  User,
  | 'id'
  | 'email'
  | 'firstname'
  | 'lastname'
>;

export type PasswordlessUserWithDevice = PasswordlessUser & {
  deviceId?: string;
  userAgent?: string;
  ip?: string | string[];
};