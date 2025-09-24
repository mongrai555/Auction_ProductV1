// Enhanced Payments API route with comprehensive payment gateway integration
import { NextRequest, NextResponse } from 'next/server';

type PaymentMethod = 'credit_card' | 'bank_transfer' | 'promptpay';
type CardType = 'visa' | 'mastercard' | 'jcb' | 'amex';
type ThaiBank = 'scb' | 'kasikorn' | 'bangkok' | 'krungthai' | 'tmb' | 'ayudhya' | 'gsb' | 'baac';

interface OrderData {
  itemName: string;
  winningBid: number;
  totalAmount: number;
  orderId: string;
}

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

interface PaymentRequest {
  method: PaymentMethod;
  orderData: OrderData;
  formData: CreditCardForm | BankTransferForm | null;
}

// Mock payment gateway integrations
class PaymentGateway {
  // Omise integration for credit cards
  static async processOmisePayment(orderData: OrderData, cardData: CreditCardForm) {
    console.log('Processing Omise payment:', {
      amount: orderData.totalAmount * 100, // Convert to satang
      currency: 'THB',
      card: {
        name: cardData.cardholderName,
        number: cardData.cardNumber.replace(/\s/g, ''),
        expiry_month: cardData.expiryDate.split('/')[0],
        expiry_year: '20' + cardData.expiryDate.split('/')[1],
        security_code: cardData.cvv
      }
    });
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock success response
    return {
      success: true,
      transactionId: 'omise_' + Date.now(),
      method: 'omise',
      amount: orderData.totalAmount,
      currency: 'THB'
    };
  }
  
  // Stripe integration for international cards
  static async processStripePayment(orderData: OrderData, cardData: CreditCardForm) {
    console.log('Processing Stripe payment:', {
      amount: orderData.totalAmount * 100, // Convert to cents
      currency: 'thb',
      payment_method: {
        card: {
          number: cardData.cardNumber.replace(/\s/g, ''),
          exp_month: parseInt(cardData.expiryDate.split('/')[0]),
          exp_year: parseInt('20' + cardData.expiryDate.split('/')[1]),
          cvc: cardData.cvv
        },
        billing_details: {
          name: cardData.cardholderName
        }
      }
    });
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock success response
    return {
      success: true,
      transactionId: 'stripe_' + Date.now(),
      method: 'stripe',
      amount: orderData.totalAmount,
      currency: 'THB'
    };
  }
  
  // Bank transfer processing
  static async processBankTransfer(orderData: OrderData, transferData: BankTransferForm) {
    const bankInfo = {
      scb: { name: 'Siam Commercial Bank', code: '014' },
      kasikorn: { name: 'Kasikorn Bank', code: '004' },
      bangkok: { name: 'Bangkok Bank', code: '002' },
      krungthai: { name: 'Krung Thai Bank', code: '006' },
      tmb: { name: 'TMB Thanachart Bank', code: '011' },
      ayudhya: { name: 'Bank of Ayudhya', code: '025' },
      gsb: { name: 'Government Savings Bank', code: '030' },
      baac: { name: 'Bank for Agriculture and Agricultural Cooperatives', code: '034' }
    };
    
    console.log('Processing Bank Transfer:', {
      bank: bankInfo[transferData.selectedBank as ThaiBank],
      accountName: transferData.accountName,
      accountNumber: transferData.accountNumber,
      amount: orderData.totalAmount
    });
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock success response
    return {
      success: true,
      transactionId: 'bank_' + Date.now(),
      method: 'bank_transfer',
      bank: bankInfo[transferData.selectedBank as ThaiBank],
      amount: orderData.totalAmount,
      currency: 'THB'
    };
  }
  
  // PromptPay QR processing
  static async processPromptPay(orderData: OrderData) {
    console.log('Processing PromptPay:', {
      amount: orderData.totalAmount,
      reference: orderData.orderId
    });
    
    // Generate QR code data (mock)
    const qrData = {
      version: '01',
      initMethod: '11',
      merchantId: '0066123456789',
      amount: orderData.totalAmount.toString(),
      reference: orderData.orderId
    };
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock success response
    return {
      success: true,
      transactionId: 'promptpay_' + Date.now(),
      method: 'promptpay',
      qrCode: 'data:image/png;base64,mockQRCode',
      qrData: qrData,
      amount: orderData.totalAmount,
      currency: 'THB'
    };
  }
}

