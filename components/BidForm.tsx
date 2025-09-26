// Bid form component with real-time bidding functionality
'use client';

import React, { useState, useEffect } from 'react';
import { Product, Bid } from '../lib/mockData';
import { auth, User } from '../lib/auth';

interface BidFormProps {
  product: Product;
  onBidSubmit: (amount: number) => void;
  isAuthenticated?: boolean;
  currentUserId?: string;
  isLoading?: boolean;
  minimumIncrement?: number;
}

export default function BidForm({
  product,
  onBidSubmit,
  isAuthenticated = false,
  currentUserId,
  isLoading = false,
  minimumIncrement = 100
}: BidFormProps) {
  const [bidAmount, setBidAmount] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const minBidAmount = product.currentPrice + minimumIncrement;

  useEffect(() => {
    // Get current user for display
    const getCurrentUser = async () => {
      if (auth.isAuthenticated()) {
        const userData = await auth.getUser();
        setCurrentUser(userData);
      }
    };
    getCurrentUser();
    
    // Reset bid amount when product changes
    setBidAmount('');
    setError('');
  }, [product.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      setError('Please login to place a bid');
      return;
    }

    const amount = parseFloat(bidAmount);
    
    if (isNaN(amount) || amount < minBidAmount) {
      setError(`Minimum bid amount is ${formatCurrency(minBidAmount)}`);
      return;
    }

    if (!product.isActive) {
      setError('This auction has ended');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      await onBidSubmit(amount);
      setBidAmount(''); // Clear form on successful bid
    } catch (err) {
      setError('Failed to place bid. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickBid = (increment: number) => {
    const newAmount = product.currentPrice + increment;
    setBidAmount(newAmount.toString());
    setError('');
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB'
    }).format(amount);
  };

  const quickBidAmounts = [100, 500, 1000, 2000];

  if (!product.isActive) {
    return (
      <div className="bg-gray-100 p-4 rounded-lg border">
        <h3 className="text-lg font-semibold mb-2 text-gray-600">Bidding Closed</h3>
        <p className="text-sm text-gray-500">
          This auction has ended. 
          {product.hasWinner && (
            <span className="block mt-1 font-medium">
              🎉 Winner selected!
            </span>
          )}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Place Your Bid</h3>
      
      {/* Current Price Display */}
      <div className="mb-4 p-3 bg-orange-50 rounded-lg">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Current Bid:</span>
          <span className="text-xl font-bold text-orange-600">
            {formatCurrency(product.currentPrice)}
          </span>
        </div>
        <div className="flex justify-between items-center mt-1">
          <span className="text-sm text-gray-600">Minimum Next Bid:</span>
          <span className="text-sm font-semibold text-gray-800">
            {formatCurrency(minBidAmount)}
          </span>
        </div>
      </div>

      {/* Current User Display */}
      {isAuthenticated && currentUser && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <div className="flex-1">
              <p className="text-sm text-green-700">
                👤 คุณกำลังประมูลในนาม:
              </p>
              <p className="font-semibold text-green-800">
                {currentUser.name || currentUser.username || currentUser.email?.split('@')[0] || 'ผู้ใช้'}
              </p>
            </div>
            <div className="text-green-600">
              🏆
            </div>
          </div>
        </div>
      )}

      {/* Quick Bid Buttons */}
      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">Quick Bid:</p>
        <div className="grid grid-cols-2 gap-2">
          {quickBidAmounts.map((increment) => (
            <button
              key={increment}
              type="button"
              onClick={() => handleQuickBid(increment)}
              className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-black dark:text-white rounded transition-colors"
              disabled={isSubmitting || isLoading}
            >
              +{formatCurrency(increment)}
            </button>
          ))}
        </div>
      </div>

      {/* Bid Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Bid Amount
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black">
              ฿
            </span>
            <input
              type="number"
              value={bidAmount}
              onChange={(e) => {
                setBidAmount(e.target.value);
                setError('');
              }}
              placeholder={minBidAmount.toString()}
              min={minBidAmount}
              step="100"
              className="w-full pl-8 pr-3 py-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-black placeholder-gray-500"
              disabled={isSubmitting || isLoading || !isAuthenticated}
            />
          </div>
        </div>

        {error && (
          <div className="text-red-600 text-sm p-2 bg-red-50 rounded">
            ⚠️ {error}
          </div>
        )}

        {!isAuthenticated ? (
          <div className="space-y-2">
            <p className="text-sm text-gray-500">
              You must be logged in to place a bid.
            </p>
            <div className="flex gap-2">
              <a
                href="/auth/login"
                className="flex-1 bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 transition-colors font-medium text-center"
              >
                Login
              </a>
              <a
                href="/auth/register"
                className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors font-medium text-center"
              >
                Register
              </a>
            </div>
          </div>
        ) : (
          <button
            type="submit"
            disabled={isSubmitting || isLoading || !bidAmount || parseFloat(bidAmount) < minBidAmount}
            className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Placing Bid...
              </>
            ) : (
              <>
                🏆 Bid {bidAmount ? formatCurrency(parseFloat(bidAmount)) : 'Now'}
              </>
            )}
          </button>
        )}
      </form>

      {/* Bid Stats */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Total Bids:</span>
          <span className="font-medium">{product.bidCount}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600 mt-1">
          <span>Starting Price:</span>
          <span className="font-medium">{formatCurrency(product.startPrice)}</span>
        </div>
      </div>
    </div>
  );
}