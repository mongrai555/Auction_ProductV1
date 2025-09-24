// Mock data for auction products
export interface Product {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  startPrice: number;
  currentPrice: number;
  startDate: string;
  endDate: string;
  condition: string;
  seller: string;
  location: string;
  category: string;
  auctionDuration: number; // in hours (1, 2, or 24)
  bidCount: number;
  hasWinner: boolean;
  winnerId?: string;
  isActive: boolean;
}

export interface Bid {
  id: string;
  productId: string;
  bidder: string;
  bidderId: string;
  amount: number;
  time: string;
}

// User auction participation history with detailed winning information
export interface UserAuctionHistory {
  id: string;
  userId: string;
  productId: string;
  product: Product;
  participationDate: string; // When user first bid on this auction
  firstBidDate: string;
  lastBidDate: string;
  totalBidsPlaced: number;
  highestBidAmount: number;
  status: 'active' | 'won' | 'lost' | 'expired';
  // Winning details
  winningDetails?: {
    wonDate: string; // Exact date and time of winning
    finalPrice: number; // Final winning price
    paymentDeadline: string; // When payment must be completed
    isPaymentCompleted: boolean;
    paymentDate?: string;
  };
  // Losing details  
  losingDetails?: {
    endDate: string;
    finalPrice: number; // Price it sold for
    winnerName: string; // Who won instead
  };
}

// User profile with auction statistics
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  totalAuctionsParticipated: number;
  totalBidsPlaced: number;
  auctionsWon: number;
  auctionsLost: number;
  activeAuctions: number;
  totalSpent: number;
  averageBidAmount: number;
}

// Generate auction products with different durations
export const generateMockProducts = (): Product[] => {
  const categories = ['Electronics', 'Watches', 'Art', 'Jewelry', 'Cars', 'Antiques'];
  const durations = [1, 2, 24]; // hours
  const now = new Date();
  
  const products: Product[] = [];
  
  for (let i = 1; i <= 30; i++) {
    const duration = durations[Math.floor(Math.random() * durations.length)];
    const startTime = new Date(now.getTime() - Math.random() * 24 * 60 * 60 * 1000);
    const endTime = new Date(startTime.getTime() + duration * 60 * 60 * 1000);
    
    products.push({
      id: i.toString(),
      title: `Premium Item ${i}`,
      description: `This is a high-quality premium item #${i} in excellent condition. Perfect for collectors and enthusiasts.`,
      imageUrl: `/placeholder-${i}.jpg`,
      startPrice: Math.floor(Math.random() * 5000) + 1000,
      currentPrice: Math.floor(Math.random() * 10000) + 2000,
      startDate: startTime.toISOString(),
      endDate: endTime.toISOString(),
      condition: ['New', 'Like New', 'Excellent', 'Good'][Math.floor(Math.random() * 4)],
      seller: `Seller ${Math.floor(Math.random() * 10) + 1}`,
      location: ['Bangkok', 'Chiang Mai', 'Phuket', 'Pattaya'][Math.floor(Math.random() * 4)],
      category: categories[Math.floor(Math.random() * categories.length)],
      auctionDuration: duration,
      bidCount: Math.floor(Math.random() * 20) + 1,
      hasWinner: false,
      isActive: endTime > now,
    });
  }
  
  return products;
};

// Generate mock bid history for a product
export const generateMockBids = (productId: string, count: number = 10): Bid[] => {
  const bids: Bid[] = [];
  const now = new Date();
  
  for (let i = 0; i < count; i++) {
    const bidTime = new Date(now.getTime() - (count - i) * 15 * 60 * 1000); // 15 minutes apart
    bids.push({
      id: `bid_${productId}_${i + 1}`,
      productId,
      bidder: `User***${Math.floor(Math.random() * 999) + 100}`,
      bidderId: `user_${Math.floor(Math.random() * 1000) + 1}`,
      amount: 2000 + (i * 500) + Math.floor(Math.random() * 500),
      time: bidTime.toISOString(),
    });
  }
  
  return bids.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
};

// Mock data instances
export const mockProducts = generateMockProducts();
export const mockBidsMap = new Map<string, Bid[]>();

// Generate bids for each product
mockProducts.forEach(product => {
  mockBidsMap.set(product.id, generateMockBids(product.id, Math.floor(Math.random() * 15) + 5));
});

// Helper functions
export const getProductById = (id: string): Product | undefined => {
  return mockProducts.find(product => product.id === id);
};

