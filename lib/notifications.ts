import nodemailer from 'nodemailer';

// Email configuration
const emailConfig = {
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
};

const transporter = nodemailer.createTransport(emailConfig);

export const emailService = {
  // Send OTP email
  sendOTP: async (email: string, otp: string, type: 'registration' | 'login' | 'password_reset') => {
    const subjects = {
      registration: 'ยืนยันการสมัครสมาชิก - Auction Platform',
      login: 'รหัส OTP สำหรับเข้าสู่ระบบ - Auction Platform',
      password_reset: 'รีเซ็ตรหัสผ่าน - Auction Platform',
    };

    const messages = {
      registration: `รหัส OTP สำหรับยืนยันการสมัครสมาชิกของคุณคือ: ${otp}\n\nรหัสนี้จะหมดอายุใน 10 นาที`,
      login: `รหัส OTP สำหรับเข้าสู่ระบบของคุณคือ: ${otp}\n\nรหัสนี้จะหมดอายุใน 10 นาที`,
      password_reset: `รหัส OTP สำหรับรีเซ็ตรหัสผ่านของคุณคือ: ${otp}\n\nรหัสนี้จะหมดอายุใน 10 นาที`,
    };

    try {
      await transporter.sendMail({
        from: `\"${process.env.APP_NAME || 'Auction Platform'}\" <${process.env.SMTP_USER}>`,
        to: email,
        subject: subjects[type],
        text: messages[type],
        html: `
          <div style=\"font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;\">
            <h2 style=\"color: #333;\">${subjects[type]}</h2>
            <div style=\"background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;\">
              <h3 style=\"color: #007bff; margin: 0 0 10px 0;\">รหัส OTP ของคุณ:</h3>
              <p style=\"font-size: 24px; font-weight: bold; color: #007bff; margin: 0; letter-spacing: 2px;\">${otp}</p>
            </div>
            <p style=\"color: #666;\">รหัสนี้จะหมดอายุใน 10 นาที</p>
            <p style=\"color: #666; font-size: 12px;\">หากคุณไม่ได้ทำการร้องขอนี้ กรุณาเพิกเฉยต่ออีเมลนี้</p>
          </div>
        `,
      });
      return true;
    } catch (error) {
      console.error('Email send error:', error);
      return false;
    }
  },

  // Send welcome email
  sendWelcome: async (email: string, name: string) => {
    try {
      await transporter.sendMail({
        from: `\"${process.env.APP_NAME || 'Auction Platform'}\" <${process.env.SMTP_USER}>`,
        to: email,
        subject: 'ยินดีต้อนรับสู่ Auction Platform!',
        html: `
          <div style=\"font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;\">
            <h2 style=\"color: #333;\">ยินดีต้อนรับ ${name}!</h2>
            <p>ขอบคุณที่สมัครสมาชิกกับ Auction Platform</p>
            <p>คุณสามารถเริ่มประมูลสินค้าได้ทันที</p>
            <a href=\"${process.env.APP_URL}\" style=\"background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block; margin-top: 20px;\">เริ่มประมูล</a>
          </div>
        `,
      });
      return true;
    } catch (error) {
      console.error('Welcome email error:', error);
      return false;
    }
  },
};

// SMS service (placeholder - you can integrate with actual SMS provider)
export const smsService = {
  sendOTP: async (phone: string, otp: string, type: 'registration' | 'login' | 'password_reset') => {
    // This is a placeholder. In production, integrate with SMS provider like Twilio, AWS SNS, etc.
    console.log(`SMS OTP to ${phone}: ${otp} (${type})`);
    
    // Example integration with a generic SMS API:
    try {
      const response = await fetch(process.env.SMS_API_URL || '', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.SMS_API_KEY}`,
        },
        body: JSON.stringify({
          to: phone,
          message: `รหัส OTP ของคุณคือ: ${otp} (${type}) - จาก Auction Platform`,
        }),
      });
      
      return response.ok;
    } catch (error) {
      console.error('SMS send error:', error);
      return false;
    }
  },
};