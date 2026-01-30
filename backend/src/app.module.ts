// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { AuthModule } from './auth/auth.module';
import { UserModule } from './profile/profile.module';
import { QuestionModule } from './question/question.module';
import { ProgressModule } from './progress/progress.module';
import { ResumeModule } from './resume/resume.module';
import { MailModule } from './mail/mail.module';
import { PhoneModule } from './phone/phone.module';
import { InterviewModule } from './interview/interview.module';
import { AnswerModule } from './answer/answer.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    //  TypeORM main connection (works for all modules)
    TypeOrmModule.forRoot({
      type: 'postgres', // or mysql/sqlite/mariadb
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || 'ayeshanadeem',
      database: process.env.DB_NAME || 'AI-Powered Interview Preparation App',
      autoLoadEntities: true, // loads all entities automatically from every module
      synchronize: true, // ⚠ only in dev
    }),

    AuthModule,
    UserModule,
    QuestionModule,
    ProgressModule,
    ResumeModule,
    MailModule,
    PhoneModule,
    InterviewModule,
    AnswerModule,
  ],
})
export class AppModule {}
