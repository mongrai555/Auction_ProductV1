// Auction history page - Detailed auction participation tracking
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useWebSocket } from '../../hooks/useWebSocket';
import { 
  mockUser, 
  mockUserAuctionHistory, 
  getUserAuctionHistory,
  updateAuctionHistoryStatus,
  getPendingPayments,
  getCompletedPayments,
  UserAuctionHistory 
} from '../../lib/mockData';
import CountdownTimer from '../../components/CountdownTimer';

export default function HistoryPage() {
  const [auctionHistory, setAuctionHistory] = useState<UserAuctionHistory[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'won' | 'lost' | 'pending_payment'>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'date' | 'amount' | 'status'>('date');
  const [selectedHistory, setSelectedHistory] = useState<UserAuctionHistory | null>(null);
  
  // WebSocket for real-time updates
  const { lastMessage, isConnected } = useWebSocket('ws://localhost:3001');

  useEffect(() => {
    // Load user auction history
    const loadHistory = () => {
      try {
        let history = [...mockUserAuctionHistory];
        
        // Filter by active tab
        switch (activeTab) {
          case 'active':
            history = history.filter(h => h.status === 'active');
            break;
          case 'won':
            history = history.filter(h => h.status === 'won');
            break;
          case 'lost':
            history = history.filter(h => h.status === 'lost');
            break;
          case 'pending_payment':
            history = getPendingPayments(mockUser.id);
            break;
          default:
            // Show all
            break;
        }
        
        // Sort history
        history.sort((a, b) => {
          switch (sortBy) {
            case 'date':
              return new Date(b.participationDate).getTime() - new Date(a.participationDate).getTime();
            case 'amount':
              const aAmount = a.winningDetails?.finalPrice || a.highestBidAmount;
              const bAmount = b.winningDetails?.finalPrice || b.highestBidAmount;
              return bAmount - aAmount;
            case 'status':
              return a.status.localeCompare(b.status);
            default:
              return 0;
          }
        });
        
        setAuctionHistory(history);
        setIsLoading(false);
      } catch (error) {
        console.error('Error loading auction history:', error);
        setIsLoading(false);
      }
    };

    loadHistory();
  }, [activeTab, sortBy]);

  // Handle real-time WebSocket updates
  useEffect(() => {
    if (!lastMessage) return;
    
    if (lastMessage.type === 'bid' || lastMessage.type === 'auction_reset') {
      // Update auction history when auctions change
      const updatedHistory = auctionHistory.map(history => {
        if (history.productId === lastMessage.productId) {
          const updatedProduct = { ...history.product };
          
          if (lastMessage.type === 'bid') {
            updatedProduct.currentPrice = lastMessage.data.amount;
            updatedProduct.bidCount += 1;
          } else if (lastMessage.type === 'auction_reset') {
            updatedProduct.endDate = lastMessage.data.newEndTime;
            updatedProduct.currentPrice = lastMessage.data.startPrice;
            updatedProduct.bidCount = 0;
            updatedProduct.isActive = true;
            
            updateAuctionHistoryStatus(mockUser.id, lastMessage.productId!, 'active');
            return { ...history, product: updatedProduct, status: 'active' as const };
          }
          
          return { ...history, product: updatedProduct };
        }
        return history;
      });
      
      setAuctionHistory(updatedHistory);
    }
  }, [lastMessage, auctionHistory]);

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

  const formatDateTimeDetailed = (dateString: string) => {
    return new Date(dateString).toLocaleString('th-TH', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getStatusBadge = (history: UserAuctionHistory) => {
    const statusConfig = {
      active: { bg: 'bg-blue-100', text: 'text-blue-800', icon: '🔵', label: 'Active' },
      won: { bg: 'bg-green-100', text: 'text-green-800', icon: '🏆', label: 'Won' },
      lost: { bg: 'bg-red-100', text: 'text-red-800', icon: '❌', label: 'Lost' },
      expired: { bg: 'bg-gray-100', text: 'text-gray-800', icon: '⏰', label: 'Expired' }
    };
    
    const config = statusConfig[history.status as keyof typeof statusConfig] || statusConfig.expired;
    
    return (
      <div className="flex flex-col gap-1">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
          <span className="mr-1">{config.icon}</span>
          {config.label}
        </span>
        
        {/* Payment status for won auctions */}
        {history.status === 'won' && history.winningDetails && (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            history.winningDetails.isPaymentCompleted 
              ? 'bg-emerald-100 text-emerald-800' 
              : 'bg-orange-100 text-orange-800'
          }`}>
            {history.winningDetails.isPaymentCompleted ? '💳 Paid' : '⏳ Payment Due'}
          </span>
        )}
      </div>
    );
  };

  const getTabCounts = () => {
    return {
      all: mockUserAuctionHistory.length,
      active: mockUserAuctionHistory.filter(h => h.status === 'active').length,
      won: mockUserAuctionHistory.filter(h => h.status === 'won').length,
      lost: mockUserAuctionHistory.filter(h => h.status === 'lost').length,
      pending_payment: getPendingPayments(mockUser.id).length
    };
  };

  const tabCounts = getTabCounts();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="h-32 bg-gray-200 rounded mb-6"></div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          📊 Auction History
        </h1>
        <p className="text-gray-600">
          Track your auction participation, wins, and payment status
        </p>
      </div>

      {/* Connection Status */}
      {!isConnected && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600 mr-2"></div>
            <span className="text-yellow-800 text-sm">Connecting to real-time updates...</span>
          </div>
        </div>
      )}

      {/* User Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="text-2xl font-bold text-blue-600">{mockUser.totalAuctionsParticipated}</div>
          <div className="text-sm text-blue-700">Total Participated</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <div className="text-2xl font-bold text-green-600">{mockUser.auctionsWon}</div>
          <div className="text-sm text-green-700">Auctions Won</div>
        </div>
        <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
          <div className="text-2xl font-bold text-orange-600">{tabCounts.pending_payment}</div>
          <div className="text-sm text-orange-700">Pending Payment</div>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
          <div className="text-2xl font-bold text-purple-600">{formatCurrency(mockUser.totalSpent)}</div>
          <div className="text-sm text-purple-700">Total Spent</div>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'all', label: 'All', count: tabCounts.all },
              { key: 'active', label: 'Active', count: tabCounts.active },
              { key: 'won', label: 'Won', count: tabCounts.won },
              { key: 'lost', label: 'Lost', count: tabCounts.lost },
              { key: 'pending_payment', label: 'Pending Payment', count: tabCounts.pending_payment }
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
          
          {/* Sort Options */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="date">Sort by Date</option>
            <option value="amount">Sort by Amount</option>
            <option value="status">Sort by Status</option>
          </select>
        </div>
      </div>

      {/* Auction History List */}
      <div className="space-y-4">
        {auctionHistory.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <div className="text-4xl mb-4">💭</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No auction history found</h3>
            <p className="text-gray-500">Start participating in auctions to see your history here!</p>
            <Link 
              href="/" 
              className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Browse Auctions
            </Link>
          </div>
        ) : (
          auctionHistory.map(history => (
            <div key={history.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="grid lg:grid-cols-4 gap-6">
                {/* Product Info */}
                <div className="lg:col-span-2">
                  <div className="flex items-start gap-4">
                    <div className="bg-gray-200 rounded-lg w-20 h-20 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">📷</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        <Link 
                          href={`/product/${history.productId}`}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {history.product.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">{history.product.category}</p>
                      <div className="text-xs text-gray-500">
                        <div>Participated: {formatDateTime(history.participationDate)}</div>
                        <div>Bids placed: {history.totalBidsPlaced}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status and Amount */}
                <div className="text-center">
                  <div className="mb-3">
                    {getStatusBadge(history)}
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    {history.winningDetails?.finalPrice 
                      ? formatCurrency(history.winningDetails.finalPrice)
                      : formatCurrency(history.highestBidAmount)
                    }
                  </div>
                  <div className="text-xs text-gray-500">
                    {history.winningDetails?.finalPrice ? 'Final Price' : 'Your Highest Bid'}
                  </div>
                </div>

                {/* Actions and Details */}
                <div className="space-y-2">
                  {/* Active Auction */}
                  {history.status === 'active' && (
                    <div className="space-y-2">
                      <CountdownTimer
                        endDate={history.product.endDate}
                        onTimeUp={() => {}}
                        productId={history.productId}
                        hasActiveBids={history.product.bidCount > 0}
                        compact={true}
                      />
                      <Link
                        href={`/product/${history.productId}`}
                        className="block w-full bg-blue-600 text-white px-4 py-2 rounded-lg text-center hover:bg-blue-700 transition-colors text-sm"
                      >
                        🔥 Continue Bidding
                      </Link>
                    </div>
                  )}

                  {/* Won Auction */}
                  {history.status === 'won' && history.winningDetails && (
                    <div className="space-y-2">
                      <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                        <div className="text-sm font-medium text-green-800 mb-1">
                          🏆 Won on {formatDateTimeDetailed(history.winningDetails.wonDate)}
                        </div>
                        <div className="text-sm text-green-700">
                          Final Price: <span className="font-bold">{formatCurrency(history.winningDetails.finalPrice)}</span>
                        </div>
                        
                        {!history.winningDetails.isPaymentCompleted ? (
                          <div className="mt-2">
                            <div className="text-xs text-orange-600 mb-1">
                              Payment due: {formatDateTime(history.winningDetails.paymentDeadline)}
                            </div>
                            <Link
                              href={`/payment?auction=${history.id}`}
                              className="inline-block bg-orange-600 text-white px-3 py-1 rounded text-xs hover:bg-orange-700 transition-colors"
                            >
                              💳 Pay Now
                            </Link>
                          </div>
                        ) : (
                          <div className="mt-2 text-xs text-emerald-600">
                            ✓ Paid on {history.winningDetails.paymentDate && formatDateTime(history.winningDetails.paymentDate)}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Lost Auction */}
                  {history.status === 'lost' && history.losingDetails && (
                    <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                      <div className="text-sm text-red-800">
                        ❌ Lost to {history.losingDetails.winnerName}
                      </div>
                      <div className="text-xs text-red-600 mt-1">
                        Final price: {formatCurrency(history.losingDetails.finalPrice)}
                      </div>
                      <div className="text-xs text-red-600">
                        Ended: {formatDateTime(history.losingDetails.endDate)}
                      </div>
                    </div>
                  )}

                  {/* Expired Auction */}
                  {history.status === 'expired' && (
                    <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                      <div className="text-sm text-gray-600">
                        ⏰ Auction expired with no winner
                      </div>
                    </div>
                  )}
                  
                  {/* View Details Button */}
                  <button
                    onClick={() => setSelectedHistory(selectedHistory?.id === history.id ? null : history)}
                    className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                  >
                    {selectedHistory?.id === history.id ? 'Hide Details' : 'View Details'}
                  </button>
                </div>
              </div>

              {/* Expanded Details */}
              {selectedHistory?.id === history.id && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Auction Timeline</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">First Bid:</span>
                          <span>{formatDateTime(history.firstBidDate)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Last Bid:</span>
                          <span>{formatDateTime(history.lastBidDate)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Total Bids:</span>
                          <span className="font-medium">{history.totalBidsPlaced}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Highest Bid:</span>
                          <span className="font-medium">{formatCurrency(history.highestBidAmount)}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Product Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Condition:</span>
                          <span>{history.product.condition}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Seller:</span>
                          <span>{history.product.seller}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Location:</span>
                          <span>{history.product.location}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Starting Price:</span>
                          <span>{formatCurrency(history.product.startPrice)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Pagination could be added here for large histories */}
      {auctionHistory.length > 0 && (
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Showing {auctionHistory.length} of {tabCounts.all} auction{tabCounts.all !== 1 ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  );
}