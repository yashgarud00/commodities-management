'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import { mockProducts } from '@/data/mockProducts';
import { Header } from '@/components/Header';

const DashboardContent = () => {
  const { user } = useAuth();

  const statistics = {
    totalProducts: mockProducts.length,
    totalInventoryValue: mockProducts.reduce((sum, p) => sum + p.price * p.quantity, 0),
    lowStockProducts: mockProducts.filter((p) => p.quantity < 100).length,
    categories: new Set(mockProducts.map((p) => p.category)).size,
  };

  const topProducts = mockProducts
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />

      <main className="container">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Here's an overview of your commodities inventory.
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="text-gray-600 dark:text-gray-400 text-sm mb-1">
              Total Products
            </div>
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {statistics.totalProducts}
            </div>
            <p className="text-xs text-gray-500">
              Active commodities in inventory
            </p>
          </div>

          <div className="card">
            <div className="text-gray-600 dark:text-gray-400 text-sm mb-1">
              Inventory Value
            </div>
            <div className="text-3xl font-bold text-green-600 mb-2">
              ${statistics.totalInventoryValue.toFixed(2)}
            </div>
            <p className="text-xs text-gray-500">
              Total value of all commodities
            </p>
          </div>

          <div className="card">
            <div className="text-gray-600 dark:text-gray-400 text-sm mb-1">
              Low Stock Items
            </div>
            <div className="text-3xl font-bold text-red-600 mb-2">
              {statistics.lowStockProducts}
            </div>
            <p className="text-xs text-gray-500">
              Products below 100 units
            </p>
          </div>

          <div className="card">
            <div className="text-gray-600 dark:text-gray-400 text-sm mb-1">
              Categories
            </div>
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {statistics.categories}
            </div>
            <p className="text-xs text-gray-500">
              Different product categories
            </p>
          </div>
        </div>

        {/* Top Products */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-6">Top 5 Products by Quantity</h2>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Price (per unit)</th>
                  <th>Total Value</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product) => (
                  <tr key={product.id}>
                    <td className="font-medium">{product.name}</td>
                    <td>{product.category}</td>
                    <td className="font-semibold">{product.quantity}</td>
                    <td>${product.price.toFixed(2)}</td>
                    <td className="text-green-600 font-semibold">
                      ${(product.price * product.quantity).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default function DashboardPage() {
  return (
    <ProtectedRoute requiredRole="MANAGER">
      <DashboardContent />
    </ProtectedRoute>
  );
}
