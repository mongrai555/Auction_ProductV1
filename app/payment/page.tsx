// Enhanced Payment page with comprehensive payment options
'use client';
import { useState, useEffect } from 'react';
import { useLanguage } from '../../lib/language';
import PaymentOptions from '../../components/PaymentOptions';

// Mock order data - this would typically come from props or API
interface OrderData {
  itemName: string;
  winningBid: number;
  totalAmount: number;
  orderId: string;
}

export default function PaymentPage() {
  const { t } = useLanguage();
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading order data
  useEffect(() => {
    // In a real app, this would fetch from API based on order ID from URL params
    setTimeout(() => {
      setOrderData({
        itemName: "Vintage Camera",
        winningBid: 15000,
        totalAmount: 15000,
        orderId: "AUC-001"
      });
      setIsLoading(false);
    }, 1000);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-4">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-4 text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Order Not Found</h2>
          <p className="text-gray-600">Unable to load order information.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            💳 {t('payment.title')}
          </h1>
          <p className="text-gray-600">
            {t('payment.order_info')}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Order Information - Server Side */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="text-blue-600 mr-2">📋</span>
                {t('payment.order_info')}
              </h2>
              
              <div className="space-y-4">
                <div className="border-b pb-3">
                  <label className="text-sm font-medium text-gray-600">
                    {t('payment.item_name')}
                  </label>
                  <p className="text-lg font-semibold text-gray-800">
                    {orderData.itemName}
                  </p>
                </div>
                
                <div className="border-b pb-3">
                  <label className="text-sm font-medium text-gray-600">
                    {t('payment.winning_bid')}
                  </label>
                  <p className="text-lg font-semibold text-blue-600">
                    ฿{orderData.winningBid.toLocaleString()}
                  </p>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <label className="text-sm font-medium text-gray-600">
                    {t('payment.total_amount')}
                  </label>
                  <p className="text-2xl font-bold text-blue-600">
                    ฿{orderData.totalAmount.toLocaleString()}
                  </p>
                </div>
                
                <div className="text-xs text-gray-500 pt-2">
                  Order ID: {orderData.orderId}
                </div>
              </div>
            </div>
          </div>

          {/* Payment Methods - Client Side */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="text-blue-600 mr-2">💳</span>
                {t('payment.select_method')}
              </h2>
              
              <PaymentOptions orderData={orderData} />
            </div>
          </div>
        </div>
        
        {/* Security Notice */}
        <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-start">
            <span className="text-green-500 text-xl mr-3 mt-0.5">🔒</span>
            <div>
              <h3 className="font-semibold text-green-800 mb-1">
                {t('payment.language') === 'th' ? 'การชำระเงินที่ปลอดภัย' : 'Secure Payment'}
              </h3>
              <p className="text-green-700 text-sm">
                {t('payment.language') === 'th' 
                  ? 'ข้อมูลการชำระเงินของคุณได้รับการเข้ารหัสและปกป้องด้วยมาตรฐานความปลอดภัยระดับธนาคาร'
                  : 'Your payment information is encrypted and protected with bank-level security standards'
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}