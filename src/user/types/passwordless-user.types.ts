import {User} from "@/user/entities/user.entity";


export type PasswordlessUser = Pick<
  User,
  | 'id'
  | 'email'
  | 'firstname'
  | 'lastname'
>;
