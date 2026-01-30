import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Profile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  fullName: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  phoneNumber: string;

  @Column()
  role: string;

  @Column()
  passwordHash: string;

  @Column({ nullable: true })
  gender: string;

  @Column({ default: false })
  isActive: boolean;

  // Verification Type: 'email' or 'phone'
  @Column({ type: 'varchar', default: 'email' })
  verificationMethod: 'email' | 'phone';

  // Phone Verification Channel: 'sms' or 'whatsapp'
  @Column({ type: 'varchar', default: 'sms', nullable: true })
  phoneChannel: 'sms' | 'whatsapp' | null;

  // ✅ Explicitly define string column type for PostgreSQL
  @Column({ type: 'varchar', nullable: true })
  activationToken: string | null;

  @Column({ type: 'varchar', nullable: true })
  resetToken: string | null;

  // ✅ PostgreSQL uses "timestamp" instead of "datetime"
  @Column({ type: 'timestamp', nullable: true })
  resetTokenExpiry: Date | null;

  // Phone Verification
  @Column({ default: false })
  isPhoneVerified: boolean;

  @Column({ type: 'varchar', nullable: true })
  phoneVerificationCode: string | null;

  @Column({ type: 'timestamp', nullable: true })
  phoneVerificationCodeExpiry: Date | null;
}
