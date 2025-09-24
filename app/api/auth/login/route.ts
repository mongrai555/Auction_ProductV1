import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { auth } from '../../../../lib/auth';
import { emailService, smsService } from '../../../../lib/notifications';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, phone, password, step, otp } = body;

    // Step 1: Password login
    if (step === 'password') {
      if (!email && !phone) {
        return NextResponse.json(
          { error: 'Email or phone number is required' },
          { status: 400 }
        );
      }

      if (!password) {
        return NextResponse.json(
          { error: 'Password is required' },
          { status: 400 }
        );
      }

      // Find user
      const user = await prisma.user.findFirst({
        where: {
          OR: [
            email ? { email } : {},
            phone ? { phone } : {},
          ].filter(condition => Object.keys(condition).length > 0),
        },
      });

      if (!user || !user.password) {
        return NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 }
        );
      }

      // Verify password
      const isValidPassword = await auth.verifyPassword(password, user.password);
      if (!isValidPassword) {
        return NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 }
        );
      }

      // Generate token
      const token = auth.generateToken(user.id);

      return NextResponse.json(
        {
          message: 'Login successful',
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            username: user.username,
            phone: user.phone,
            profileImage: user.profileImage,
            emailVerified: user.emailVerified,
            phoneVerified: user.phoneVerified,
          },
          token,
        },
        { status: 200 }
      );
    }

    // Step 2: Send OTP for passwordless login
    if (step === 'send_otp') {
      if (!email && !phone) {
        return NextResponse.json(
          { error: 'Email or phone number is required' },
          { status: 400 }
        );
      }

      // Find user
      const user = await prisma.user.findFirst({
        where: {
          OR: [
            email ? { email } : {},
            phone ? { phone } : {},
          ].filter(condition => Object.keys(condition).length > 0),
        },
      });

      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      // Generate OTP
      const otpCode = auth.generateOTP();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

      // Store OTP in database
      await prisma.oTPVerification.create({
        data: {
          email: user.email,
          phone: user.phone,
          code: otpCode,
          type: 'login',
          expiresAt,
        },
      });

      // Send OTP
      let sent = false;
      if (user.email && email) {
        sent = await emailService.sendOTP(user.email, otpCode, 'login');
      } else if (user.phone && phone) {
        sent = await smsService.sendOTP(user.phone, otpCode, 'login');
      }

      if (!sent) {
        return NextResponse.json(
          { error: 'Failed to send OTP' },
          { status: 500 }
        );
      }

      return NextResponse.json(
        { message: 'OTP sent successfully' },
        { status: 200 }
      );
    }

    // Step 3: Verify OTP and login
    if (step === 'verify_otp') {
      if (!otp) {
        return NextResponse.json(
          { error: 'OTP is required' },
          { status: 400 }
        );
      }

      // Find and verify OTP
      const otpRecord = await prisma.oTPVerification.findFirst({
        where: {
          code: otp,
          type: 'login',
          verified: false,
          expiresAt: {
            gt: new Date(),
          },
          OR: [
            email ? { email } : {},
            phone ? { phone } : {},
          ].filter(condition => Object.keys(condition).length > 0),
        },
      });

      if (!otpRecord) {
        return NextResponse.json(
          { error: 'Invalid or expired OTP' },
          { status: 400 }
        );
      }

      // Find user
      const user = await prisma.user.findFirst({
        where: {
          OR: [
            otpRecord.email ? { email: otpRecord.email } : {},
            otpRecord.phone ? { phone: otpRecord.phone } : {},
          ].filter(condition => Object.keys(condition).length > 0),
        },
      });

      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      // Mark OTP as verified
      await prisma.oTPVerification.update({
        where: { id: otpRecord.id },
        data: { verified: true },
      });

      // Generate token
      const token = auth.generateToken(user.id);

      // Clean up OTP records
      await prisma.oTPVerification.deleteMany({
        where: {
          OR: [
            otpRecord.email ? { email: otpRecord.email } : {},
            otpRecord.phone ? { phone: otpRecord.phone } : {},
          ].filter(condition => Object.keys(condition).length > 0),
        },
      });

      return NextResponse.json(
        {
          message: 'Login successful',
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            username: user.username,
            phone: user.phone,
            profileImage: user.profileImage,
            emailVerified: user.emailVerified,
            phoneVerified: user.phoneVerified,
          },
          token,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { error: 'Invalid step' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}