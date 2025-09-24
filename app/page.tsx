import { mockProducts, resetAuction, setAuctionWinner, Product } from '../lib/mockData';
import CountdownTimer from '../components/CountdownTimer';

export default function Home() {
  const { t } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const productsPerPage = 12;

  useEffect(() => {
    // Initialize products
    setProducts(mockProducts);
  }, []);

  const handleAuctionEnd = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product && product.bidCount > 0) {
      // Someone won the auction
      setAuctionWinner(productId, 'winner_123');
      setProducts(prev => 
        prev.map(p => 
          p.id === productId 
            ? { ...p, hasWinner: true, isActive: false }
            : p
        )
      );
      // Redirect to payment page (simulate)
      // Alert notification removed
    } else {
      // No bids, reset auction
      handleAuctionReset(productId);
    }
  };

  const handleAuctionReset = (productId: string) => {
    resetAuction(productId);
    setProducts(prev => 
      prev.map(p => {
        if (p.id === productId) {
          const now = new Date();
          return {
            ...p,
            startDate: now.toISOString(),
            endDate: new Date(now.getTime() + p.auctionDuration * 60 * 60 * 1000).toISOString(),
            currentPrice: p.startPrice,
            bidCount: 0,
            hasWinner: false,
            winnerId: undefined,
            isActive: true
          };
        }
        return p;
      })
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB'
    }).format(amount);
  };

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
  
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);
  
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const displayedProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

>>>>>>> feature/history
'use client';
import Link from "next/link";
import { useLanguage } from "../lib/language";
import { useState, useEffect } from 'react';
import { auth, User } from '../lib/auth';
import { mockProducts, resetAuction, setAuctionWinner, Product } from '../lib/mockData';
import CountdownTimer from '../components/CountdownTimer';

export default function Home() {
  const { t } = useLanguage();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const productsPerPage = 12;

  useEffect(() => {
    checkAuthStatus();
    setProducts(mockProducts);
    
    // Listen for auth state changes
    const handleAuthStateChange = () => {
      checkAuthStatus();
    };
    
    window.addEventListener('authStateChanged', handleAuthStateChange);
    
    return () => {
      window.removeEventListener('authStateChanged', handleAuthStateChange);
    };
  }, []);

  const checkAuthStatus = async () => {
    setIsLoading(true);
    try {
      if (auth.isAuthenticated()) {
        const userData = await auth.getUser();
        setUser(userData);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getUserDisplayName = (user: User) => {
    return user.name || user.username || user.email?.split('@')[0] || 'ผู้ใช้';
  };

  const handleAuctionEnd = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product && product.bidCount > 0) {
      // Someone won the auction
      setAuctionWinner(productId, 'winner_123');
      setProducts(prev => 
        prev.map(p => 
          p.id === productId 
            ? { ...p, hasWinner: true, isActive: false }
            : p
        )
      );
      // Redirect to payment page (simulate)
      // Alert notification removed
    } else {
      // No bids, reset auction
      handleAuctionReset(productId);
    }
  };

  const handleAuctionReset = (productId: string) => {
    resetAuction(productId);
    setProducts(prev => 
      prev.map(p => {
        if (p.id === productId) {
          const now = new Date();
          return {
            ...p,
            startDate: now.toISOString(),
            endDate: new Date(now.getTime() + p.auctionDuration * 60 * 60 * 1000).toISOString(),
            currentPrice: p.startPrice,
            bidCount: 0,
            hasWinner: false,
            winnerId: undefined,
            isActive: true
          };
        }
        return p;
      })
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB'
    }).format(amount);
  };

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
  
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);
  
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const displayedProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);
=======
import { mockProducts, resetAuction, setAuctionWinner, Product } from '../lib/mockData';
import CountdownTimer from '../components/CountdownTimer';

export default function Home() {
  const { t } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const productsPerPage = 12;

  useEffect(() => {
    // Initialize products
    setProducts(mockProducts);
  }, []);

  const handleAuctionEnd = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product && product.bidCount > 0) {
      // Someone won the auction
      setAuctionWinner(productId, 'winner_123');
      setProducts(prev => 
        prev.map(p => 
          p.id === productId 
            ? { ...p, hasWinner: true, isActive: false }
            : p
        )
      );
      // Redirect to payment page (simulate)
      // Alert notification removed
    } else {
      // No bids, reset auction
      handleAuctionReset(productId);
    }
  };

  const handleAuctionReset = (productId: string) => {
    resetAuction(productId);
    setProducts(prev => 
      prev.map(p => {
        if (p.id === productId) {
          const now = new Date();
          return {
            ...p,
            startDate: now.toISOString(),
            endDate: new Date(now.getTime() + p.auctionDuration * 60 * 60 * 1000).toISOString(),
            currentPrice: p.startPrice,
            bidCount: 0,
            hasWinner: false,
            winnerId: undefined,
            isActive: true
          };
        }
        return p;
      })
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB'
    }).format(amount);
  };

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
  
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);
  
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const displayedProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

