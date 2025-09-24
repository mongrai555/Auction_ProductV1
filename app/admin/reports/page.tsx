// Admin auction reports page
'use client';
import { useState } from 'react';
import Link from 'next/link';

// Mock reports data
const mockReportsData = {
  overview: {
    totalAuctions: 156,
    activeAuctions: 23,
    completedAuctions: 133,
    totalRevenue: 2450000,
    averageAuctionValue: 18420,
    totalUsers: 1247,
    successRate: 85.3
  },
  monthlyStats: [
    { month: 'Jan 2024', auctions: 45, revenue: 890000, users: 234 },
    { month: 'Dec 2023', auctions: 38, revenue: 720000, users: 198 },
    { month: 'Nov 2023', auctions: 42, revenue: 840000, users: 256 }
  ],
  topCategories: [
    { category: 'Watches', count: 42, revenue: 1250000, percentage: 51.0 },
    { category: 'Jewelry', count: 28, revenue: 680000, percentage: 27.8 },
    { category: 'Antiques', count: 35, revenue: 320000, percentage: 13.1 }
  ],
  recentAuctions: [
    {
      id: 'AUC-156',
      title: 'Vintage Rolex Submariner',
      category: 'Watches',
      startPrice: 80000,
      finalPrice: 125000,
      bids: 23,
      winner: 'collector***123',
      endDate: '2024-01-20T18:00:00Z'
    },
    {
      id: 'AUC-155',
      title: 'Diamond Engagement Ring',
      category: 'Jewelry',
      startPrice: 60000,
      finalPrice: 95000,
      bids: 18,
      winner: 'luxury***456',
      endDate: '2024-01-19T20:00:00Z'
    }
  ]
};

export default function AdminReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('last_30_days');
  const [activeTab, setActiveTab] = useState('overview');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('th-TH');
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
                <span>Auction Reports</span>
              </nav>
              <h1 className="text-2xl font-bold text-gray-900">Auction Reports</h1>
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
        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
            <div className="text-2xl font-bold text-blue-600">{mockReportsData.overview.totalAuctions}</div>
            <div className="text-sm text-gray-600">Total Auctions</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
            <div className="text-2xl font-bold text-green-600">{mockReportsData.overview.activeAuctions}</div>
            <div className="text-sm text-gray-600">Active Now</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
            <div className="text-2xl font-bold text-purple-600">{mockReportsData.overview.completedAuctions}</div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
            <div className="text-lg font-bold text-green-600">{formatCurrency(mockReportsData.overview.totalRevenue)}</div>
            <div className="text-sm text-gray-600">Total Revenue</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
            <div className="text-lg font-bold text-orange-600">{formatCurrency(mockReportsData.overview.averageAuctionValue)}</div>
            <div className="text-sm text-gray-600">Avg. Value</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
            <div className="text-2xl font-bold text-indigo-600">{mockReportsData.overview.totalUsers}</div>
            <div className="text-sm text-gray-600">Total Users</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
            <div className="text-2xl font-bold text-teal-600">{mockReportsData.overview.successRate.toFixed(1)}%</div>
            <div className="text-sm text-gray-600">Success Rate</div>
          </div>
        </div>

        {/* Monthly Performance */}
        <div className="bg-white rounded-lg shadow-sm border mb-8">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Monthly Performance</h3>
          </div>
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 text-sm font-medium text-gray-600">Month</th>
                    <th className="text-right py-2 text-sm font-medium text-gray-600">Auctions</th>
                    <th className="text-right py-2 text-sm font-medium text-gray-600">Revenue</th>
                    <th className="text-right py-2 text-sm font-medium text-gray-600">New Users</th>
                  </tr>
                </thead>
                <tbody>
                  {mockReportsData.monthlyStats.map((stat, index) => (
                    <tr key={index} className="border-b last:border-b-0">
                      <td className="py-3 text-sm font-medium">{stat.month}</td>
                      <td className="py-3 text-sm text-right">{stat.auctions}</td>
                      <td className="py-3 text-sm text-right font-medium text-green-600">
                        {formatCurrency(stat.revenue)}
                      </td>
                      <td className="py-3 text-sm text-right">{stat.users}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Categories Performance */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Performance by Category</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {mockReportsData.topCategories.map((category, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-medium">{category.category}</h4>
                      <p className="text-sm text-gray-600">{category.count} auctions</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">{formatCurrency(category.revenue)}</div>
                    <div className="text-sm text-gray-600">{category.percentage.toFixed(1)}% of total</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}