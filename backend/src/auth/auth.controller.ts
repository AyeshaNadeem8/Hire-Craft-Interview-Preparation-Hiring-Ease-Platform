import { BadRequestException, Body, Controller, Get, HttpCode, HttpStatus, Post, Query, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { JwtAuthGuard } from '../common/guards/auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
// import { RolesGuard } from '../common/guards/roles.guard';
import { CreateAdminUserDto } from './dto/create-admin.dto';
@Controller('auth') 
export class AuthController {
constructor(private readonly authService: AuthService) {}


@Post('register')
async register(@Body() dto: RegisterDto) 
{ return this.authService.register(dto); }


@HttpCode(HttpStatus.OK)
@Post('login')
async login(@Body() dto: LoginDto, @Req() req: any) {
const ua = req.headers['user-agent'];
const ip = req.ip;
return this.authService.login(dto, ua);
}


// @HttpCode(HttpStatus.OK)
// @Post('refresh')
// async refresh(@Body() dto: RefreshTokenDto) { return this.authService.refresh(dto.refreshToken); }


@UseGuards(JwtAuthGuard)
@Post('logout')
async logout(@CurrentUser() user: any) { return this.authService.logoutAll(user.id); }


// Only DOCTOR can create ADMINs
@UseGuards(JwtAuthGuard)
@Post('create-admin')
async createAdmin(@Body() dto: CreateAdminUserDto, @CurrentUser() user: any) {
return this.authService.createAdmin(dto, user.id);
}


@Post('send-activation')
async sendActivation(@Body('email') email: string)
 { return this.authService.sendActivation(email); }


@Post('activate')
async activate(@Body('token') token: string) 

{ return this.authService.activate(token); }

@Post('forgot-password')
async forgot(@Body('email') email: string) {
  return this.authService.forgotPassword(email);
}

// 
// @Post('reset-password')
// async reset(
//   @Query('token') token: string,    // 👈 only from query
//   @Body('newPassword') newPassword: string
// ) {
//   return this.authService.resetPassword(token, newPassword);
// }
// @Post('reset-password')
// async reset(
//   @Query('token') token: string,
//   @Body('newPassword') newPassword: string,
//   @Body('token') tokenFromBody?: string
// ) {
//   const finalToken = token || tokenFromBody;
//   return this.authService.resetPassword(finalToken as string, newPassword);
// }

@Post('reset-password')
async reset(@Body() body: { token: string; newPassword: string }) {
  const { token, newPassword } = body;
  if (!token || !newPassword) {
    throw new BadRequestException('Token and new password are required');
  }
  return this.authService.resetPassword(token.trim(), newPassword);
}

@UseGuards(JwtAuthGuard)
@Post('change-password')
async changePassword(@CurrentUser() user: any, @Body('currentPassword') currentPassword: string, @Body('newPassword') newPassword: string) {
return this.authService.changePassword(user.id, currentPassword, newPassword);
}

@Post('send-phone-verification')
async sendPhoneVerification(@Body('phoneNumber') phoneNumber: string) {
  return this.authService.sendPhoneVerification(phoneNumber);
}

@Post('verify-phone')
async verifyPhone(@Body() body: { phoneNumber: string; code: string }) {
  const { phoneNumber, code } = body;
  if (!phoneNumber || !code) {
    throw new BadRequestException('Phone number and code are required');
  }
  return this.authService.verifyPhone(phoneNumber, code);
}

@UseGuards(JwtAuthGuard)
@Get('me')
async me(@CurrentUser() user: any) { return { user }; }
}