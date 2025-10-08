import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SigninDto, SignupDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('signup')
  signup(@Body() signupdto: SignupDto) {
    return this.authService.signup(signupdto);
  }
  @Post('signin')
  signin(@Body() dto:SigninDto){
    return this.authService.signin(dto)
  }
}
