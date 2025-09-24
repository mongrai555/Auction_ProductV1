// Banner component for header/banner display with navigation
'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useLanguage } from '../lib/language';
import { auth, User } from '../lib/auth';

export default function Banner() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    checkAuthStatus();
    
    // Listen for auth state changes
    const handleAuthStateChange = () => {
      checkAuthStatus();
    };
    
    window.addEventListener('authStateChanged', handleAuthStateChange);
    
    return () => {
      window.removeEventListener('authStateChanged', handleAuthStateChange);
    };
  }, []);

  const checkAuthStatus = async () => {
    setIsLoading(true);
    try {
      if (auth.isAuthenticated()) {
        const userData = await auth.getUser();
        setUser(userData);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    auth.logout();
    setUser(null);
    setIsDropdownOpen(false);
  };

  const getUserDisplayName = (user: User) => {
    return user.name || user.username || user.email?.split('@')[0] || 'ผู้ใช้';
  };

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg sm:text-xl">A</span>
            </div>
            <Link href="/" className="text-lg sm:text-2xl font-bold hover:text-blue-200 transition-colors">
              <span className="hidden sm:inline">Auction Platform</span>
              <span className="sm:hidden">Auction</span>
            </Link>
          </div>

          {/* Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Link href="/" className="hover:text-blue-200 transition-colors font-medium">
              {t('nav.home')}
            </Link>
            <Link href="/product/1" className="hover:text-blue-200 transition-colors font-medium">
              {t('nav.products')}
            </Link>
            <Link href="/history" className="hover:text-blue-200 transition-colors font-medium">
              {t('nav.history')}
            </Link>
            
            {!isLoading && (
              user ? (
                /* Authenticated User Menu */
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center space-x-2 hover:text-blue-200 transition-colors font-medium focus:outline-none"
                  >
                    {user.profileImage ? (
                      <img
                        src={user.profileImage}
                        alt="Profile"
                        className="w-8 h-8 rounded-full border-2 border-white"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-blue-800 flex items-center justify-center border-2 border-white">
                        <span className="text-sm font-bold text-white">
                          {getUserDisplayName(user).charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <span className="text-sm">{getUserDisplayName(user)}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                      <Link
                        href="/profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        โปรไฟล์
                      </Link>
                      <Link
                        href="/my-auctions"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        การประมูลของฉัน
                      </Link>
                      <Link
                        href="/settings"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        การตั้งค่า
                      </Link>
                      <hr className="my-1" />
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                      >
                        ออกจากระบบ
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                /* Guest User Menu */
                <>
                  <Link href="/auth/login" className="hover:text-blue-200 transition-colors font-medium">
                    {t('nav.login')}
                  </Link>
                  <Link href="/auth/register" className="px-4 py-2 bg-blue-800 hover:bg-blue-900 rounded-md transition-colors font-medium">
                    {t('nav.register')}
                  </Link>
                </>
              )
            )}
            
            <Link href="/admin" className="hover:text-blue-200 transition-colors font-medium">
              {t('nav.admin')}
            </Link>
          </nav>

          {/* Language Toggle & Mobile Menu Button */}
          <div className="flex items-center space-x-3">
            {/* Language Toggle Button */}
            <button
              onClick={() => setLanguage(language === 'th' ? 'en' : 'th')}
              className="hidden sm:flex items-center space-x-1 px-3 py-1.5 rounded-md bg-blue-700 hover:bg-blue-800 transition-colors text-sm font-medium"
              title={language === 'th' ? 'Switch to English' : 'เปลี่ยนเป็นภาษาไทย'}
            >
              <span className="text-lg">{language === 'th' ? '🇹🇭' : '🇺🇸'}</span>
              <span>{language === 'th' ? 'TH' : 'EN'}</span>
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 rounded-md hover:bg-blue-700 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-blue-500 pt-4">
            <div className="flex flex-col space-y-3">
              <Link 
                href="/" 
                className="hover:text-blue-200 transition-colors font-medium py-2 px-2 rounded hover:bg-blue-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                🏠 {t('nav.home')}
              </Link>
              <Link 
                href="/product/1" 
                className="hover:text-blue-200 transition-colors font-medium py-2 px-2 rounded hover:bg-blue-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                🛍️ {t('nav.products')}
              </Link>
              <Link 
                href="/history" 
                className="hover:text-blue-200 transition-colors font-medium py-2 px-2 rounded hover:bg-blue-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                📊 {t('nav.history')}
              </Link>
              
              {!isLoading && (
                user ? (
                  /* Mobile Authenticated User Menu */
                  <>
                    <div className="flex items-center space-x-3 py-2 px-2 bg-blue-700 rounded">
                      {user.profileImage ? (
                        <img
                          src={user.profileImage}
                          alt="Profile"
                          className="w-8 h-8 rounded-full border-2 border-white"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-blue-800 flex items-center justify-center border-2 border-white">
                          <span className="text-sm font-bold text-white">
                            {getUserDisplayName(user).charAt(0).toUpperCase()}
                          </span>
                        </div>
                      )}
                      <span className="text-sm font-medium">{getUserDisplayName(user)}</span>
                    </div>
                    <Link 
                      href="/profile" 
                      className="hover:text-blue-200 transition-colors font-medium py-2 px-2 rounded hover:bg-blue-700"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      👤 โปรไฟล์
                    </Link>
                    <Link 
                      href="/my-auctions" 
                      className="hover:text-blue-200 transition-colors font-medium py-2 px-2 rounded hover:bg-blue-700"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      🏷️ การประมูลของฉัน
                    </Link>
                    <Link 
                      href="/settings" 
                      className="hover:text-blue-200 transition-colors font-medium py-2 px-2 rounded hover:bg-blue-700"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      ⚙️ การตั้งค่า
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="text-left hover:text-blue-200 transition-colors font-medium py-2 px-2 rounded hover:bg-blue-700 text-red-200"
                    >
                      🚪 ออกจากระบบ
                    </button>
                  </>
                ) : (
                  /* Mobile Guest User Menu */
                  <>
                    <Link 
                      href="/auth/login" 
                      className="hover:text-blue-200 transition-colors font-medium py-2 px-2 rounded hover:bg-blue-700"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      🔐 {t('nav.login')}
                    </Link>
                    <Link 
                      href="/auth/register" 
                      className="hover:text-blue-200 transition-colors font-medium py-2 px-2 rounded hover:bg-blue-700"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      📝 {t('nav.register')}
                    </Link>
                  </>
                )
              )}
              
              <Link 
                href="/admin" 
                className="hover:text-blue-200 transition-colors font-medium py-2 px-2 rounded hover:bg-blue-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ⚙️ {t('nav.admin')}
              </Link>
              
              {/* Mobile Language Toggle */}
              <button
                onClick={() => setLanguage(language === 'th' ? 'en' : 'th')}
                className="flex items-center space-x-2 hover:text-blue-200 transition-colors font-medium py-2 px-2 rounded hover:bg-blue-700 text-left"
              >
                <span className="text-lg">{language === 'th' ? '🇹🇭' : '🇺🇸'}</span>
                <span>{language === 'th' ? 'เปลี่ยนเป็น EN' : 'Switch to TH'}</span>
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}