export const getBidsForProduct = (productId: string): Bid[] => {
  return mockBidsMap.get(productId) || [];
};

export const addBidToProduct = (productId: string, bid: Bid): void => {
  const existingBids = mockBidsMap.get(productId) || [];
  mockBidsMap.set(productId, [bid, ...existingBids]);
  
  // Update product current price
  const product = getProductById(productId);
  if (product) {
    product.currentPrice = bid.amount;
    product.bidCount += 1;
  }
};

export const resetAuction = (productId: string): void => {
  const product = getProductById(productId);
  if (product) {
    const now = new Date();
    product.startDate = now.toISOString();
    product.endDate = new Date(now.getTime() + product.auctionDuration * 60 * 60 * 1000).toISOString();
    product.currentPrice = product.startPrice;
    product.bidCount = 0;
    product.hasWinner = false;
    product.winnerId = undefined;
    product.isActive = true;
    
    // Clear bid history
    mockBidsMap.set(productId, []);
  }
};

export const setAuctionWinner = (productId: string, winnerId: string): void => {
  const product = getProductById(productId);
  if (product) {
    product.hasWinner = true;
    product.winnerId = winnerId;
    product.isActive = false;
  }
};

// Mock user data with detailed statistics
export const mockUser: UserProfile = {
  id: 'user_123',
  name: 'User***123',
  email: 'user123@example.com',
  joinDate: '2024-01-01T00:00:00Z',
  totalAuctionsParticipated: 0,
  totalBidsPlaced: 0,
  auctionsWon: 0,
  auctionsLost: 0,
  activeAuctions: 0,
  totalSpent: 0,
  averageBidAmount: 0
};

