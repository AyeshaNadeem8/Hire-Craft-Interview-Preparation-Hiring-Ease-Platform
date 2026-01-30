import { registerAs } from '@nestjs/config';
export default registerAs('database', () => ({
host: process.env.DB_HOST || 'localhost',
port: process.env.DB_PORT || '5432',
username: process.env.DB_USER || 'postgres',
password: process.env.DB_PASS || 'ayeshanadeem',
database: process.env.DB_NAME || 'AI-Powered Interview Preparation App',
}));
