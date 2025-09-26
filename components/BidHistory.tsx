// Bid history component with WebSocket real-time updates
'use client';

import React, { useState, useEffect } from 'react';
import { Bid, Product } from '../lib/mockData';

interface BidHistoryProps {
  productId: string;
  bids: Bid[];
  isLoading?: boolean;
  maxItems?: number;
  showLoadMore?: boolean;
  onLoadMore?: () => void;
}

export default function BidHistory({
  productId,
  bids,
  isLoading = false,
  maxItems = 10,
  showLoadMore = true,
  onLoadMore
}: BidHistoryProps) {
  const [displayedBids, setDisplayedBids] = useState<Bid[]>([]);
  const [newBidAnimation, setNewBidAnimation] = useState<string | null>(null);

  useEffect(() => {
    // Update displayed bids when new bids arrive
    const latestBids = bids.slice(0, maxItems);
    
    // Check for new bids to animate
    if (displayedBids.length > 0 && latestBids.length > displayedBids.length) {
      const newBid = latestBids[0];
      if (newBid && newBid.id !== displayedBids[0]?.id) {
        setNewBidAnimation(newBid.id);
        setTimeout(() => setNewBidAnimation(null), 2000);
      }
    }
    
    setDisplayedBids(latestBids);
  }, [bids, maxItems, displayedBids]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB'
    }).format(amount);
  };

  const formatDateTime = (dateString: string) => {
    const now = new Date();
    const bidTime = new Date(dateString);
    const diffInMinutes = Math.floor((now.getTime() - bidTime.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) {
      return 'Just now';
    } else if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else if (diffInMinutes < 1440) {
      const hours = Math.floor(diffInMinutes / 60);
      return `${hours}h ago`;
    } else {
      return bidTime.toLocaleString('th-TH', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  const getBidIncrement = (currentBid: Bid, previousBid?: Bid) => {
    if (!previousBid) return null;
    return currentBid.amount - previousBid.amount;
  };

  if (isLoading && displayedBids.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Bid History</h3>
        <div className="space-y-3">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="flex justify-between items-center">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="h-4 bg-gray-200 rounded w-16"></div>
                <div className="h-4 bg-gray-200 rounded w-20"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
          📊 Bid History 
          <span className="ml-2 text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
            {bids.length} bids
          </span>
        </h3>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {displayedBids.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <div className="text-4xl mb-2">💰</div>
            <p className="text-lg font-medium mb-1">No bids yet</p>
            <p className="text-sm">Be the first to place a bid!</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {displayedBids.map((bid, index) => {
              const isHighest = index === 0;
              const isNew = newBidAnimation === bid.id;
              const increment = getBidIncrement(bid, displayedBids[index + 1]);
              
              return (
                <div 
                  key={bid.id} 
                  className={`p-4 transition-all duration-500 ${
                    isNew ? 'bg-green-50 animate-pulse' : ''
                  } ${
                    isHighest ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-900 text-base">
                          {bid.bidder}
                        </span>
                        {isHighest && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            🏆 ราคาสูงสุด
                          </span>
                        )}
                        {isNew && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 animate-bounce">
                            ✨ ใหม่!
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-600">
                        {formatDateTime(bid.time)}
                      </div>
                      <div className="text-sm text-blue-600 font-medium mt-1">
                        💰 ยื่นราคา: {formatCurrency(bid.amount)}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className={`text-lg font-bold ${
                        isHighest ? 'text-blue-600' : 'text-gray-900'
                      }`}>
                        {formatCurrency(bid.amount)}
                      </div>
                      {increment && increment > 0 && (
                        <div className="text-xs text-green-600">
                          +{formatCurrency(increment)}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Load More / Stats Section */}
      {displayedBids.length > 0 && (
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center mb-3">
            <div className="text-sm text-gray-600">
              <span className="font-medium">Bid Range:</span>
              <span className="ml-1">
                {formatCurrency(Math.min(...bids.map(b => b.amount)))} - {formatCurrency(Math.max(...bids.map(b => b.amount)))}
              </span>
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-medium">Avg Increment:</span>
              <span className="ml-1">
                {bids.length > 1 ? formatCurrency(
                  (Math.max(...bids.map(b => b.amount)) - Math.min(...bids.map(b => b.amount))) / (bids.length - 1)
                ) : '-'}
              </span>
            </div>
          </div>
          
          {showLoadMore && bids.length > displayedBids.length && (
            <button
              onClick={onLoadMore}
              className="w-full text-blue-600 hover:text-blue-800 text-sm font-medium py-2 transition-colors"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                  Loading...
                </span>
              ) : (
                `Load More (${bids.length - displayedBids.length} remaining)`
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}