// Validation functions
function validateCreditCard(cardData: CreditCardForm): string[] {
  const errors: string[] = [];
  
  if (!cardData.cardholderName.trim()) {
    errors.push('Cardholder name is required');
  }
  
  const cardNumber = cardData.cardNumber.replace(/\s/g, '');
  if (!/^\d{13,19}$/.test(cardNumber)) {
    errors.push('Invalid card number');
  }
  
  const [month, year] = cardData.expiryDate.split('/');
  if (!month || !year || parseInt(month) < 1 || parseInt(month) > 12) {
    errors.push('Invalid expiry date');
  }
  
  if (!/^\d{3,4}$/.test(cardData.cvv)) {
    errors.push('Invalid CVV');
  }
  
  return errors;
}

function validateBankTransfer(transferData: BankTransferForm): string[] {
  const errors: string[] = [];
  
  if (!transferData.selectedBank) {
    errors.push('Bank selection is required');
  }
  
  if (!transferData.accountName.trim()) {
    errors.push('Account name is required');
  }
  
  if (!/^\d{10,15}$/.test(transferData.accountNumber)) {
    errors.push('Invalid account number');
  }
  
  return errors;
}

export async function POST(request: NextRequest) {
  try {
    const body: PaymentRequest = await request.json();
    const { method, orderData, formData } = body;
    
    // Validate common fields
    if (!orderData || !orderData.orderId || !orderData.totalAmount) {
      return NextResponse.json(
        { error: 'Invalid order data' },
        { status: 400 }
      );
    }
    
    let result;
    
    switch (method) {
      case 'credit_card':
        if (!formData || !('cardholderName' in formData)) {
          return NextResponse.json(
            { error: 'Credit card data is required' },
            { status: 400 }
          );
        }
        
        const cardErrors = validateCreditCard(formData as CreditCardForm);
        if (cardErrors.length > 0) {
          return NextResponse.json(
            { error: 'Validation failed', details: cardErrors },
            { status: 400 }
          );
        }
        
        // Use Omise for Thai cards, Stripe for international
        const cardType = (formData as CreditCardForm).cardType;
        if (['visa', 'mastercard'].includes(cardType)) {
          result = await PaymentGateway.processStripePayment(orderData, formData as CreditCardForm);
        } else {
          result = await PaymentGateway.processOmisePayment(orderData, formData as CreditCardForm);
        }
        break;
        
      case 'bank_transfer':
        if (!formData || !('selectedBank' in formData)) {
          return NextResponse.json(
            { error: 'Bank transfer data is required' },
            { status: 400 }
          );
        }
        
        const transferErrors = validateBankTransfer(formData as BankTransferForm);
        if (transferErrors.length > 0) {
          return NextResponse.json(
            { error: 'Validation failed', details: transferErrors },
            { status: 400 }
          );
        }
        
        result = await PaymentGateway.processBankTransfer(orderData, formData as BankTransferForm);
        break;
        
      case 'promptpay':
        result = await PaymentGateway.processPromptPay(orderData);
        break;
        
      default:
        return NextResponse.json(
          { error: 'Invalid payment method' },
          { status: 400 }
        );
    }
    
    // Log the transaction (in production, save to database)
    console.log('Payment processed successfully:', {
      orderId: orderData.orderId,
      method: method,
      transactionId: result.transactionId,
      amount: result.amount,
      timestamp: new Date().toISOString()
    });
    
    return NextResponse.json({
      success: true,
      transaction: result,
      message: 'Payment processed successfully'
    });
    
  } catch (error) {
    console.error('Payment processing error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET endpoint for payment status
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const transactionId = searchParams.get('transactionId');
  
  if (!transactionId) {
    return NextResponse.json(
      { error: 'Transaction ID is required' },
      { status: 400 }
    );
  }
  
  // Mock transaction status check
  return NextResponse.json({
    transactionId,
    status: 'completed',
    timestamp: new Date().toISOString()
  });
}