>>>>>>> feature/history
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
              {t('home.welcome')}
              <span className="block text-yellow-300">{t('home.platform')}</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 text-blue-100 leading-relaxed">
              {t('home.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="#auctions" 
                className="w-full sm:w-auto bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center shadow-lg"
              >
                View Live Auctions
              </a>
              <Link 
                href="/auth/register" 
                className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors text-center"
              >
                {t('home.join')}
              </Link>
            </div>
>>>>>>> feature/history
        <div className="relative container mx-auto px-4 py-12 sm:py-16 lg:py-20">
          <div className="text-center max-w-4xl mx-auto">
            {!isLoading && user ? (
              /* Authenticated User Welcome */
              <>
                <div className="mb-6">
                  <div className="flex justify-center mb-4">
                    {user.profileImage ? (
                      <img
                        src={user.profileImage}
                        alt="Profile"
                        className="w-20 h-20 rounded-full border-4 border-white shadow-lg"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-white bg-opacity-20 flex items-center justify-center border-4 border-white shadow-lg">
                        <span className="text-2xl font-bold text-white">
                          {getUserDisplayName(user).charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
                    ยินดีต้อนรับ, {getUserDisplayName(user)}!
                    <span className="block text-yellow-300 mt-2">สู่แพลตฟอร์มประมูล</span>
                  </h1>
                  <p className="text-lg sm:text-xl mb-6 text-blue-100 leading-relaxed">
                    เริ่มต้นประมูลสินค้าที่คุณสนใจ หรือขายสินค้าของคุณเอง
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a 
                    href="#auctions" 
                    className="w-full sm:w-auto bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center shadow-lg"
                  >
                    ดูประมูลสด
                  </a>
                  <Link 
                    href="/my-auctions" 
                    className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors text-center"
                  >
                    การประมูลของฉัน
                  </Link>
                </div>
              </>
            ) : (
              /* Guest User Welcome */
              <>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
                  {t('home.welcome')}
                  <span className="block text-yellow-300">{t('home.platform')}</span>
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 text-blue-100 leading-relaxed">
                  {t('home.subtitle')}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a 
                    href="#auctions" 
                    className="w-full sm:w-auto bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center shadow-lg"
                  >
                    View Live Auctions
                  </a>
                  <Link 
                    href="/auth/register" 
                    className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors text-center"
                  >
                    {t('home.join')}
                  </Link>
                </div>
              </>
            )}
=======
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
              {t('home.welcome')}
              <span className="block text-yellow-300">{t('home.platform')}</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 text-blue-100 leading-relaxed">
              {t('home.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="#auctions" 
                className="w-full sm:w-auto bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center shadow-lg"
              >
                View Live Auctions
              </a>
              <Link 
                href="/auth/register" 
                className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors text-center"
              >
                {t('home.join')}
              </Link>
            </div>
>>>>>>> feature/history
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 sm:py-12">
        {/* Live Auctions Section */}
        <section id="auctions" className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              🔥 Live Auctions - {filteredProducts.length} Items
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Browse our exciting collection of auction items. Bid now and win amazing products!
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {displayedProducts.map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                {/* Product Image */}
                <div className="relative bg-gray-200 h-48 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <div className="text-2xl mb-1">📷</div>
                    <p className="text-xs">Product Image</p>
                  </div>
                  {/* Auction Status Badge */}
                  <div className="absolute top-2 right-2">
                    {product.hasWinner ? (
                      <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                        🏆 Won
                      </span>
                    ) : product.isActive ? (
                      <span className="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-medium animate-pulse">
                        🔴 LIVE
                      </span>
                    ) : (
                      <span className="bg-gray-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                        ⏰ Ended
                      </span>
                    )}
                  </div>
                  {/* Duration Badge */}
                  <div className="absolute top-2 left-2">
                    <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                      {product.auctionDuration}h
                    </span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
                    {product.title}
                  </h3>
                  
                  <div className="space-y-2 mb-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Current Bid:</span>
                      <span className="font-bold text-blue-600">
                        {formatCurrency(product.currentPrice)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Bids:</span>
                      <span className="font-medium">{product.bidCount}</span>
                    </div>
                  </div>

                  {/* Countdown Timer */}
                  <div className="mb-3">
                    <CountdownTimer
                      endDate={product.endDate}
                      onTimeUp={() => handleAuctionEnd(product.id)}
                      onReset={() => handleAuctionReset(product.id)}
                      productId={product.id}
                      hasActiveBids={product.bidCount > 0}
                      compact={true}
                    />
                  </div>

                  {/* Action Button */}
                  <Link
                    href={`/product/${product.id}`}
                    className={`block w-full text-center py-2 rounded-lg font-medium transition-colors ${
                      product.hasWinner
                        ? 'bg-green-100 text-green-800 cursor-default'
                        : product.isActive
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-600 cursor-default'
                    }`}
                  >
                    {product.hasWinner
                      ? '🎉 Auction Won!'
                      : product.isActive
                      ? '🔥 Bid Now'
                      : '⏰ Auction Ended'
                    }
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors"
              >
                Previous
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    currentPage === page
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {page}
                </button>
              ))}
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </section>
        {/* Features Section */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 text-gray-800">
            {t('home.why_choose')}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛍️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center text-gray-800">{t('feature.browse.title')}</h3>
              <p className="text-gray-600 mb-4 text-center leading-relaxed">
                {t('feature.browse.desc')}
              </p>
              <div className="text-center">
                <Link 
                  href="/product/1" 
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
                >
                  {t('common.view')} →
                </Link>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center text-gray-800">{t('feature.bid.title')}</h3>
              <p className="text-gray-600 mb-4 text-center leading-relaxed">
                {t('feature.bid.desc')}
              </p>
              <div className="text-center">
                <Link 
                  href="/auth/login" 
                  className="inline-flex items-center text-green-600 hover:text-green-800 font-medium transition-colors"
                >
                  {t('nav.login')} →
                </Link>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 sm:col-span-2 lg:col-span-1">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center text-gray-800">{t('feature.track.title')}</h3>
              <p className="text-gray-600 mb-4 text-center leading-relaxed">
                {t('feature.track.desc')}
              </p>
              <div className="text-center">
                <Link 
                  href="/history" 
                  className="inline-flex items-center text-purple-600 hover:text-purple-800 font-medium transition-colors"
                >
                  {t('common.view')} →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Access Section */}
        <section className="bg-gray-50 p-6 sm:p-8 rounded-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-gray-800">
            {t('quick.access')}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {!isLoading && user ? (
              /* Authenticated User Quick Access */
              <>
                <Link 
                  href="/product/1" 
                  className="group bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 sm:p-6 rounded-xl text-center hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">🛍️</div>
                  <div className="font-semibold text-sm sm:text-base">ดูสินค้า</div>
                </Link>
                
                <Link 
                  href="/my-auctions" 
                  className="group bg-gradient-to-br from-green-500 to-green-600 text-white p-4 sm:p-6 rounded-xl text-center hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">🏷️</div>
                  <div className="font-semibold text-sm sm:text-base">การประมูลของฉัน</div>
                </Link>
                
                <Link 
                  href="/history" 
                  className="group bg-gradient-to-br from-purple-500 to-purple-600 text-white p-4 sm:p-6 rounded-xl text-center hover:from-purple-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">📊</div>
                  <div className="font-semibold text-sm sm:text-base">ประวัติการประมูล</div>
                </Link>
                
                <Link 
                  href="/profile" 
                  className="group bg-gradient-to-br from-orange-500 to-orange-600 text-white p-4 sm:p-6 rounded-xl text-center hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">👤</div>
                  <div className="font-semibold text-sm sm:text-base">โปรไฟล์</div>
                </Link>
              </>
            ) : (
              /* Guest User Quick Access */
              <>
                <Link 
                  href="/auth/login" 
                  className="group bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 sm:p-6 rounded-xl text-center hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">🔐</div>
                  <div className="font-semibold text-sm sm:text-base">{t('nav.login')}</div>
                </Link>
                
                <Link 
                  href="/auth/register" 
                  className="group bg-gradient-to-br from-green-500 to-green-600 text-white p-4 sm:p-6 rounded-xl text-center hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">📝</div>
                  <div className="font-semibold text-sm sm:text-base">{t('nav.register')}</div>
                </Link>
                
                <Link 
                  href="/payment" 
                  className="group bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-4 sm:p-6 rounded-xl text-center hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">💳</div>
                  <div className="font-semibold text-sm sm:text-base">Payment</div>
                </Link>
                
                <Link 
                  href="/admin" 
                  className="group bg-gradient-to-br from-red-500 to-red-600 text-white p-4 sm:p-6 rounded-xl text-center hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">⚙️</div>
                  <div className="font-semibold text-sm sm:text-base">{t('nav.admin')}</div>
                </Link>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
