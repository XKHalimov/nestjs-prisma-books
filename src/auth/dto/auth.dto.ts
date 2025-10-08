import { IsEmail, IsNotEmpty, IsOptional, MinLength } from 'class-validator';

export class SignupDto {
    @IsEmail()
    email: string;
  
    @MinLength(6)
    password: string;
  
    @IsOptional()
    @IsNotEmpty()
    name?: string;  
  }

export class SigninDto {
  @IsEmail()
  email: string;

  @MinLength(6)
  password: string;
}
