// API routes for handling bids
import { NextRequest, NextResponse } from 'next/server';
import { 
  mockProducts, 
  mockBidsMap, 
  getBidsForProduct, 
  addBidToProduct,
  getProductById,
  Bid 
} from '../../../lib/mockData';

// GET /api/bids - Get all bids or bids for a specific product
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');

    if (productId) {
      // Get bids for specific product
      const product = getProductById(productId);
      if (!product) {
        return NextResponse.json(
          { error: 'Product not found' },
          { status: 404 }
        );
      }

      const bids = getBidsForProduct(productId);
      const paginatedBids = bids.slice(offset, offset + limit);
      
      return NextResponse.json({
        success: true,
        data: {
          bids: paginatedBids,
          total: bids.length,
          hasMore: offset + limit < bids.length,
          product: {
            id: product.id,
            title: product.title,
            currentPrice: product.currentPrice,
            bidCount: product.bidCount,
            isActive: product.isActive,
            endDate: product.endDate
          }
        }
      });
    } else {
      // Get recent bids across all products
      const allBids: Bid[] = [];
      for (const [productId, bids] of mockBidsMap.entries()) {
        allBids.push(...bids.map(bid => ({ ...bid, productId })));
      }
      
      // Sort by time (newest first)
      allBids.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
      
      const paginatedBids = allBids.slice(offset, offset + limit);
      
      return NextResponse.json({
        success: true,
        data: {
          bids: paginatedBids,
          total: allBids.length,
          hasMore: offset + limit < allBids.length
        }
      });
    }
  } catch (error) {
    console.error('Error fetching bids:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/bids - Place a new bid
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { productId, amount, userId, bidderName } = body;

    // Validate required fields
    if (!productId || !amount || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields: productId, amount, userId' },
        { status: 400 }
      );
    }

    // Validate product exists
    const product = getProductById(productId);
    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    // Check if auction is still active
    if (!product.isActive) {
      return NextResponse.json(
        { error: 'Auction has ended' },
        { status: 400 }
      );
    }

    // Check if auction time has expired
    const now = new Date();
    const endTime = new Date(product.endDate);
    if (now >= endTime) {
      return NextResponse.json(
        { error: 'Auction time has expired' },
        { status: 400 }
      );
    }

    // Validate bid amount
    const numericAmount = parseFloat(amount.toString());
    const minimumBid = product.currentPrice + 100; // Minimum increment of 100
    
    if (isNaN(numericAmount) || numericAmount < minimumBid) {
      return NextResponse.json(
        { 
          error: `Bid amount must be at least ${minimumBid.toLocaleString('th-TH', {
            style: 'currency',
            currency: 'THB'
          })}` 
        },
        { status: 400 }
      );
    }

    // Create new bid
    const newBid: Bid = {
      id: `bid_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      productId,
      bidder: bidderName || `User***${userId.slice(-3)}`,
      bidderId: userId,
      amount: numericAmount,
      time: new Date().toISOString()
    };

    // Add bid to product
    addBidToProduct(productId, newBid);

    // Get updated product and bids
    const updatedProduct = getProductById(productId);
    const updatedBids = getBidsForProduct(productId);

    // In a real application, you would broadcast this via WebSocket
    // For now, we'll just return the success response
    
    return NextResponse.json({
      success: true,
      message: 'Bid placed successfully',
      data: {
        bid: newBid,
        product: {
          id: updatedProduct!.id,
          title: updatedProduct!.title,
          currentPrice: updatedProduct!.currentPrice,
          bidCount: updatedProduct!.bidCount,
          isActive: updatedProduct!.isActive,
          endDate: updatedProduct!.endDate
        },
        isHighestBid: true // In this mock, each new bid is the highest
      }
    }, { status: 201 });
    
  } catch (error) {
    console.error('Error placing bid:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}