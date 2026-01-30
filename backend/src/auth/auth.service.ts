import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { Session } from './entity/session.entity';
import { Profile } from '../profile/entity/profile.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { CreateAdminUserDto } from './dto/create-admin.dto';
import { MailService } from '../mail/mail.service';
import { PhoneService } from '../phone/phone.service';
import { randomBytes } from 'crypto';
import { JwtPayload } from './interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Session)
    private readonly sessionRepo: Repository<Session>,
    @InjectRepository(Profile)
    private readonly profileRepo: Repository<Profile>,
    private readonly jwtService: JwtService,
    private readonly mail: MailService,
    private readonly phone: PhoneService,
  ) {}

  // ✅ fixed version
  private signTokens(user: Profile) {
  const payload: JwtPayload = {
    sub: Number(user.id),
    role: user.role,
  };

  const accessToken = this.jwtService.sign(payload, {
    secret: process.env.JWT_SECRET || 'defaultSecret',
    expiresIn: (process.env.JWT_EXPIRES || '1h') as any, // <-- type cast fix
  });

  const refreshToken = this.jwtService.sign(payload, {
    secret: process.env.JWT_REFRESH_SECRET || 'defaultRefreshSecret',
    expiresIn: (process.env.JWT_REFRESH_EXPIRES || '7d') as any, // <-- type cast fix
  });

  return { accessToken, refreshToken };
}


  async register(dto: RegisterDto) {
    const exists = await this.profileRepo.findOne({
      where: { email: dto.email },
    });
    if (exists) throw new BadRequestException('Email already in use');

    const verificationMethod = dto.verificationMethod || 'email'; // Default to email
    const phoneChannel = dto.phoneChannel || 'sms'; // Default to SMS

    let activationToken: string | null = null;
    let phoneVerificationCode: string | null = null;

    // Generate appropriate verification method
    if (verificationMethod === 'email') {
      activationToken = randomBytes(32).toString('hex');
      console.log(`📧 Generating email activation token: ${activationToken}`);
    } else if (verificationMethod === 'phone') {
      phoneVerificationCode = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit code
      console.log(`📱 Generating phone verification code: ${phoneVerificationCode} (${phoneChannel})`);
    }

    const user = this.profileRepo.create({
      fullName: dto.fullName,
      email: dto.email,
      phoneNumber: dto.phoneNumber,
      gender: dto.gender,
      role: dto.role || 'DOCTOR',
      passwordHash: await bcrypt.hash(dto.password, 10),
      isActive: false, // Set to false until verified
      verificationMethod,
      phoneChannel: verificationMethod === 'phone' ? phoneChannel : null,
      activationToken: activationToken,
      phoneVerificationCode: phoneVerificationCode,
      phoneVerificationCodeExpiry: verificationMethod === 'phone' ? new Date(Date.now() + 10 * 60 * 1000) : null,
    });

    const savedUser = await this.profileRepo.save(user);
    console.log(`✅ User saved with verification method: ${verificationMethod} ${phoneChannel ? `(${phoneChannel})` : ''}`);

    // Send verification based on method
    try {
      if (verificationMethod === 'email') {
        if (!activationToken) {
          console.error('❌ Activation token is missing!');
          throw new Error('Activation token not generated');
        }
        console.log(`📤 Sending activation email to ${user.email}`);
        console.log(`🔑 Activation token: ${activationToken.substring(0, 10)}...`);
        await this.mail.sendAccountActivation(
          user.email,
          user.fullName || user.email,
          activationToken,
        );
        console.log(`✅ Activation email sent successfully to ${user.email}`);
      } else if (verificationMethod === 'phone') {
        console.log(`📤 Sending verification code to ${user.phoneNumber} via ${phoneChannel}`);
        await this.phone.sendVerificationCode(user.phoneNumber, phoneVerificationCode || '', phoneChannel as 'sms' | 'whatsapp');
        console.log(`✅ Verification code sent successfully via ${phoneChannel.toUpperCase()}`);
      }
    } catch (error) {
      console.error('❌ Failed to send verification:', error);
      console.error('❌ Error details:', {
        message: error.message,
        code: error.code,
        response: error.response,
      });
      console.error('❌ Error stack:', error.stack);
      
      // Registration succeeded, but email sending failed
      // User can still use the "send activation" endpoint
      const errorMessage = verificationMethod === 'email'
        ? `Registration successful, but failed to send activation email. Error: ${error.message}. Please use the 'send activation' endpoint or contact support.`
        : `Registration successful, but failed to send verification code. Error: ${error.message}. Please try again or contact support.`;
      
      return { 
        message: errorMessage,
        warning: true,
        userId: savedUser.id,
      };
    }

    const message = verificationMethod === 'email' 
      ? 'Registered successfully. Check your email to activate your account.'
      : 'Registered successfully. Check your phone for the verification code.';

    return { message };
  }

  async login(dto: LoginDto, userAgent?: string) {
    const user = await this.profileRepo.findOne({
      where: { email: dto.email },
    });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const ok = await bcrypt.compare(dto.password, user.passwordHash || '');
    if (!ok)
      throw new UnauthorizedException(
        'Invalid credentials. Try forgot password if needed.',
      );

    if (!user.isActive)
      throw new UnauthorizedException('Account not activated yet');

    const { accessToken, refreshToken } = this.signTokens(user);
    const hashedAccessToken = await bcrypt.hash(accessToken, 10);

    const session = this.sessionRepo.create({
      user,
      isActive: true,
      userAgent,
      refreshToken: await bcrypt.hash(refreshToken, 10),
      accessToken: hashedAccessToken,
    });

    await this.sessionRepo.save(session);

    return { accessToken, refreshToken };
  }

  async logout(userId: number, sessionId?: string) {
    if (sessionId) {
      await this.sessionRepo.delete({ id: sessionId });
    } else {
      await this.sessionRepo.delete({ user: { id: userId } as any });
    }
    return { message: 'Logout successful' };
  }

  async logoutAll(userId: number) {
    await this.sessionRepo.delete({ user: { id: userId } as any });
    return { message: 'Logged out from all sessions' };
  }

  async createAdmin(dto: CreateAdminUserDto, _creatorId: string) {
    const exists = await this.profileRepo.findOne({
      where: { email: dto.email },
    });
    if (exists) throw new BadRequestException('Email already in use');

    const admin = this.profileRepo.create({
      fullName: dto.fullName,
      email: dto.email,
      phoneNumber: dto.phoneNumber,
      role: 'ADMIN',
      passwordHash: await bcrypt.hash(dto.password, 10),
      isActive: true,
    });

    await this.profileRepo.save(admin);
    return {
      message: 'Admin created',
      admin: { id: admin.id, email: admin.email },
    };
  }

  async sendActivation(email: string) {
    const user = await this.profileRepo.findOne({ where: { email } });
    if (!user) throw new NotFoundException('Email not registered');

    user.activationToken = randomBytes(32).toString('hex');
    await this.profileRepo.save(user);

    console.log(`📤 Sending activation email to ${user.email}`);
    console.log(`🔑 Activation token: ${user.activationToken.substring(0, 10)}...`);
    
    await this.mail.sendAccountActivation(
      user.email,
      user.fullName || user.email,
      user.activationToken, // Pass just the token, not the full URL
    );

    console.log(`✅ Activation email sent successfully to ${user.email}`);
    return { message: 'Activation link sent' };
  }

  async activate(token: string) {
    console.log(`🔍 Attempting to activate with token: ${token}`);
    
    const user = await this.profileRepo.findOne({
      where: { activationToken: token },
    });
    
    if (!user) {
      console.log(`❌ No user found with activation token: ${token}`);
      throw new BadRequestException('Invalid activation token');
    }

    if (user.verificationMethod !== 'email') {
      throw new BadRequestException('This account uses phone verification');
    }

    console.log(`✅ Found user: ${user.email}, setting isActive to true`);
    user.isActive = true;
    user.activationToken = null;
    await this.profileRepo.save(user);

    return { message: 'Account activated. You can now log in.' };
  }

  async forgotPassword(email: string) {
    const user = await this.profileRepo.findOne({ where: { email } });
    if (!user) throw new NotFoundException('Email not registered');

    user.resetToken = randomBytes(32).toString('hex').trim();
    user.resetTokenExpiry = new Date(Date.now() + 1000 * 60 * 60);
    await this.profileRepo.save(user);

    console.log(`📤 Sending password reset email to ${user.email}`);
    console.log(`🔑 Reset token: ${user.resetToken.substring(0, 10)}...`);

    await this.mail.sendPasswordReset(
      user.email,
      user.fullName || user.email,
      user.resetToken, // Pass just the token, not the full URL
    );

    console.log(`✅ Password reset email sent successfully to ${user.email}`);
    return { message: 'Password reset email sent' };
  }

  // async resetPassword(token: string, newPassword: string) {
  //   const user = await this.profileRepo.findOne({
  //     where: { resetToken: token.trim() },
  //   });
  //   if (!user) throw new BadRequestException('Invalid reset token');

  //   if (!user.resetTokenExpiry)
  //     throw new BadRequestException('Reset token expiry missing');
  //   if (user.resetTokenExpiry.getTime() < Date.now())
  //     throw new BadRequestException('Reset link is expired');

  //   user.passwordHash = await bcrypt.hash(newPassword, 10);
  //   user.resetToken = null;
  //   user.resetTokenExpiry = null;
  //   await this.profileRepo.save(user);

  //   return { message: 'Password updated successfully' };
  // }
  
  async resetPassword(token: string, newPassword: string) {
  const user = await this.profileRepo.findOne({ where: { resetToken: token.trim() } });
  if (!user) throw new BadRequestException('Invalid reset token');

  if (!user.resetTokenExpiry) throw new BadRequestException('Reset token expiry missing');
  if (user.resetTokenExpiry.getTime() < Date.now())
    throw new BadRequestException('Reset link is expired');

  user.passwordHash = await bcrypt.hash(newPassword, 10);
  user.resetToken = null;
  user.resetTokenExpiry = null;
  await this.profileRepo.save(user);

  return { message: 'Password updated successfully' };
}


  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ) {
    const user = await this.profileRepo.findOne({
      where: { id: Number(userId) },
    });
    if (!user) throw new NotFoundException('User not found');

    const ok = await bcrypt.compare(currentPassword, user.passwordHash || '');
    if (!ok)
      throw new BadRequestException('Current password is incorrect');

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    await this.profileRepo.save(user);

    return { message: 'Password changed successfully!' };
  }

  async sendPhoneVerification(phoneNumber: string) {
    console.log(`📱 Sending phone verification to: ${phoneNumber}`);
    
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit code
    
    try {
      await this.phone.sendVerificationCode(phoneNumber, verificationCode);
      
      // Store code temporarily in database (will be deleted after verification)
      const user = await this.profileRepo.findOne({
        where: { phoneNumber },
      });
      
      if (user) {
        user.phoneVerificationCode = verificationCode;
        user.phoneVerificationCodeExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
        await this.profileRepo.save(user);
      }
      
      return { message: 'Verification code sent to your phone' };
    } catch (error) {
      console.error('Failed to send phone verification:', error);
      throw new BadRequestException('Failed to send verification code');
    }
  }

  async verifyPhone(phoneNumber: string, code: string) {
    console.log(`🔍 Verifying phone code for: ${phoneNumber}`);
    
    const user = await this.profileRepo.findOne({
      where: { phoneNumber },
    });
    
    if (!user) throw new NotFoundException('User not found');
    if (user.verificationMethod !== 'phone') {
      throw new BadRequestException('This account uses email verification');
    }
    if (user.isActive) throw new BadRequestException('Account already verified');
    
    if (!user.phoneVerificationCode || user.phoneVerificationCode !== code.trim()) {
      throw new BadRequestException('Invalid verification code');
    }
    
    if (!user.phoneVerificationCodeExpiry || user.phoneVerificationCodeExpiry < new Date()) {
      throw new BadRequestException('Verification code expired');
    }
    
    user.isActive = true;
    user.isPhoneVerified = true;
    user.phoneVerificationCode = null;
    user.phoneVerificationCodeExpiry = null;
    await this.profileRepo.save(user);
    
    console.log(`✅ Phone verified for: ${phoneNumber}`);
    return { message: 'Phone number verified successfully! You can now log in.' };
  }
}
