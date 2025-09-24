// Enhanced Payment options component with comprehensive payment methods
'use client';
import { useState } from 'react';
import { useLanguage } from '../lib/language';

interface OrderData {
  itemName: string;
  winningBid: number;
  totalAmount: number;
  orderId: string;
}

interface PaymentOptionsProps {
  orderData: OrderData;
}

type PaymentMethod = 'credit_card' | 'bank_transfer' | 'promptpay';
type CardType = 'visa' | 'mastercard' | 'jcb' | 'amex';
type ThaiBank = 'scb' | 'kasikorn' | 'bangkok' | 'krungthai' | 'tmb' | 'ayudhya' | 'gsb' | 'baac';

interface CreditCardForm {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardType: CardType;
}

interface BankTransferForm {
  selectedBank: ThaiBank | '';
  accountName: string;
  accountNumber: string;
}

export default function PaymentOptions({ orderData }: PaymentOptionsProps) {
  const { t, language } = useLanguage();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('credit_card');
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Credit Card Form State
  const [creditCardForm, setCreditCardForm] = useState<CreditCardForm>({
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardType: 'visa'
  });
  
  // Bank Transfer Form State
  const [bankTransferForm, setBankTransferForm] = useState<BankTransferForm>({
    selectedBank: '',
    accountName: '',
    accountNumber: ''
  });

  // Thai Banks with colors
  const thaiBanks = {
    scb: { name: { th: 'ไทยพาณิชย์', en: 'SCB' }, color: 'bg-purple-600', code: '014' },
    kasikorn: { name: { th: 'กสิกรไทย', en: 'Kasikorn Bank' }, color: 'bg-green-600', code: '004' },
    bangkok: { name: { th: 'กรุงเทพ', en: 'Bangkok Bank' }, color: 'bg-blue-800', code: '002' },
    krungthai: { name: { th: 'กรุงไทย', en: 'Krung Thai Bank' }, color: 'bg-blue-500', code: '006' },
    tmb: { name: { th: 'ทีเอ็มบีธนชาต', en: 'TMB Thanachart' }, color: 'bg-yellow-500', code: '011' },
    ayudhya: { name: { th: 'กรุงศรีอยุธยา', en: 'Bank of Ayudhya' }, color: 'bg-yellow-600', code: '025' },
    gsb: { name: { th: 'ออมสิน', en: 'Government Savings Bank' }, color: 'bg-pink-500', code: '030' },
    baac: { name: { th: 'เพื่อการเกษตรและสหกรณ์การเกษตร', en: 'BAAC' }, color: 'bg-green-700', code: '034' }
  };

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  // Format expiry date MM/YY
  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + (v.length > 2 ? '/' + v.substring(2, 4) : '');
    }
    return v;
  };

  // Handle credit card input changes
  const handleCreditCardChange = (field: keyof CreditCardForm, value: string) => {
    let formattedValue = value;
    
    if (field === 'cardNumber') {
      formattedValue = formatCardNumber(value);
    } else if (field === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
    } else if (field === 'cvv') {
      formattedValue = value.replace(/[^0-9]/g, '').substring(0, 4);
    }
    
    setCreditCardForm(prev => ({
      ...prev,
      [field]: formattedValue
    }));
  };

  // Handle bank transfer input changes
  const handleBankTransferChange = (field: keyof BankTransferForm, value: string) => {
    setBankTransferForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle payment submission
  const handlePaymentSubmit = async () => {
    setIsProcessing(true);
    
    try {
      const paymentData = {
        method: selectedMethod,
        orderData,
        formData: selectedMethod === 'credit_card' ? creditCardForm : 
                 selectedMethod === 'bank_transfer' ? bankTransferForm : null
      };
      
      // Call payment API
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData),
      });
      
      if (response.ok) {
        // Handle successful payment
        alert(language === 'th' ? 'การชำระเงินสำเร็จ!' : 'Payment successful!');
      } else {
        throw new Error('Payment failed');
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert(language === 'th' ? 'เกิดข้อผิดพลาดในการชำระเงิน' : 'Payment error occurred');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Payment Method Selection */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Credit/Debit Card */}
        <button
          onClick={() => setSelectedMethod('credit_card')}
          className={`p-4 rounded-lg border-2 transition-all ${
            selectedMethod === 'credit_card'
              ? 'border-blue-500 bg-blue-50 text-blue-700'
              : 'border-gray-200 hover:border-gray-300 text-gray-700'
          }`}
        >
          <div className="text-center">
            <div className="text-2xl mb-2">💳</div>
            <div className="font-semibold">{t('payment.credit_card')}</div>
            <div className="text-xs mt-1 opacity-75">
              Visa, Mastercard, JCB, Amex
            </div>
          </div>
        </button>

        {/* Thai Bank Transfer */}
        <button
          onClick={() => setSelectedMethod('bank_transfer')}
          className={`p-4 rounded-lg border-2 transition-all ${
            selectedMethod === 'bank_transfer'
              ? 'border-blue-500 bg-blue-50 text-blue-700'
              : 'border-gray-200 hover:border-gray-300 text-gray-700'
          }`}
        >
          <div className="text-center">
            <div className="text-2xl mb-2">🏦</div>
            <div className="font-semibold">{t('payment.bank_transfer')}</div>
            <div className="text-xs mt-1 opacity-75">
              {language === 'th' ? 'ธนาคารไทย' : 'Thai Banks'}
            </div>
          </div>
        </button>

        {/* PromptPay QR */}
        <button
          onClick={() => setSelectedMethod('promptpay')}
          className={`p-4 rounded-lg border-2 transition-all ${
            selectedMethod === 'promptpay'
              ? 'border-blue-500 bg-blue-50 text-blue-700'
              : 'border-gray-200 hover:border-gray-300 text-gray-700'
          }`}
        >
          <div className="text-center">
            <div className="text-2xl mb-2">📱</div>
            <div className="font-semibold">{t('payment.promptpay')}</div>
            <div className="text-xs mt-1 opacity-75">
              {language === 'th' ? 'สแกน QR' : 'Scan QR Code'}
            </div>
          </div>
        </button>
      </div>

      {/* Payment Forms */}
      <div className="bg-gray-50 rounded-lg p-6">
        {/* Credit Card Form */}
        {selectedMethod === 'credit_card' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              💳 {t('payment.credit_card')}
            </h3>
            
            {/* Card Type Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('payment.card_type')}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {(['visa', 'mastercard', 'jcb', 'amex'] as CardType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleCreditCardChange('cardType', type)}
                    className={`p-2 border rounded-lg text-center font-semibold ${
                      creditCardForm.cardType === type
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {type.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Cardholder Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('payment.cardholder_name')}
              </label>
              <input
                type="text"
                value={creditCardForm.cardholderName}
                onChange={(e) => handleCreditCardChange('cardholderName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={language === 'th' ? 'ชื่อผู้ถือบัตร' : 'Cardholder Name'}
              />
            </div>

            {/* Card Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('payment.card_number')}
              </label>
              <input
                type="text"
                value={creditCardForm.cardNumber}
                onChange={(e) => handleCreditCardChange('cardNumber', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
              />
            </div>

            {/* Expiry Date and CVV */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('payment.expiry_date')}
                </label>
                <input
                  type="text"
                  value={creditCardForm.expiryDate}
                  onChange={(e) => handleCreditCardChange('expiryDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="MM/YY"
                  maxLength={5}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('payment.cvv')}
                </label>
                <input
                  type="text"
                  value={creditCardForm.cvv}
                  onChange={(e) => handleCreditCardChange('cvv', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="123"
                  maxLength={4}
                />
              </div>
            </div>
          </div>
        )}

        {/* Bank Transfer Form */}
        {selectedMethod === 'bank_transfer' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              🏦 {t('payment.bank_transfer')}
            </h3>
            
            {/* Bank Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('payment.select_bank')}
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {(Object.keys(thaiBanks) as ThaiBank[]).map((bankKey) => {
                  const bank = thaiBanks[bankKey];
                  return (
                    <button
                      key={bankKey}
                      type="button"
                      onClick={() => handleBankTransferChange('selectedBank', bankKey)}
                      className={`p-3 border rounded-lg text-center transition-all ${
                        bankTransferForm.selectedBank === bankKey
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className={`w-8 h-8 ${bank.color} rounded mx-auto mb-1`}></div>
                      <div className="text-xs font-medium">
                        {bank.name[language]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Account Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('payment.account_name')}
              </label>
              <input
                type="text"
                value={bankTransferForm.accountName}
                onChange={(e) => handleBankTransferChange('accountName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={language === 'th' ? 'ชื่อบัญชี' : 'Account Name'}
              />
            </div>

            {/* Account Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('payment.account_number')}
              </label>
              <input
                type="text"
                value={bankTransferForm.accountNumber}
                onChange={(e) => handleBankTransferChange('accountNumber', e.target.value.replace(/[^0-9]/g, ''))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={language === 'th' ? 'หมายเลขบัญชี' : 'Account Number'}
              />
            </div>
          </div>
        )}

        {/* PromptPay QR */}
        {selectedMethod === 'promptpay' && (
          <div className="text-center space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              📱 {t('payment.promptpay')}
            </h3>
            
            {/* QR Code Display */}
            <div className="bg-white p-6 rounded-lg border-2 border-gray-200 inline-block">
              <div className="w-48 h-48 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center mx-auto">
                <div className="text-center text-gray-500">
                  <div className="text-4xl mb-2">📱</div>
                  <div className="text-sm">QR Code</div>
                  <div className="text-xs">₿{orderData.totalAmount.toLocaleString()}</div>
                </div>
              </div>
            </div>
            
            {/* Amount Display */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">{t('payment.amount')}</div>
              <div className="text-2xl font-bold text-blue-600">
                ฿{orderData.totalAmount.toLocaleString()}
              </div>
            </div>
            
            {/* Instructions */}
            <div className="bg-yellow-50 p-4 rounded-lg text-left">
              <h4 className="font-semibold text-yellow-800 mb-2">
                {t('payment.qr_instructions')}
              </h4>
              <div className="space-y-1 text-sm text-yellow-700">
                <div>{t('payment.step1')}</div>
                <div>{t('payment.step2')}</div>
                <div>{t('payment.step3')}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Confirm Payment Button */}
      <button
        onClick={handlePaymentSubmit}
        disabled={isProcessing}
        className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all ${
          isProcessing
            ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
        }`}
      >
        {isProcessing ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
            {t('payment.processing')}
          </div>
        ) : (
          <div className="flex items-center justify-center">
            <span className="mr-2">🔒</span>
            {t('payment.confirm_payment')}
          </div>
        )}
      </button>
    </div>
  );
}