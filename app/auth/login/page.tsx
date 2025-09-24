'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signIn } from 'next-auth/react';

interface FormData {
  email: string;
  phone: string;
  password: string;
  otp: string;
  usePhone: boolean;
  useOTP: boolean;
}

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    email: '',
    phone: '',
    password: '',
    otp: '',
    usePhone: false,
    useOTP: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setError('');
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          step: 'password',
          email: formData.usePhone ? undefined : formData.email,
          phone: formData.usePhone ? formData.phone : undefined,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Store token and user data
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user_data', JSON.stringify(data.user));
        
        setSuccess('เข้าสู่ระบบสำเร็จ! กำลังเข้าสู่หน้าหลัก...');
        
        // Emit custom event to notify other components of auth change
        window.dispatchEvent(new CustomEvent('authStateChanged'));
        
        setTimeout(() => {
          router.push('/');
          window.location.reload(); // Force reload to update auth state
        }, 1500);
      } else {
        setError(data.error || 'เกิดข้อผิดพลาด');
      }
    } catch {
      setError('เกิดข้อผิดพลาดในการเชื่อมต่อ');
    } finally {
      setLoading(false);
    }
  };

  const sendOTP = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          step: 'send_otp',
          email: formData.usePhone ? undefined : formData.email,
          phone: formData.usePhone ? formData.phone : undefined,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('OTP ถูกส่งแล้ว กรุณาตรวจสอบ ' + (formData.usePhone ? 'SMS' : 'อีเมล'));
        setOtpSent(true);
      } else {
        setError(data.error || 'เกิดข้อผิดพลาด');
      }
    } catch {
      setError('เกิดข้อผิดพลาดในการเชื่อมต่อ');
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          step: 'verify_otp',
          email: formData.usePhone ? undefined : formData.email,
          phone: formData.usePhone ? formData.phone : undefined,
          otp: formData.otp,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Store token and user data
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user_data', JSON.stringify(data.user));
        
        setSuccess('เข้าสู่ระบบสำเร็จ! กำลังเข้าสู่หน้าหลัก...');
        
        // Emit custom event to notify other components of auth change
        window.dispatchEvent(new CustomEvent('authStateChanged'));
        
        setTimeout(() => {
          router.push('/');
          window.location.reload(); // Force reload to update auth state
        }, 1500);
      } else {
        setError(data.error || 'รหัส OTP ไม่ถูกต้อง');
      }
    } catch {
      setError('เกิดข้อผิดพลาดในการเชื่อมต่อ');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    signIn('google', { callbackUrl: '/' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            เข้าสู่ระบบ
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            หรือ{' '}
            <Link href="/auth/register" className="font-medium text-indigo-600 hover:text-indigo-500">
              สมัครสมาชิก
            </Link>
          </p>
        </div>

        <form className="mt-8 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
              {error}
            </div>
          )}
          
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded">
              {success}
            </div>
          )}

          {/* Login Method Selection */}
          <div className="space-y-4">
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="usePhone"
                  checked={formData.usePhone}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                ใช้เบอร์โทรศัพท์
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="useOTP"
                  checked={formData.useOTP}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                เข้าสู่ระบบด้วย OTP
              </label>
            </div>
          </div>

          {/* Email/Phone Input */}
          <div>
            {formData.usePhone ? (
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleInputChange}
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="เบอร์โทรศัพท์"
              />
            ) : (
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="อีเมล"
              />
            )}
          </div>

          {/* Password or OTP Login */}
          {!formData.useOTP ? (
            // Password Login
            <div className="space-y-4">
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleInputChange}
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="รหัสผ่าน"
              />
              
              <button
                type="submit"
                onClick={handlePasswordLogin}
                disabled={loading || (!formData.email && !formData.phone) || !formData.password}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
              </button>
            </div>
          ) : (
            // OTP Login
            <div className="space-y-4">
              {!otpSent ? (
                <button
                  type="button"
                  onClick={sendOTP}
                  disabled={loading || (!formData.email && !formData.phone)}
                  className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                >
                  {loading ? 'กำลังส่ง...' : 'ส่งรหัส OTP'}
                </button>
              ) : (
                <div className="space-y-4">
                  <input
                    id="otp"
                    name="otp"
                    type="text"
                    required
                    value={formData.otp}
                    onChange={handleInputChange}
                    className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                    placeholder="รหัส OTP 6 หลัก"
                    maxLength={6}
                  />
                  
                  <button
                    type="submit"
                    onClick={verifyOTP}
                    disabled={loading || formData.otp.length !== 6}
                    className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                  >
                    {loading ? 'กำลังยืนยัน...' : 'ยืนยันและเข้าสู่ระบบ'}
                  </button>
                  
                  <button
                    type="button"
                    onClick={sendOTP}
                    className="w-full text-center text-sm text-indigo-600 hover:text-indigo-500"
                  >
                    ส่งรหัส OTP ใหม่
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Google Sign In */}
          <div>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gray-50 text-gray-500">หรือ</span>
              </div>
            </div>
            
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="group relative w-full flex justify-center py-2 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 mt-4"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              เข้าสู่ระบบด้วย Google
            </button>
          </div>

          {/* Forgot Password Link */}
          <div className="text-center">
            <Link href="/auth/forgot-password" className="text-sm text-indigo-600 hover:text-indigo-500">
              ลืมรหัสผ่าน?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}