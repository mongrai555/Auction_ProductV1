// Product detail page - Dynamic route for individual product auction
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useWebSocket } from '../../../hooks/useWebSocket';
import { getProductById, getBidsForProduct, Product, Bid } from '../../../lib/mockData';
import CountdownTimer from '../../../components/CountdownTimer';
import BidForm from '../../../components/BidForm';
import BidHistory from '../../../components/BidHistory';
import NotificationButton from '../../../components/NotificationButton';

interface ProductDetailPageProps {
  params: { id: string };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [bids, setBids] = useState<Bid[]>([]);
  const [activeTab, setActiveTab] = useState('details');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentUser] = useState({ id: 'user_123', name: 'User***123' }); // Mock user
  
  // WebSocket connection for real-time updates
  const {
    lastMessage,
    sendBid,
    joinAuction,
    leaveAuction,
    isConnected
  } = useWebSocket('ws://localhost:3001');

  // Load initial data
  useEffect(() => {
    const loadProductData = () => {
      try {
        const foundProduct = getProductById(params.id);
        if (!foundProduct) {
          setError('Product not found');
          setIsLoading(false);
          return;
        }
        
        setProduct(foundProduct);
        setBids(getBidsForProduct(params.id));
        setIsLoading(false);
        
        // Join auction room for real-time updates
        joinAuction(params.id, currentUser.id);
      } catch (err) {
        setError('Failed to load product data');
        setIsLoading(false);
      }
    };

    loadProductData();
    
    // Leave auction room on unmount
    return () => {
      leaveAuction(params.id, currentUser.id);
    };
  }, [params.id, joinAuction, leaveAuction, currentUser.id]);

  // Handle WebSocket messages
  useEffect(() => {
    if (!lastMessage) return;
    
    if (lastMessage.type === 'bid' && lastMessage.productId === params.id) {
      // Update bids list with new bid
      setBids(prev => [lastMessage.data, ...prev]);
      
      // Update product current price
      setProduct(prev => prev ? {
        ...prev,
        currentPrice: lastMessage.data.amount,
        bidCount: prev.bidCount + 1
      } : null);
    } else if (lastMessage.type === 'auction_reset' && lastMessage.productId === params.id) {
      // Handle auction reset
      setProduct(prev => prev ? {
        ...prev,
        endDate: lastMessage.data.newEndTime,
        currentPrice: lastMessage.data.startPrice,
        bidCount: 0,
        hasWinner: false,
        winnerId: undefined,
        isActive: true
      } : null);
      
      setBids([]);
    }
  }, [lastMessage, params.id]);

  const handleBidSubmit = async (amount: number) => {
    if (!product) return;
    
    try {
      // Send bid via API
      const response = await fetch('/api/bids', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: params.id,
          amount,
          userId: currentUser.id,
          bidderName: currentUser.name
        }),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to place bid');
      }
      
      // Also send via WebSocket for real-time updates
      sendBid(params.id, amount, currentUser.id);
      
      // Update local state immediately for better UX
      const newBid: Bid = {
        id: result.data.bid.id,
        productId: params.id,
        bidder: currentUser.name,
        bidderId: currentUser.id,
        amount,
        time: new Date().toISOString()
      };
      
      setBids(prev => [newBid, ...prev]);
      setProduct(prev => prev ? {
        ...prev,
        currentPrice: amount,
        bidCount: prev.bidCount + 1
      } : null);
      
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to place bid');
    }
  };

  const handleAuctionEnd = () => {
    if (!product) return;
    
    if (product.bidCount > 0) {
      // Someone won the auction
      setProduct(prev => prev ? {
        ...prev,
        hasWinner: true,
        isActive: false
      } : null);
      
      // Redirect to payment after 3 seconds
      setTimeout(() => {
        window.location.href = '/payment';
      }, 3000);
    }
  };

  const handleAuctionReset = () => {
    if (!product) return;
    
    const now = new Date();
    const newEndTime = new Date(now.getTime() + product.auctionDuration * 60 * 60 * 1000);
    
    setProduct(prev => prev ? {
      ...prev,
      startDate: now.toISOString(),
      endDate: newEndTime.toISOString(),
      currentPrice: prev.startPrice,
      bidCount: 0,
      hasWinner: false,
      winnerId: undefined,
      isActive: true
    } : null);
    
    setBids([]);
  };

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

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-gray-200 rounded-lg aspect-square"></div>
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="text-center py-12">
          <div className="text-4xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{error || 'Product Not Found'}</h1>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Link 
            href="/" 
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm">
        <Link href="/" className="text-blue-600 hover:text-blue-800">Home</Link>
        <span className="mx-2 text-gray-500">/</span>
        <span className="text-gray-700">Product Details</span>
      </nav>

      {/* Connection Status */}
      {!isConnected && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600 mr-2"></div>
            <span className="text-yellow-800 text-sm">Connecting to real-time updates...</span>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="bg-gray-200 rounded-lg aspect-square flex items-center justify-center relative">
            <div className="text-center text-gray-500">
              <div className="text-4xl mb-2">📷</div>
              <p>Product Image</p>
              <p className="text-sm">(Image will be loaded here)</p>
            </div>
            
            {/* Status Badge */}
            <div className="absolute top-4 right-4">
              {product.hasWinner ? (
                <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  🏆 Auction Won!
                </span>
              ) : product.isActive ? (
                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium animate-pulse">
                  🔴 LIVE AUCTION
                </span>
              ) : (
                <span className="bg-gray-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  ⏰ Auction Ended
                </span>
              )}
            </div>
          </div>
          
          {/* Related Products Preview */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2">Related Auctions</h3>
            <p className="text-sm text-gray-600">More items from this category coming soon...</p>
          </div>
        </div>

        {/* Product Information */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              {product.title}
            </h1>
            <p className="text-gray-600">{product.description}</p>
          </div>

          {/* Price Information & Timer */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600">Starting Price</p>
                <p className="text-lg font-semibold">{formatCurrency(product.startPrice)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Current Bid</p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatCurrency(product.currentPrice)}
                </p>
              </div>
            </div>
            
            <div className="mb-4">
              <CountdownTimer
                endDate={product.endDate}
                onTimeUp={handleAuctionEnd}
                onReset={handleAuctionReset}
                productId={product.id}
                hasActiveBids={product.bidCount > 0}
                compact={false}
              />
            </div>

            <div className="text-sm text-gray-600">
              <p>Auction ends: {formatDateTime(product.endDate)}</p>
              <p>Total bids: {product.bidCount}</p>
            </div>
          </div>

          {/* Bidding Form */}
          <BidForm
            product={product}
            onBidSubmit={handleBidSubmit}
            isAuthenticated={true} // Mock authentication
            currentUserId={currentUser.id}
            isLoading={false}
          />

          {/* Notification Button */}
          <NotificationButton
            productId={product.id}
            productTitle={product.title}
            isActive={product.isActive}
          />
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
            Bid History ({bids.length})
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
                  <span className="font-medium">{product.condition}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-medium">{product.category}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Seller:</span>
                  <span className="font-medium">{product.seller}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">{product.location}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Auction Duration:</span>
                  <span className="font-medium">{product.auctionDuration} hours</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Auction Started:</span>
                  <span className="font-medium">{formatDateTime(product.startDate)}</span>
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
                <div className="bg-purple-50 p-3 rounded">
                  <p className="font-medium text-purple-800">🔄 Real-time bidding with WebSocket</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <BidHistory
            productId={product.id}
            bids={bids}
            isLoading={false}
            maxItems={20}
            showLoadMore={false}
          />
        )}
      </div>
    </div>
  );
}