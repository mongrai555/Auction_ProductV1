// Admin product management page with approval/rejection
'use client';
import { useState } from 'react';
import Link from 'next/link';

// Mock product data
const mockProducts = [
  {
    id: 1,
    title: 'Vintage Rolex Watch',
    seller: 'john_collector',
    category: 'Watches',
    startPrice: 50000,
    status: 'pending',
    submittedDate: '2024-01-20T10:30:00Z',
    description: 'A beautiful vintage Rolex from 1960s in excellent condition.',
    condition: 'Excellent',
    images: ['image1.jpg', 'image2.jpg'],
    reviewNotes: ''
  },
  {
    id: 2,
    title: 'Antique Vase',
    seller: 'mary_antiques',
    category: 'Antiques',
    startPrice: 15000,
    status: 'approved',
    submittedDate: '2024-01-19T14:15:00Z',
    description: 'Ming dynasty ceramic vase with intricate patterns.',
    condition: 'Good',
    images: ['vase1.jpg'],
    reviewNotes: 'Verified authenticity. Approved for auction.'
  },
  {
    id: 3,
    title: 'Classic Guitar',
    seller: 'music_lover',
    category: 'Music',
    startPrice: 25000,
    status: 'rejected',
    submittedDate: '2024-01-18T09:20:00Z',
    description: 'Vintage acoustic guitar with original case.',
    condition: 'Fair',
    images: ['guitar1.jpg'],
    reviewNotes: 'Insufficient documentation of authenticity. Please provide certificate.'
  },
  {
    id: 4,
    title: 'Diamond Ring',
    seller: 'luxury_items',
    category: 'Jewelry',
    startPrice: 100000,
    status: 'pending',
    submittedDate: '2024-01-20T16:45:00Z',
    description: '2 carat diamond engagement ring with certification.',
    condition: 'Excellent',
    images: ['ring1.jpg', 'ring2.jpg', 'certificate.jpg'],
    reviewNotes: ''
  }
];

export default function AdminProductsPage() {
  const [products, setProducts] = useState(mockProducts);
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [reviewNotes, setReviewNotes] = useState('');

  const handleProductAction = (productId, action, notes = '') => {
    setProducts(prevProducts =>
      prevProducts.map(product => {
        if (product.id === productId) {
          return {
            ...product,
            status: action,
            reviewNotes: notes,
            reviewDate: new Date().toISOString()
          };
        }
        return product;
      })
    );
    setShowModal(false);
    setSelectedProduct(null);
    setReviewNotes('');
  };

  const openReviewModal = (product) => {
    setSelectedProduct(product);
    setReviewNotes(product.reviewNotes || '');
    setShowModal(true);
  };

  const filteredProducts = products.filter(product => {
    return filterStatus === 'all' || product.status === filterStatus;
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
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'active': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return '⏳';
      case 'approved': return '✅';
      case 'rejected': return '❌';
      case 'active': return '🔴';
      default: return '❓';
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
                <span>Product Management</span>
              </nav>
              <h1 className="text-2xl font-bold text-gray-900">Product Management</h1>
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
        {/* Status Filter */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Products</option>
                <option value="pending">Pending Review</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="active">Active Auctions</option>
              </select>
            </div>
            <div className="flex-1"></div>
            <div className="flex space-x-4 text-sm">
              <div className="flex items-center">
                <span className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></span>
                Pending: {products.filter(p => p.status === 'pending').length}
              </div>
              <div className="flex items-center">
                <span className="w-3 h-3 bg-green-400 rounded-full mr-2"></span>
                Approved: {products.filter(p => p.status === 'approved').length}
              </div>
              <div className="flex items-center">
                <span className="w-3 h-3 bg-red-400 rounded-full mr-2"></span>
                Rejected: {products.filter(p => p.status === 'rejected').length}
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm border overflow-hidden">
              {/* Product Image Placeholder */}
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <div className="text-3xl mb-2">📷</div>
                  <p className="text-sm">Product Image</p>
                  <p className="text-xs">{product.images.length} image(s)</p>
                </div>
              </div>

              <div className="p-4">
                {/* Status Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}>
                    {getStatusIcon(product.status)} {product.status}
                  </span>
                  <span className="text-xs text-gray-500">{product.category}</span>
                </div>

                {/* Product Info */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.title}</h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Seller:</span>
                    <span className="font-medium">{product.seller}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Starting Price:</span>
                    <span className="font-medium text-green-600">{formatCurrency(product.startPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Condition:</span>
                    <span className="font-medium">{product.condition}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Submitted:</span>
                    <span className="text-xs">{formatDate(product.submittedDate)}</span>
                  </div>
                </div>

                {/* Review Notes */}
                {product.reviewNotes && (
                  <div className="mt-3 p-2 bg-gray-50 rounded text-xs">
                    <span className="font-medium">Notes: </span>
                    {product.reviewNotes}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="mt-4 flex space-x-2">
                  <button
                    onClick={() => openReviewModal(product)}
                    className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
                  >
                    Review
                  </button>
                  
                  {product.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleProductAction(product.id, 'approved', 'Quick approval')}
                        className="bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700 transition-colors"
                      >
                        ✓
                      </button>
                      <button
                        onClick={() => handleProductAction(product.id, 'rejected', 'Quick rejection')}
                        className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition-colors"
                      >
                        ✗
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500">No products found for the selected filter.</div>
          </div>
        )}
      </div>

      {/* Review Modal */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold">Review Product: {selectedProduct.title}</h3>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Product Details</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="text-gray-600">Seller:</span> {selectedProduct.seller}</div>
                    <div><span className="text-gray-600">Category:</span> {selectedProduct.category}</div>
                    <div><span className="text-gray-600">Condition:</span> {selectedProduct.condition}</div>
                    <div><span className="text-gray-600">Start Price:</span> {formatCurrency(selectedProduct.startPrice)}</div>
                    <div><span className="text-gray-600">Images:</span> {selectedProduct.images.length} uploaded</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-sm text-gray-600">{selectedProduct.description}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Review Notes
                </label>
                <textarea
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Add review notes or feedback..."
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
                onClick={() => handleProductAction(selectedProduct.id, 'rejected', reviewNotes)}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Reject
              </button>
              <button
                onClick={() => handleProductAction(selectedProduct.id, 'approved', reviewNotes)}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}