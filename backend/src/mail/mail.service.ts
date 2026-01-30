import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { mailConfig } from '../config/mail.config';

@Injectable()
export class MailService {
  private transporter;

  constructor() {
    // Validate mail configuration
    if (!mailConfig.user || !mailConfig.pass) {
      console.error('❌ MAIL_USER and MAIL_PASS environment variables are not set!');
      console.error('📧 Email sending will fail. Please configure your .env file with:');
      console.error('   MAIL_HOST=smtp.gmail.com');
      console.error('   MAIL_PORT=587');
      console.error('   MAIL_USER=ai.interviewer02@gmail.com');
      console.error('   MAIL_PASS=brvnvvttnmyldrf');
      console.error('   MAIL_FROM_EMAIL=ai.interviewer02@gmail.com');
      console.error('   MAIL_FROM_NAME=AI-Powered Interview Preparation App');
    }

    this.transporter = nodemailer.createTransport({
      host: mailConfig.host,
      port: mailConfig.port,
      secure: mailConfig.port === 465, // true for 465, false for others
      auth: {
        user: mailConfig.user,
        pass: mailConfig.pass,
      },
    });

    // Verify transporter configuration
    this.transporter.verify((error, success) => {
      if (error) {
        console.error('❌ Mail transporter verification failed:', error);
        console.error('📧 Please check your SMTP configuration in .env file');
      } else {
        console.log('✅ Mail transporter configured successfully');
      }
    });
  }

  private async sendMail(to: string, subject: string, html: string) {
    // Check if mail credentials are configured
    if (!mailConfig.user || !mailConfig.pass) {
      const errorMsg = 'Mail credentials not configured. Please set MAIL_USER and MAIL_PASS in your .env file.';
      console.error(`❌ ${errorMsg}`);
      throw new Error(errorMsg);
    }

    try {
      console.log(`📧 Attempting to send email to: ${to}`);
      console.log(`📧 Subject: ${subject}`);
      console.log(`📧 Mail config - Host: ${mailConfig.host}, Port: ${mailConfig.port}, User: ${mailConfig.user}`);
      
      const result = await this.transporter.sendMail({
        from: `"${mailConfig.fromName}" <${mailConfig.from}>`,
        to,
        subject,
        html,
      });
      console.log(`✅ Email sent successfully to ${to}`);
      console.log(`📧 Message ID: ${result.messageId}`);
      return result;
    } catch (error) {
      console.error('❌ Failed to send email:', error);
      console.error('❌ Error details:', {
        message: error.message,
        code: error.code,
        command: error.command,
        response: error.response,
      });
      throw error;
    }
  }

  async sendAccountActivation(email: string, name: string, token: string): Promise<void> {
    const activationLink = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/activate?token=${token}`;

    const html = `
      <html>
      <body>
        <h2>Welcome to AI-Powered Interview Preparation App, ${name}!</h2>
        <p>Please click below to activate your account:</p>
        <a href="${activationLink}" style="background:#007bff;color:#fff;padding:10px 20px;border-radius:5px;text-decoration:none;">Activate Account</a>
        <p>If you did not create an account, ignore this email.</p>
      </body>
      </html>
    `;

    await this.sendMail(email, 'Activate Your AI-PoweredInterview Preparation App Account', html);
  }

  async sendPasswordReset(email: string, name: string, token: string): Promise<void> {
    const resetLink = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${token}`;

    const html = `
      <html>
      <body>
        <h2>Password Reset Request</h2>
        <p>Hello ${name}, click below to reset your password:</p>
        <a href="${resetLink}" style="background:#dc3545;color:#fff;padding:10px 20px;border-radius:5px;text-decoration:none;">Reset Password</a>
        <p>This link will expire in 1 hour.</p>
      </body>
      </html>
    `;

    await this.sendMail(email, 'Reset Your AI-Powered Interview Preparation App Password', html);
  }

  async sendWelcomeEmail(email: string, name: string, role: string): Promise<void> {
    const html = `
      <html>
      <body>
        <h2>Welcome to AI-Powered Interview Preparation App, ${name}!</h2>
        <p>Your <b>${role.toLowerCase()}</b> account has been created successfully.</p>
        <p>Enjoy your journey with us!</p>
      </body>
      </html>
    `;

    await this.sendMail(email, 'Welcome to AI-Powered Interview Preparation App', html);
  }
}
