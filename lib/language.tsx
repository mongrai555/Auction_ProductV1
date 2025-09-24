// Language context and translation utilities
'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'th' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation dictionary
const translations = {
  // Navigation
  'nav.home': {
    th: 'หน้าหลัก',
    en: 'Home'
  },
  'nav.products': {
    th: 'สินค้า',
    en: 'Products'
  },
  'nav.history': {
    th: 'ประวัติ',
    en: 'History'
  },
  'nav.login': {
    th: 'เข้าสู่ระบบ',
    en: 'Login'
  },
  'nav.register': {
    th: 'สมัครสมาชิก',
    en: 'Register'
  },
  'nav.admin': {
    th: 'ผู้ดูแล',
    en: 'Admin'
  },
  
  // Homepage
  'home.welcome': {
    th: 'ยินดีต้อนรับสู่',
    en: 'Welcome to'
  },
  'home.platform': {
    th: 'แพลตฟอร์มประมูล',
    en: 'Auction Platform'
  },
  'home.subtitle': {
    th: 'ค้นพบสินค้าสุดพิเศษและร่วมประมูลแบบเรียลไทม์!',
    en: 'Discover amazing products and place your bids in real-time!'
  },
  'home.browse': {
    th: '🛍️ เริ่มเลือกดูสินค้า',
    en: '🛍️ Start Browsing Products'
  },
  'home.join': {
    th: '📝 สมัครฟรี - เข้าร่วมเลย',
    en: '📝 Join Now - Free'
  },
  'home.why_choose': {
    th: 'ทำไมต้องเลือกแพลตฟอร์มของเรา?',
    en: 'Why Choose Our Platform?'
  },
  
  // Features
  'feature.browse.title': {
    th: 'เลือกดูสินค้า',
    en: 'Browse Products'
  },
  'feature.browse.desc': {
    th: 'สำรวจสินค้าประมูลหลากหลายประเภทพร้อมรายละเอียดและภาพคุณภาพสูง',
    en: 'Explore a wide variety of auction items with detailed descriptions and high-quality images'
  },
  'feature.bid.title': {
    th: 'ประมูลแบบเรียลไทม์',
    en: 'Real-time Bidding'
  },
  'feature.bid.desc': {
    th: 'ร่วมประมูลทันทีด้วยการอัปเดตสดและราคาแข่งขันแบบเรียลไทม์',
    en: 'Place bids instantly with live updates and competitive pricing in real-time'
  },
  'feature.track.title': {
    th: 'ติดตามประวัติ',
    en: 'Track History'
  },
  'feature.track.desc': {
    th: 'ตรวจสอบกิจกรรมการประมูลและผลลัพธ์ของคุณด้วยประวัติที่ละเอียด',
    en: 'Monitor your bidding activity and auction results with detailed history'
  },
  
  // Quick Access
  'quick.access': {
    th: 'เข้าถึงด่วน',
    en: 'Quick Access'
  },
  
  // Common
  'common.view': {
    th: 'ดู',
    en: 'View'
  },
  'common.back': {
    th: 'กลับ',
    en: 'Back'
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>('th');

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'th' || savedLang === 'en')) {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    const translation = translations[key as keyof typeof translations];
    if (!translation) {
      console.warn(`Missing translation for key: ${key}`);
      return key;
    }
    return translation[language] || translation.en || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}