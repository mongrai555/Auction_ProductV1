'use client';

import { useState, useEffect } from 'react';
import { auth, User } from '../../lib/auth';
import Link from 'next/link';

export default function MyAuctionsPage() {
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
        // Redirect to login if not authenticated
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
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center space-x-4">
            {user?.profileImage ? (
              <img
                src={user.profileImage}
                alt="Profile"
                className="w-16 h-16 rounded-full border-4 border-blue-500"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center border-4 border-blue-500">
                <span className="text-xl font-bold text-white">
                  {user ? getUserDisplayName(user).charAt(0).toUpperCase() : 'U'}
                </span>
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                การประมูลของ {user ? getUserDisplayName(user) : ''}
              </h1>
              <p className="text-gray-600">จัดการและติดตามการประมูลของคุณ</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="flex border-b">
            <button className="px-6 py-4 text-blue-600 border-b-2 border-blue-600 font-medium">
              การประมูลที่เข้าร่วม
            </button>
            <button className="px-6 py-4 text-gray-600 hover:text-gray-800 font-medium">
              การประมูลที่ชนะ
            </button>
            <button className="px-6 py-4 text-gray-600 hover:text-gray-800 font-medium">
              สินค้าที่ขาย
            </button>
          </div>
        </div>

        {/* Empty State */}
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🏷️</div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">ยังไม่มีการประมูล</h3>
          <p className="text-gray-500 mb-6">เริ่มต้นเข้าร่วมประมูลสินค้าที่คุณสนใจ</p>
          <Link
            href="/product/1"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
          >
            เริ่มประมูล
          </Link>
        </div>
      </div>
    </div>
  );
}