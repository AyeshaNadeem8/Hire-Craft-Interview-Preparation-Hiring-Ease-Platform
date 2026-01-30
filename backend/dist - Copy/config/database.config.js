"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('database', () => ({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || '5432',
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'ayeshanadeem',
    database: process.env.DB_NAME || 'AI-Powered Interview Preparation App',
}));
//# sourceMappingURL=database.config.js.map