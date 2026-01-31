'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Header } from '@/components/Header';
import { ProductForm } from '@/components/ProductForm';
import { Product, mockProducts } from '@/data/mockProducts';
import { useAuth } from '@/contexts/AuthContext';
import { canAddEditProducts } from '@/utils/permissions';

const ProductsContent = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory = !filterCategory || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(new Set(products.map((p) => p.category)));

  const handleAddProduct = (formData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProduct: Product = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setProducts([...products, newProduct]);
    setShowForm(false);
    setSuccessMessage('Product added successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleUpdateProduct = (formData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingId) return;

    setProducts(
      products.map((p) =>
        p.id === editingId
          ? { ...p, ...formData, updatedAt: new Date().toISOString() }
          : p
      )
    );
    setEditingId(null);
    setShowForm(false);
    setSuccessMessage('Product updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter((p) => p.id !== id));
      setSuccessMessage('Product deleted successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleEditClick = (product: Product) => {
    setEditingId(product.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
  };

  const editingProduct = products.find((p) => p.id === editingId);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />

      <main className="container">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Products Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage your commodity inventory
            </p>
          </div>

          {canAddEditProducts(user) && (
            <button
              onClick={() => {
                setEditingId(null);
                setShowForm(!showForm);
              }}
              className="btn btn-primary"
            >
              {showForm ? 'Cancel' : '+ Add New Product'}
            </button>
          )}
        </div>

        {successMessage && (
          <div className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200 p-4 rounded-lg mb-6">
            {successMessage}
          </div>
        )}

        {/* Add/Edit Product Form */}
        {showForm && canAddEditProducts(user) && (
          <div className="card mb-8">
            <h2 className="text-2xl font-bold mb-6">
              {editingId ? 'Edit Product' : 'Add New Product'}
            </h2>
            <ProductForm
              onSubmit={editingId ? handleUpdateProduct : handleAddProduct}
              initialValues={editingProduct}
              isLoading={false}
            />
            <button
              onClick={handleCancel}
              className="btn btn-secondary mt-4 w-full"
            >
              Cancel
            </button>
          </div>
        )}

        {/* Filters */}
        <div className="card mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="search" className="block text-sm font-medium mb-2">
                Search Products
              </label>
              <input
                id="search"
                type="text"
                className="input"
                placeholder="Search by product name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium mb-2">
                Filter by Category
              </label>
              <select
                id="category"
                className="input"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Products Table */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-6">
            All Products ({filteredProducts.length})
          </h2>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                No products found matching your filters.
              </p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total Value</th>
                    <th>Description</th>
                    {canAddEditProducts(user) && <th>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product) => (
                    <tr key={product.id}>
                      <td className="font-medium">{product.name}</td>
                      <td>
                        <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-xs font-medium">
                          {product.category}
                        </span>
                      </td>
                      <td>${product.price.toFixed(2)}</td>
                      <td>
                        <span
                          className={`font-semibold ${
                            product.quantity < 100
                              ? 'text-red-600'
                              : 'text-green-600'
                          }`}
                        >
                          {product.quantity}
                        </span>
                      </td>
                      <td className="font-semibold text-gray-700 dark:text-gray-300">
                        ${(product.price * product.quantity).toFixed(2)}
                      </td>
                      <td className="text-sm text-gray-600 dark:text-gray-400 max-w-xs truncate">
                        {product.description}
                      </td>
                      {canAddEditProducts(user) && (
                        <td className="space-x-2">
                          <button
                            onClick={() => handleEditClick(product)}
                            className="btn btn-secondary py-1 px-3 text-sm"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="btn btn-danger py-1 px-3 text-sm"
                          >
                            Delete
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default function ProductsPage() {
  return (
    <ProtectedRoute>
      <ProductsContent />
    </ProtectedRoute>
  );
}
