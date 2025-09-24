// Admin dashboard page
'use client';
import { useState } from 'react';
import Link from 'next/link';

// Mock data for admin dashboard
const mockStats = {
  totalUsers: 1247,
  activeAuctions: 23,
  pendingProducts: 8,
  totalRevenue: 2450000,
  pendingPayments: 12,
  completedAuctions: 156
};

const mockRecentActivities = [
  { id: 1, type: 'user_register', message: 'New user registered: user***123', time: '5 minutes ago' },
  { id: 2, type: 'product_submitted', message: 'Product submitted for approval: Vintage Camera', time: '15 minutes ago' },
  { id: 3, type: 'auction_ended', message: 'Auction ended: Rolex Watch - Winner: bidder***456', time: '1 hour ago' },
  { id: 4, type: 'payment_received', message: 'Payment verified for auction #1234', time: '2 hours ago' },
  { id: 5, type: 'user_banned', message: 'User suspended: violator***789', time: '3 hours ago' }
];

const mockPendingActions = [
  { id: 1, type: 'product_approval', message: 'Vintage Guitar needs approval', priority: 'high' },
  { id: 2, type: 'payment_verification', message: '3 payments pending verification', priority: 'medium' },
  { id: 3, type: 'user_report', message: '2 user reports to review', priority: 'low' },
  { id: 4, type: 'product_approval', message: 'Antique Vase needs approval', priority: 'high' }
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB'
    }).format(amount);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user_register': return '👤';
      case 'product_submitted': return '📦';
      case 'auction_ended': return '🏆';
      case 'payment_received': return '💰';
      case 'user_banned': return '🚫';
      default: return '📋';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Manage your auction platform</p>
            </div>
            <div className="mt-4 sm:mt-0">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>Last updated: {new Date().toLocaleString('th-TH')}</span>
                <button className="text-blue-600 hover:text-blue-800">
                  🔄 Refresh
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Navigation Tabs */}
        <div className="mb-6">
          <nav className="flex space-x-1 bg-white p-1 rounded-lg shadow-sm">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'overview'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              📊 Overview
            </button>
            <Link 
              href="/admin/users"
              className="px-4 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              👥 Users
            </Link>
            <Link 
              href="/admin/products"
              className="px-4 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              📦 Products
            </Link>
            <Link 
              href="/admin/payments"
              className="px-4 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              💳 Payments
            </Link>
            <Link 
              href="/admin/reports"
              className="px-4 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              📈 Reports
            </Link>
          </nav>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{mockStats.totalUsers.toLocaleString()}</p>
              </div>
              <div className="text-2xl">👥</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Auctions</p>
                <p className="text-2xl font-bold text-green-600">{mockStats.activeAuctions}</p>
              </div>
              <div className="text-2xl">🏷️</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Products</p>
                <p className="text-2xl font-bold text-orange-600">{mockStats.pendingProducts}</p>
              </div>
              <div className="text-2xl">⏳</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-xl font-bold text-green-600">{formatCurrency(mockStats.totalRevenue)}</p>
              </div>
              <div className="text-2xl">💰</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Payments</p>
                <p className="text-2xl font-bold text-red-600">{mockStats.pendingPayments}</p>
              </div>
              <div className="text-2xl">💳</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-blue-600">{mockStats.completedAuctions}</p>
              </div>
              <div className="text-2xl">✅</div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Activities */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {mockRecentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="text-2xl">{getActivityIcon(activity.type)}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  View All Activities →
                </button>
              </div>
            </div>
          </div>

          {/* Pending Actions */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Pending Actions</h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {mockPendingActions.map((action) => (
                  <div key={action.id} className={`p-3 rounded-lg border ${getPriorityColor(action.priority)}`}>
                    <p className="text-sm font-medium">{action.message}</p>
                    <div className="mt-2 flex justify-between items-center">
                      <span className="text-xs capitalize">{action.priority} priority</span>
                      <button className="text-xs bg-white px-2 py-1 rounded border hover:bg-gray-50">
                        Action
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link 
                href="/admin/users"
                className="flex flex-col items-center p-4 rounded-lg border hover:bg-gray-50 transition-colors"
              >
                <div className="text-3xl mb-2">👥</div>
                <span className="text-sm font-medium">Manage Users</span>
              </Link>
              
              <Link 
                href="/admin/products"
                className="flex flex-col items-center p-4 rounded-lg border hover:bg-gray-50 transition-colors"
              >
                <div className="text-3xl mb-2">📦</div>
                <span className="text-sm font-medium">Review Products</span>
              </Link>
              
              <Link 
                href="/admin/payments"
                className="flex flex-col items-center p-4 rounded-lg border hover:bg-gray-50 transition-colors"
              >
                <div className="text-3xl mb-2">💳</div>
                <span className="text-sm font-medium">Verify Payments</span>
              </Link>
              
              <Link 
                href="/admin/reports"
                className="flex flex-col items-center p-4 rounded-lg border hover:bg-gray-50 transition-colors"
              >
                <div className="text-3xl mb-2">📈</div>
                <span className="text-sm font-medium">View Reports</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}