// Generate detailed user auction history
export const generateUserAuctionHistory = (userId: string): UserAuctionHistory[] => {
  const history: UserAuctionHistory[] = [];
  const now = new Date();
  
  // User participated in 18 auctions over the past 30 days
  const participatedProducts = mockProducts.slice(0, 18);
  
  participatedProducts.forEach((product, index) => {
    // Generate realistic participation timeline
    const participationDaysAgo = Math.floor(Math.random() * 30) + 1;
    const participationDate = new Date(now.getTime() - participationDaysAgo * 24 * 60 * 60 * 1000);
    const firstBidDate = new Date(participationDate.getTime() + Math.random() * 2 * 60 * 60 * 1000); // Within 2 hours of participation
    
    // Generate bid activity
    const totalBids = Math.floor(Math.random() * 8) + 1; // 1-8 bids per auction
    const baseAmount = product.startPrice + 500;
    const highestBidAmount = baseAmount + (totalBids * 300) + Math.floor(Math.random() * 1000);
    
    // Calculate last bid date
    const bidSpreadHours = Math.min(24, Math.floor(Math.random() * 48));
    const lastBidDate = new Date(firstBidDate.getTime() + bidSpreadHours * 60 * 60 * 1000);
    
    // Determine auction outcome
    let status: 'active' | 'won' | 'lost' | 'expired';
    let winningDetails: UserAuctionHistory['winningDetails'];
    let losingDetails: UserAuctionHistory['losingDetails'];
    
    if (product.isActive) {
      status = 'active';
    } else {
      // For completed auctions, determine if user won or lost
      const wonChance = 0.25; // 25% chance of winning
      const didWin = Math.random() < wonChance;
      
      if (didWin) {
        status = 'won';
        const wonDate = new Date(product.endDate);
        winningDetails = {
          wonDate: wonDate.toISOString(),
          finalPrice: highestBidAmount,
          paymentDeadline: new Date(wonDate.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          isPaymentCompleted: Math.random() < 0.8, // 80% have completed payment
          paymentDate: Math.random() < 0.8 ? new Date(wonDate.getTime() + Math.random() * 5 * 24 * 60 * 60 * 1000).toISOString() : undefined
        };
        
        // Update product to reflect user won
        product.winnerId = userId;
        product.hasWinner = true;
        product.currentPrice = highestBidAmount;
      } else {
        status = product.hasWinner ? 'lost' : 'expired';
        if (product.hasWinner) {
          losingDetails = {
            endDate: product.endDate,
            finalPrice: product.currentPrice,
            winnerName: `User***${Math.floor(Math.random() * 900) + 100}`
          };
        }
      }
    }
    
    history.push({
      id: `history_${product.id}_${userId}`,
      userId,
      productId: product.id,
      product: { ...product },
      participationDate: participationDate.toISOString(),
      firstBidDate: firstBidDate.toISOString(),
      lastBidDate: lastBidDate.toISOString(),
      totalBidsPlaced: totalBids,
      highestBidAmount,
      status,
      winningDetails,
      losingDetails
    });
  });
  
  // Sort by participation date (newest first)
  return history.sort((a, b) => new Date(b.participationDate).getTime() - new Date(a.participationDate).getTime());
};

// Generate and store user auction history
export const mockUserAuctionHistory = generateUserAuctionHistory(mockUser.id);

// Update user statistics
mockUser.totalAuctionsParticipated = mockUserAuctionHistory.length;
mockUser.totalBidsPlaced = mockUserAuctionHistory.reduce((sum, h) => sum + h.totalBidsPlaced, 0);
mockUser.auctionsWon = mockUserAuctionHistory.filter(h => h.status === 'won').length;
mockUser.auctionsLost = mockUserAuctionHistory.filter(h => h.status === 'lost').length;
mockUser.activeAuctions = mockUserAuctionHistory.filter(h => h.status === 'active').length;
mockUser.totalSpent = mockUserAuctionHistory
  .filter(h => h.status === 'won' && h.winningDetails?.isPaymentCompleted)
  .reduce((sum, h) => sum + (h.winningDetails?.finalPrice || 0), 0);
mockUser.averageBidAmount = mockUser.totalBidsPlaced > 0 
  ? mockUserAuctionHistory.reduce((sum, h) => sum + h.highestBidAmount, 0) / mockUser.totalAuctionsParticipated
  : 0;

// Helper functions for auction history management
export const getUserAuctionHistory = (userId: string, status?: string): UserAuctionHistory[] => {
  let history = mockUserAuctionHistory.filter(h => h.userId === userId);
  
  if (status) {
    history = history.filter(h => h.status === status);
  }
  
  return history;
};

export const getAuctionHistoryById = (historyId: string): UserAuctionHistory | undefined => {
  return mockUserAuctionHistory.find(h => h.id === historyId);
};

export const updateAuctionHistoryStatus = (userId: string, productId: string, newStatus: 'active' | 'won' | 'lost' | 'expired'): void => {
  const historyItem = mockUserAuctionHistory.find(h => h.userId === userId && h.productId === productId);
  if (historyItem) {
    historyItem.status = newStatus;
    
    const now = new Date();
    
    if (newStatus === 'won') {
      historyItem.winningDetails = {
        wonDate: now.toISOString(),
        finalPrice: historyItem.product.currentPrice,
        paymentDeadline: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        isPaymentCompleted: false
      };
      historyItem.losingDetails = undefined;
    } else if (newStatus === 'lost') {
      historyItem.losingDetails = {
        endDate: now.toISOString(),
        finalPrice: historyItem.product.currentPrice,
        winnerName: `User***${Math.floor(Math.random() * 900) + 100}`
      };
      historyItem.winningDetails = undefined;
    }
  }
};

export const markPaymentCompleted = (userId: string, productId: string): void => {
  const historyItem = mockUserAuctionHistory.find(h => h.userId === userId && h.productId === productId);
  if (historyItem && historyItem.winningDetails) {
    historyItem.winningDetails.isPaymentCompleted = true;
    historyItem.winningDetails.paymentDate = new Date().toISOString();
  }
};

// Filtered getters
export const getActiveAuctions = (userId: string): UserAuctionHistory[] => {
  return getUserAuctionHistory(userId, 'active');
};

export const getWonAuctions = (userId: string): UserAuctionHistory[] => {
  return getUserAuctionHistory(userId, 'won');
};

export const getLostAuctions = (userId: string): UserAuctionHistory[] => {
  return getUserAuctionHistory(userId, 'lost');
};

export const getPendingPayments = (userId: string): UserAuctionHistory[] => {
  return mockUserAuctionHistory.filter(h => 
    h.userId === userId && 
    h.status === 'won' && 
    h.winningDetails && 
    !h.winningDetails.isPaymentCompleted
  );
};

export const getCompletedPayments = (userId: string): UserAuctionHistory[] => {
  return mockUserAuctionHistory.filter(h => 
    h.userId === userId && 
    h.status === 'won' && 
    h.winningDetails && 
    h.winningDetails.isPaymentCompleted
  );
};