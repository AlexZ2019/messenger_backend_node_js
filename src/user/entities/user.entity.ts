import {Column, Entity, OneToMany,} from "typeorm";
import {RefreshToken} from "@/auth/entities/refresh-token.entity";
import BaseEntity from "@/common/baseEntity";

@Entity("users")
export class User extends BaseEntity {

  @Column({ unique: true })
  email: string;

  @Column()
  firstname: string;

  @Column()
  lastname: string;

  @Column()
  passwordHash: string;

  @OneToMany(() => RefreshToken, (refreshToken) => refreshToken.user)
  refreshTokens: RefreshToken[];
}
