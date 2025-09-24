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