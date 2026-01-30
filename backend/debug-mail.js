const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const nodemailer = require('nodemailer');

const user = process.env.MAIL_USER;
const pass = process.env.MAIL_PASS;

console.log('--- Debugging Mail Config ---');
console.log(`Loading .env from: ${path.resolve(__dirname, '.env')}`);
console.log(`MAIL_USER: '${user}'`);
console.log(`MAIL_PASS: '${pass}'`); 
console.log(`MAIL_PASS length: ${pass ? pass.length : 0}`);

if (!pass) {
    console.error('ERROR: MAIL_PASS is empty!');
} else if (pass.length !== 16) {
    console.warn('WARNING: Google App Passwords are typically exactly 16 characters long.');
    console.warn(`Your password is ${pass.length} characters long. Please check for missing characters.`);
} else {
    console.log('INFO: Password length (16) looks correct for an App Password.');
}

console.log('\n--- Testing SMTP Connection ---');
const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST || 'smtp.gmail.com',
  port: Number(process.env.MAIL_PORT) || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: user,
    pass: pass,
  },
});

transporter.verify(function (error, success) {
  if (error) {
    console.error('❌ Connection failed!');
    console.error('Error Code:', error.code);
    console.error('Response:', error.response);
    if (error.code === 'EAUTH') {
        console.error('\nPOSSIBLE CAUSES:');
        console.error('1. The App Password in .env is incorrect (check for typos or missing characters).');
        console.error('2. 2-Step Verification is NOT enabled on the Google Account.');
        console.error('3. You are using your Login Password instead of an App Password.');
    }
  } else {
    console.log('✅ SMTP Connection Successful! Credentials are correct.');
  }
});
