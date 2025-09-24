import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { auth } from '../../../../lib/auth';
import { emailService, smsService } from '../../../../lib/notifications';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, phone, password, name, step } = body;

    // Step 1: Send OTP
    if (step === 'send_otp') {
      if (!email && !phone) {
        return NextResponse.json(
          { error: 'Email or phone number is required' },
          { status: 400 }
        );
      }

      // Check if user already exists
      const existingUser = await prisma.user.findFirst({
        where: {
          OR: [
            email ? { email } : {},
            phone ? { phone } : {},
          ].filter(condition => Object.keys(condition).length > 0),
        },
      });

      if (existingUser) {
        return NextResponse.json(
          { error: 'User with this email or phone already exists' },
          { status: 400 }
        );
      }

      // Generate OTP
      const otpCode = auth.generateOTP();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

      // Store OTP in database
      await prisma.oTPVerification.create({
        data: {
          email,
          phone,
          code: otpCode,
          type: 'registration',
          expiresAt,
        },
      });

      // Send OTP
      let sent = false;
      if (email) {
        sent = await emailService.sendOTP(email, otpCode, 'registration');
      } else if (phone) {
        sent = await smsService.sendOTP(phone, otpCode, 'registration');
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

    // Step 2: Verify OTP and create user
    if (step === 'verify_otp') {
      const { otp } = body;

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
          type: 'registration',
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

      // Mark OTP as verified
      await prisma.oTPVerification.update({
        where: { id: otpRecord.id },
        data: { verified: true },
      });

      return NextResponse.json(
        { message: 'OTP verified successfully' },
        { status: 200 }
      );
    }

    // Step 3: Complete registration
    if (step === 'complete') {
      if (!email && !phone) {
        return NextResponse.json(
          { error: 'Email or phone number is required' },
          { status: 400 }
        );
      }

      if (!password || !name) {
        return NextResponse.json(
          { error: 'Password and name are required' },
          { status: 400 }
        );
      }

      // Check if OTP was verified
      const verifiedOTP = await prisma.oTPVerification.findFirst({
        where: {
          type: 'registration',
          verified: true,
          OR: [
            email ? { email } : {},
            phone ? { phone } : {},
          ].filter(condition => Object.keys(condition).length > 0),
        },
        orderBy: { createdAt: 'desc' },
      });

      if (!verifiedOTP) {
        return NextResponse.json(
          { error: 'Please verify your email or phone first' },
          { status: 400 }
        );
      }

      // Hash password
      const hashedPassword = await auth.hashPassword(password);

      // Generate username
      const baseUsername = email ? email.split('@')[0] : phone?.slice(-4) || 'user';
      const username = `${baseUsername}_${Date.now()}`;

      // Create user
      const user = await prisma.user.create({
        data: {
          email: email || undefined,
          phone: phone || undefined,
          password: hashedPassword,
          name,
          username,
          emailVerified: !!email,
          phoneVerified: !!phone,
          provider: 'local',
        },
      });

      // Generate token
      const token = auth.generateToken(user.id);

      // Send welcome email
      if (email) {
        await emailService.sendWelcome(email, name);
      }

      // Clean up OTP records
      await prisma.oTPVerification.deleteMany({
        where: {
          OR: [
            email ? { email } : {},
            phone ? { phone } : {},
          ].filter(condition => Object.keys(condition).length > 0),
        },
      });

      return NextResponse.json(
        {
          message: 'Registration successful',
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
        { status: 201 }
      );
    }

    return NextResponse.json(
      { error: 'Invalid step' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}