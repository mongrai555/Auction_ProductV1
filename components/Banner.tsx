// Banner component for header/banner display with navigation
'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '../lib/language';

export default function Banner() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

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
          <nav className="hidden lg:flex space-x-6">
            <Link href="/" className="hover:text-blue-200 transition-colors font-medium">
              {t('nav.home')}
            </Link>
            <Link href="/product/1" className="hover:text-blue-200 transition-colors font-medium">
              {t('nav.products')}
            </Link>
            <Link href="/history" className="hover:text-blue-200 transition-colors font-medium">
              {t('nav.history')}
            </Link>
            <Link href="/auth/login" className="hover:text-blue-200 transition-colors font-medium">
              {t('nav.login')}
            </Link>
            <Link href="/auth/register" className="hover:text-blue-200 transition-colors font-medium">
              {t('nav.register')}
            </Link>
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