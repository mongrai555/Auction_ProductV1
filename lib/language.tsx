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
  
  // Payment
  'payment.title': {
    th: 'ชำระเงิน',
    en: 'Payment'
  },
  'payment.order_info': {
    th: 'ข้อมูลคำสั่งซื้อ',
    en: 'Order Information'
  },
  'payment.item_name': {
    th: 'ชื่อสินค้า',
    en: 'Item Name'
  },
  'payment.winning_bid': {
    th: 'ราคาที่ชนะประมูล',
    en: 'Winning Bid'
  },
  'payment.total_amount': {
    th: 'ยอดรวม',
    en: 'Total Amount'
  },
  'payment.select_method': {
    th: 'เลือกช่องทางจ่ายเงิน',
    en: 'Select Payment Method'
  },
  'payment.credit_card': {
    th: 'บัตรเครดิต/เดบิต',
    en: 'Credit/Debit Card'
  },
  'payment.bank_transfer': {
    th: 'โอนผ่านธนาคาร',
    en: 'Bank Transfer'
  },
  'payment.promptpay': {
    th: 'พร้อมเพย์ QR',
    en: 'PromptPay QR'
  },
  'payment.cardholder_name': {
    th: 'ชื่อผู้ถือบัตร',
    en: 'Cardholder Name'
  },
  'payment.card_number': {
    th: 'หมายเลขบัตร',
    en: 'Card Number'
  },
  'payment.expiry_date': {
    th: 'วันหมดอายุ',
    en: 'Expiry Date'
  },
  'payment.cvv': {
    th: 'รหัส CVV',
    en: 'CVV Code'
  },
  'payment.card_type': {
    th: 'ประเภทบัตร',
    en: 'Card Type'
  },
  'payment.account_name': {
    th: 'ชื่อบัญชี',
    en: 'Account Name'
  },
  'payment.account_number': {
    th: 'หมายเลขบัญชี',
    en: 'Account Number'
  },
  'payment.select_bank': {
    th: 'เลือกธนาคาร',
    en: 'Select Bank'
  },
  'payment.confirm_payment': {
    th: 'ยืนยันการชำระเงิน',
    en: 'Confirm Payment'
  },
  'payment.processing': {
    th: 'กำลังดำเนินการ...',
    en: 'Processing...'
  },
  'payment.scan_qr': {
    th: 'สแกน QR Code เพื่อชำระเงิน',
    en: 'Scan QR Code to Pay'
  },
  'payment.qr_instructions': {
    th: 'คำแนะนำการชำระเงิน',
    en: 'Payment Instructions'
  },
  'payment.step1': {
    th: '1. เปิดแอปธนาคารหรือแอปที่รองรับ PromptPay',
    en: '1. Open your banking app or PromptPay-supported app'
  },
  'payment.step2': {
    th: '2. สแกน QR Code ด้านบน',
    en: '2. Scan the QR Code above'
  },
  'payment.step3': {
    th: '3. ตรวจสอบจำนวนเงินและยืนยันการโอน',
    en: '3. Verify the amount and confirm the transfer'
  },
  'payment.amount': {
    th: 'จำนวนเงิน',
    en: 'Amount'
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
    return (translation[language] as string) || (translation.en as string) || key;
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