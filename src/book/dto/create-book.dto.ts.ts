import { IsString, IsNotEmpty, IsOptional, IsInt } from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsOptional()
  author: string;
  
  @IsString()
  @IsOptional()
  description?: string;

  @IsInt()
  @IsOptional()
  published?: number;
}
