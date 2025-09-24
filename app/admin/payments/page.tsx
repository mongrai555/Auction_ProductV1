// Admin payment verification system
'use client';
import { useState } from 'react';
import Link from 'next/link';

// Mock payment data
const mockPayments = [
  {
    id: 1,
    auctionId: 'AUC-001',
    productTitle: 'Vintage Rolex Watch',
    winner: 'john***123',
    amount: 125000,
    method: 'bank_transfer',
    status: 'pending',
    submittedDate: '2024-01-20T14:30:00Z',
    evidence: ['receipt1.jpg', 'bank_statement.pdf'],
    bankDetails: {
      bank: 'Bangkok Bank',
      account: '123-4-56789-0',
      reference: 'AUC001-PAYMENT'
    },
    notes: ''
  },
  {
    id: 2,
    auctionId: 'AUC-002',
    productTitle: 'Antique Vase',
    winner: 'mary***456',
    amount: 45000,
    method: 'credit_card',
    status: 'verified',
    submittedDate: '2024-01-19T16:20:00Z',
    verifiedDate: '2024-01-19T16:25:00Z',
    evidence: ['card_statement.jpg'],
    cardDetails: {
      last4: '1234',
      type: 'Visa'
    },
    notes: 'Payment verified through Stripe'
  },
  {
    id: 3,
    auctionId: 'AUC-003',
    productTitle: 'Classic Guitar',
    winner: 'bob***789',
    amount: 35000,
    method: 'bank_transfer',
    status: 'rejected',
    submittedDate: '2024-01-18T11:15:00Z',
    rejectedDate: '2024-01-18T14:30:00Z',
    evidence: ['invalid_receipt.jpg'],
    bankDetails: {
      bank: 'Kasikorn Bank',
      account: '987-6-54321-0',
      reference: 'WRONG-REF'
    },
    notes: 'Invalid bank reference number. Please resubmit with correct reference.'
  },
  {
    id: 4,
    auctionId: 'AUC-004',
    productTitle: 'Diamond Ring',
    winner: 'alice***234',
    amount: 185000,
    method: 'promtpay',
    status: 'pending',
    submittedDate: '2024-01-20T09:45:00Z',
    evidence: ['promptpay_receipt.jpg'],
    promptpayDetails: {
      reference: 'PP-2024012010001',
      phone: '089-XXX-X234'
    },
    notes: ''
  }
];

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState(mockPayments);
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [verificationNotes, setVerificationNotes] = useState('');

  const handlePaymentAction = (paymentId, action, notes = '') => {
    setPayments(prevPayments =>
      prevPayments.map(payment => {
        if (payment.id === paymentId) {
          const updatedPayment = {
            ...payment,
            status: action,
            notes: notes
          };
          
          if (action === 'verified') {
            updatedPayment.verifiedDate = new Date().toISOString();
          } else if (action === 'rejected') {
            updatedPayment.rejectedDate = new Date().toISOString();
          }
          
          return updatedPayment;
        }
        return payment;
      })
    );
    setShowModal(false);
    setSelectedPayment(null);
    setVerificationNotes('');
  };

  const openVerificationModal = (payment) => {
    setSelectedPayment(payment);
    setVerificationNotes(payment.notes || '');
    setShowModal(true);
  };

  const filteredPayments = payments.filter(payment => {
    return filterStatus === 'all' || payment.status === filterStatus;
  });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('th-TH');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'verified': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMethodIcon = (method) => {
    switch (method) {
      case 'bank_transfer': return '🏦';
      case 'credit_card': return '💳';
      case 'promtpay': return '📱';
      case 'cash': return '💵';
      default: return '💰';
    }
  };

  const getMethodColor = (method) => {
    switch (method) {
      case 'bank_transfer': return 'bg-blue-100 text-blue-800';
      case 'credit_card': return 'bg-purple-100 text-purple-800';
      case 'promtpay': return 'bg-green-100 text-green-800';
      case 'cash': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <nav className="text-sm text-gray-500 mb-2">
                <Link href="/admin" className="hover:text-gray-700">Admin</Link>
                <span className="mx-2">/</span>
                <span>Payment Verification</span>
              </nav>
              <h1 className="text-2xl font-bold text-gray-900">Payment Verification</h1>
            </div>
            <Link 
              href="/admin" 
              className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Stats and Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Payments</option>
                <option value="pending">Pending Verification</option>
                <option value="verified">Verified</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            
            <div className="flex justify-end space-x-6 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">
                  {payments.filter(p => p.status === 'pending').length}
                </div>
                <div className="text-gray-600">Pending</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {payments.filter(p => p.status === 'verified').length}
                </div>
                <div className="text-gray-600">Verified</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {payments.filter(p => p.status === 'rejected').length}
                </div>
                <div className="text-gray-600">Rejected</div>
              </div>
            </div>
          </div>
        </div>

        {/* Payments List */}
        <div className="space-y-4">
          {filteredPayments.map((payment) => (
            <div key={payment.id} className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{payment.productTitle}</h3>
                        <p className="text-sm text-gray-600">Auction ID: {payment.auctionId}</p>
                      </div>
                      <div className="flex space-x-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}>
                          {payment.status}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getMethodColor(payment.method)}`}>
                          {getMethodIcon(payment.method)} {payment.method.replace('_', ' ')}
                        </span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Winner</p>
                        <p className="font-medium">{payment.winner}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Amount</p>
                        <p className="text-lg font-bold text-green-600">{formatCurrency(payment.amount)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Submitted</p>
                        <p className="text-sm">{formatDate(payment.submittedDate)}</p>
                      </div>
                    </div>

                    {/* Payment Details */}
                    <div className="bg-gray-50 p-4 rounded-lg mb-4">
                      <h4 className="font-medium mb-2">Payment Details</h4>
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        {payment.bankDetails && (
                          <div>
                            <p><span className="text-gray-600">Bank:</span> {payment.bankDetails.bank}</p>
                            <p><span className="text-gray-600">Account:</span> {payment.bankDetails.account}</p>
                            <p><span className="text-gray-600">Reference:</span> {payment.bankDetails.reference}</p>
                          </div>
                        )}
                        {payment.cardDetails && (
                          <div>
                            <p><span className="text-gray-600">Card Type:</span> {payment.cardDetails.type}</p>
                            <p><span className="text-gray-600">Last 4 digits:</span> ***{payment.cardDetails.last4}</p>
                          </div>
                        )}
                        {payment.promptpayDetails && (
                          <div>
                            <p><span className="text-gray-600">Reference:</span> {payment.promptpayDetails.reference}</p>
                            <p><span className="text-gray-600">Phone:</span> {payment.promptpayDetails.phone}</p>
                          </div>
                        )}
                        <div>
                          <p><span className="text-gray-600">Evidence Files:</span> {payment.evidence.length} file(s)</p>
                          <div className="mt-1 space-x-2">
                            {payment.evidence.map((file, index) => (
                              <span key={index} className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                                {file}
                              </span>
                            ))}\n                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Notes */}
                    {payment.notes && (
                      <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg mb-4">
                        <p className="text-sm"><span className="font-medium">Notes:</span> {payment.notes}</p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="lg:ml-6 mt-4 lg:mt-0">
                    <div className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2">
                      <button
                        onClick={() => openVerificationModal(payment)}
                        className="flex-1 lg:w-32 bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
                      >
                        Review
                      </button>
                      
                      {payment.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handlePaymentAction(payment.id, 'verified', 'Quick verification')}
                            className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors"
                          >
                            ✓ Verify
                          </button>
                          <button
                            onClick={() => handlePaymentAction(payment.id, 'rejected', 'Quick rejection')}
                            className="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700 transition-colors"
                          >
                            ✗ Reject
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}\n        </div>

        {filteredPayments.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500">No payments found for the selected filter.</div>
          </div>
        )}
      </div>

      {/* Verification Modal */}
      {showModal && selectedPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold">Verify Payment: {selectedPayment.auctionId}</h3>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-4">Auction Details</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="text-gray-600">Product:</span> {selectedPayment.productTitle}</div>
                    <div><span className="text-gray-600">Winner:</span> {selectedPayment.winner}</div>
                    <div><span className="text-gray-600">Amount:</span> {formatCurrency(selectedPayment.amount)}</div>
                    <div><span className="text-gray-600">Method:</span> {selectedPayment.method.replace('_', ' ')}</div>
                    <div><span className="text-gray-600">Submitted:</span> {formatDate(selectedPayment.submittedDate)}</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-4">Payment Evidence</h4>
                  <div className="space-y-2">
                    {selectedPayment.evidence.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-sm">{file}</span>
                        <button className="text-blue-600 hover:text-blue-800 text-sm">View</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Verification Notes
                </label>
                <textarea
                  value={verificationNotes}
                  onChange={(e) => setVerificationNotes(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Add verification notes or rejection reason..."
                />
              </div>
            </div>

            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handlePaymentAction(selectedPayment.id, 'rejected', verificationNotes)}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Reject Payment
              </button>
              <button
                onClick={() => handlePaymentAction(selectedPayment.id, 'verified', verificationNotes)}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Verify Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}