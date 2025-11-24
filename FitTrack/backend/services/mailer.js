// Mailer service - handles transactional emails such as password resets
const nodemailer = require('nodemailer');

const requiredEnv = ['EMAIL_USER', 'EMAIL_PASS', 'FRONTEND_URL'];
requiredEnv.forEach((key) => {
  if (!process.env[key]) {
    console.warn(`[mailer] Missing environment variable: ${key}`);
  }
});

const transporter = nodemailer.createTransport({
  host: 'smtp.office365.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Send a password reset email via Outlook SMTP.
 * @param {Object} options
 * @param {string} options.to - Recipient email.
 * @param {string} options.name - Recipient name.
 * @param {string} options.resetUrl - URL with the reset token.
 */
const sendPasswordResetEmail = async ({ to, name, resetUrl }) => {
  if (!to || !resetUrl) {
    throw new Error('Missing email parameters');
  }

  const mailOptions = {
    from: `"FitTrack Support" <${process.env.EMAIL_USER}>`,
    to,
    subject: 'Reset your FitTrack password',
    text: `Hi ${name || 'there'},

We received a request to reset your FitTrack password.
Click the link below to choose a new password:
${resetUrl}

If you did not request this change, you can safely ignore this email.

This link will expire in 1 hour for your security.`,
    html: `
      <p>Hi ${name || 'there'},</p>
      <p>We received a request to reset your FitTrack password.</p>
      <p><a href="${resetUrl}" target="_blank" rel="noopener">Click here to reset your password</a></p>
      <p>This link will expire in 1 hour. If you did not request this change you can safely ignore this email.</p>
      <p>— The FitTrack Team</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = {
  sendPasswordResetEmail,
};


