// Product detail page - Dynamic route for individual product auction
'use client';
import { useState } from 'react';
import Link from 'next/link';

// Mock data - replace with real API calls later
const mockProduct = {
  id: '1',
  title: 'Vintage Rolex Watch',
  description: 'A beautiful vintage Rolex watch from 1960s in excellent condition. This timepiece features automatic movement and has been well-maintained throughout the years.',
  imageUrl: '/placeholder-watch.jpg',
  startPrice: 5000,
  currentPrice: 12500,
  startDate: '2024-01-15T10:00:00Z',
  endDate: '2024-01-25T18:00:00Z',
  condition: 'Excellent',
  seller: 'Premium Collectibles',
  location: 'Bangkok, Thailand'
};

const mockBidHistory = [
  { id: 1, bidder: 'User***123', amount: 12500, time: '2024-01-20T14:30:00Z' },
  { id: 2, bidder: 'Collector***89', amount: 12000, time: '2024-01-20T13:15:00Z' },
  { id: 3, bidder: 'Watch***456', amount: 11500, time: '2024-01-20T11:45:00Z' },
  { id: 4, bidder: 'User***789', amount: 11000, time: '2024-01-20T10:20:00Z' },
  { id: 5, bidder: 'Vintage***234', amount: 10500, time: '2024-01-19T16:30:00Z' },
];

export default function ProductDetailPage() {
  const [bidAmount, setBidAmount] = useState('');
  const [activeTab, setActiveTab] = useState('details');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB'
    }).format(amount);
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateTimeLeft = () => {
    const endTime = new Date(mockProduct.endDate).getTime();
    const now = new Date().getTime();
    const difference = endTime - now;

    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      return `${days}d ${hours}h ${minutes}m`;
    }
    return 'Auction Ended';
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm">
        <Link href="/" className="text-blue-600 hover:text-blue-800">Home</Link>
        <span className="mx-2 text-gray-500">/</span>
        <span className="text-gray-700">Product Details</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="bg-gray-200 rounded-lg aspect-square flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-4xl mb-2">📷</div>
              <p>Product Image</p>
              <p className="text-sm">(Image will be loaded here)</p>
            </div>
          </div>
        </div>

        {/* Product Information */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              {mockProduct.title}
            </h1>
            <p className="text-gray-600">{mockProduct.description}</p>
          </div>

          {/* Price Information */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600">Starting Price</p>
                <p className="text-lg font-semibold">{formatCurrency(mockProduct.startPrice)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Current Bid</p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatCurrency(mockProduct.currentPrice)}
                </p>
              </div>
            </div>
            
            <div className="mb-4">
              <p className="text-sm text-gray-600">Time Remaining</p>
              <p className="text-xl font-semibold text-red-600">{calculateTimeLeft()}</p>
            </div>

            <div className="text-sm text-gray-600">
              <p>Auction ends: {formatDateTime(mockProduct.endDate)}</p>
            </div>
          </div>

          {/* Bidding Form */}
          <div className="bg-white border border-gray-200 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">Place Your Bid</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bid Amount (minimum: {formatCurrency(mockProduct.currentPrice + 100)})
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    placeholder={`${mockProduct.currentPrice + 100}`}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium">
                    Bid Now
                  </button>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                You must be logged in to place a bid. 
                <Link href="/auth/login" className="text-blue-600 hover:text-blue-800">
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('details')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'details'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Product Details
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'history'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Bid History ({mockBidHistory.length})
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'details' && (
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Product Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Condition:</span>
                  <span className="font-medium">{mockProduct.condition}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Seller:</span>
                  <span className="font-medium">{mockProduct.seller}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">{mockProduct.location}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Auction Started:</span>
                  <span className="font-medium">{formatDateTime(mockProduct.startDate)}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Shipping & Payment</h3>
              <div className="space-y-3 text-sm">
                <div className="bg-green-50 p-3 rounded">
                  <p className="font-medium text-green-800">✓ Free shipping within Thailand</p>
                </div>
                <div className="bg-blue-50 p-3 rounded">
                  <p className="font-medium text-blue-800">💳 Multiple payment options available</p>
                </div>
                <div className="bg-yellow-50 p-3 rounded">
                  <p className="font-medium text-yellow-800">🛡️ Buyer protection included</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Bidding History</h3>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Bidder
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Bid Amount
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Time
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {mockBidHistory.map((bid, index) => (
                      <tr key={bid.id} className={index === 0 ? 'bg-green-50' : ''}>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          {bid.bidder}
                          {index === 0 && (
                            <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              Current Winner
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                          {formatCurrency(bid.amount)}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          {formatDateTime(bid.time)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="mt-4 text-center">
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Load More History
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}