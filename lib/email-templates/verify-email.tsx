import React from 'react';

interface EmailTemplateProps {
  firstName: string;
  otp?: string;
  resetLink?: string;
}

// Verify OTP Email Template
export const VerifyOTPEmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({
  firstName,
  otp,
}) => (
  <div
    style={{
      fontFamily: 'Arial, sans-serif',
      maxWidth: '600px',
      margin: '0 auto',
      padding: '20px',
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      backgroundColor: '#f9f9f9',
    }}
  >
    <h1 style={{ color: '#4a90e2' }}>Hello, {firstName}! 👋</h1>
    <p style={{ fontSize: '16px', color: '#333' }}>
      Your One-Time Password (OTP) is:
    </p>
    <div
      style={{
        backgroundColor: '#f1f1f1',
        padding: '10px 15px',
        borderRadius: '5px',
        textAlign: 'center',
        fontSize: '18px',
        fontWeight: 'bold',
        margin: '20px 0',
      }}
    >
      {otp}
    </div>
    <p style={{ fontSize: '14px', color: '#666' }}>
      This OTP is valid for the next 10 minutes. Please do not share it with
      anyone.
    </p>
    <hr style={{ border: 'none', borderTop: '1px solid #e0e0e0' }} />
    <p style={{ fontSize: '12px', color: '#999', textAlign: 'center' }}>
      If you didn’t request this, please ignore this email.
    </p>
  </div>
);

// Forgot Password Email Template
export const ForgotPasswordTemplate: React.FC<Readonly<EmailTemplateProps>> = ({
  firstName,
  resetLink,
}) => (
  <div
    style={{
      fontFamily: 'Arial, sans-serif',
      maxWidth: '600px',
      margin: '0 auto',
      padding: '20px',
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      backgroundColor: '#f9f9f9',
    }}
  >
    <h1 style={{ color: '#4a90e2' }}>Hi, {firstName}! 💡</h1>
    <p style={{ fontSize: '16px', color: '#333' }}>
      We received a request to reset your password. Click the button below to
      proceed:
    </p>
    <div style={{ textAlign: 'center', margin: '20px 0' }}>
      <a
        href={resetLink}
        style={{
          backgroundColor: '#4a90e2',
          color: '#fff',
          padding: '12px 24px',
          borderRadius: '5px',
          textDecoration: 'none',
          fontSize: '16px',
        }}
      >
        Reset Password
      </a>
    </div>
    <p style={{ fontSize: '14px', color: '#666' }}>
      If you didn’t request a password reset, please ignore this email or
      contact support if you have any concerns.
    </p>
    <hr style={{ border: 'none', borderTop: '1px solid #e0e0e0' }} />
    <p style={{ fontSize: '12px', color: '#999', textAlign: 'center' }}>
      This link will expire in 24 hours.
    </p>
  </div>
);
