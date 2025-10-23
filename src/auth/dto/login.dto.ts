import { IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsString()
  username: string;  // ← Login con username

  @IsString()
  @MinLength(6)
  password: string;
}
