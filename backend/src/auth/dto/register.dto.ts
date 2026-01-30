import { IsEmail, IsOptional, IsString, MinLength, IsIn } from 'class-validator';
export class RegisterDto {
@IsString() fullName: string;
@IsEmail() email: string;
@IsString() @MinLength(6) password: string;
@IsString() phoneNumber: string;
@IsString() gender: string;
@IsOptional() @IsIn(['CyberSecurity', 'MachineLearning', 'ComputerEngineer', 'SoftwareEngineer']) role?: 'CyberSecurity' | 'MachineLearning'| 'ComputerEngineer' | 'SoftwareEngineer';
@IsOptional() @IsIn(['email', 'phone']) verificationMethod?: 'email' | 'phone';
@IsOptional() @IsIn(['sms', 'whatsapp']) phoneChannel?: 'sms' | 'whatsapp';
}