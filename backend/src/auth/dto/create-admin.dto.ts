import { IsString, IsEmail, MinLength, IsOptional } from 'class-validator';
export class CreateAdminUserDto {
@IsString() fullName: string;
@IsEmail() email: string;
@IsString() @MinLength(6) password: string;
@IsOptional() phoneNumber?: string;
}