import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';

import { HomePage } from './pages/HomePage';
import { MarketplacePage } from './pages/MarketplacePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { EntrepreneurStudioPage } from './pages/EntrepreneurStudioPage';
import { QrVerificationPage } from './pages/QrVerificationPage';
import { CartCheckoutPage } from './pages/CartCheckoutPage';
import { LogisticsPage } from './pages/LogisticsPage';
import { AdminPage } from './pages/AdminPage';
import { LoginPage } from './pages/LoginPage';
import { Product } from './types';

export const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<{ product: Product; quantity: number }[]>([]);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 selection:bg-amber-500 selection:text-white">
            
            {/* Header Navbar */}
            <Navbar cartCount={totalCartCount} />

            {/* Main Content Area */}
            <main className="flex-grow">
              <Routes>
                {/* Public & Customer Routes */}
                <Route path="/" element={<HomePage />} />
                <Route
                  path="/marketplace"
                  element={<MarketplacePage onAddToCart={handleAddToCart} />}
                />
                <Route
                  path="/products/:id"
                  element={<ProductDetailPage onAddToCart={handleAddToCart} />}
                />
                <Route path="/verify" element={<QrVerificationPage />} />
                <Route path="/verify/:qrId" element={<QrVerificationPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route
                  path="/cart"
                  element={
                    <CartCheckoutPage
                      cartItems={cartItems}
                      onUpdateQuantity={handleUpdateQuantity}
                      onRemoveItem={handleRemoveItem}
                      onClearCart={handleClearCart}
                    />
                  }
                />

                {/* Role Protected Routes */}
                <Route
                  path="/entrepreneur"
                  element={
                    <ProtectedRoute allowedRoles={['ENTREPRENEUR', 'ADMIN']}>
                      <EntrepreneurStudioPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/logistics"
                  element={
                    <ProtectedRoute allowedRoles={['CUSTOMER', 'ENTREPRENEUR', 'LOGISTICS', 'ADMIN']}>
                      <LogisticsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <AdminPage />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </main>

            {/* Footer */}
            <Footer />

          </div>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
};

export default App;
