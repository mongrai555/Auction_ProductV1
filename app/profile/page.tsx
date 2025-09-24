'use client';

import { useState, useEffect } from 'react';
import { auth, User } from '../../lib/auth';

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    setIsLoading(true);
    try {
      if (auth.isAuthenticated()) {
        const userData = await auth.getUser();
        setUser(userData);
      } else {
        window.location.href = '/auth/login';
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      window.location.href = '/auth/login';
    } finally {
      setIsLoading(false);
    }
  };

  const getUserDisplayName = (user: User) => {
    return user.name || user.username || user.email?.split('@')[0] || 'ผู้ใช้';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">กำลังโหลด...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="text-center mb-8">
            {user?.profileImage ? (
              <img
                src={user.profileImage}
                alt="Profile"
                className="w-24 h-24 rounded-full border-4 border-blue-500 mx-auto mb-4"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center border-4 border-blue-500 mx-auto mb-4">
                <span className="text-2xl font-bold text-white">
                  {user ? getUserDisplayName(user).charAt(0).toUpperCase() : 'U'}
                </span>
              </div>
            )}
            <h1 className="text-2xl font-bold text-gray-800">โปรไฟล์ของฉัน</h1>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ชื่อ-นามสกุล</label>
              <div className="p-3 bg-gray-50 rounded-md">
                {user?.name || 'ไม่ได้ระบุ'}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ชื่อผู้ใช้</label>
              <div className="p-3 bg-gray-50 rounded-md">
                {user?.username || 'ไม่ได้ระบุ'}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">อีเมล</label>
              <div className="p-3 bg-gray-50 rounded-md flex items-center">
                {user?.email || 'ไม่ได้ระบุ'}
                {user?.emailVerified && (
                  <span className="ml-2 text-green-600">✓ ยืนยันแล้ว</span>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">เบอร์โทรศัพท์</label>
              <div className="p-3 bg-gray-50 rounded-md flex items-center">
                {user?.phone || 'ไม่ได้ระบุ'}
                {user?.phoneVerified && (
                  <span className="ml-2 text-green-600">✓ ยืนยันแล้ว</span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 flex space-x-4">
            <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
              แก้ไขโปรไฟล์
            </button>
            <button className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors">
              เปลี่ยนรหัสผ่าน
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}