import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Trash2, ShieldCheck, Truck, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

interface CartCheckoutPageProps {
  cartItems: { product: Product; quantity: number }[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartCheckoutPage: React.FC<CartCheckoutPageProps> = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const { user, token, switchRoleDemo } = useAuth();
  const navigate = useNavigate();

  // Checkout Form State
  const [recipientName, setRecipientName] = useState(user?.name || 'Rahul Sharma');
  const [recipientPhone, setRecipientPhone] = useState(user?.phone || '+91 98190 77889');
  const [address, setAddress] = useState('Flat 402, Sai Heights, Baner, Pune, Maharashtra - 411045');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [placedOrder, setPlacedOrder] = useState<any>(null);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const logisticsFee = subtotal > 0 ? 50 : 0;
  const grandTotal = subtotal + logisticsFee;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    setLoading(true);
    setError('');

    try {
      let currentToken = token;
      if (!currentToken) {
        await switchRoleDemo('CUSTOMER');
        currentToken = localStorage.getItem('gramsetu_token');
      }

      const body = {
        items: cartItems.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
        shippingAddress: address,
        recipientName,
        recipientPhone,
      };

      let response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${currentToken}`,
        },
        body: JSON.stringify(body),
      });

      // If token was stale (e.g. after DB reseed), auto-refresh customer session & retry once
      if (response.status === 401) {
        await switchRoleDemo('CUSTOMER');
        const refreshedToken = localStorage.getItem('gramsetu_token');
        response = await fetch('/api/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${refreshedToken}`,
          },
          body: JSON.stringify(body),
        });
      }

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Order placement failed.');
      }

      setPlacedOrder(data.data);
      onClearCart();
    } catch (err: any) {
      setError(err.message || 'Failed to place order.');
    } finally {
      setLoading(false);
    }
  };

  if (placedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-extrabold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded border border-emerald-200">
            Payment Sandbox Success
          </span>
          <h1 className="text-3xl font-extrabold text-stone-900">Order Placed Successfully!</h1>
          <p className="text-xs text-stone-500">
            Order Reference ID: <span className="font-mono font-bold text-stone-800">{placedOrder.id}</span>
          </p>
        </div>

        <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 text-left text-xs space-y-2">
          <p><span className="font-bold">Total Amount Paid:</span> ₹{placedOrder.totalAmount}</p>
          <p><span className="font-bold">Shipping Address:</span> {placedOrder.shippingAddress}</p>
          <p><span className="font-bold">Recipient:</span> {placedOrder.recipientName} ({placedOrder.recipientPhone})</p>
        </div>

        <div className="flex justify-center gap-4">
          <Link
            to="/logistics"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-2"
          >
            <Truck className="w-4 h-4" /> Track Last-Mile Delivery
          </Link>
          <Link
            to="/marketplace"
            className="px-6 py-3 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs rounded-xl transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
          Shopping Cart & Checkout
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          Direct purchase from verified rural producers in Maharashtra.
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-stone-200 text-center space-y-4">
          <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto" />
          <h3 className="text-lg font-bold text-stone-800">Your shopping cart is empty</h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            Explore authentic strawberry preserves, Kolhapuri leathercrafts, and Konkan extracts in the marketplace.
          </p>
          <Link
            to="/marketplace"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow transition"
          >
            Browse Marketplace Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Cart Items List */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-base font-extrabold text-stone-900">Cart Items ({cartItems.length})</h2>

            <div className="space-y-3">
              {cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-white p-4 rounded-2xl border border-stone-200 flex items-center justify-between gap-4 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'}
                      alt={item.product.title}
                      className="w-16 h-16 object-cover rounded-xl border border-stone-200"
                    />
                    <div>
                      <h4 className="font-bold text-stone-900 text-sm line-clamp-1">{item.product.title}</h4>
                      <p className="text-xs text-stone-500 font-medium">₹{item.product.price} / unit</p>
                      <p className="text-[10px] text-amber-700 font-semibold">Origin: {item.product.originDistrict}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-stone-300 rounded-lg bg-stone-50 text-xs">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                        className="px-2 py-1 font-bold text-stone-700 hover:bg-stone-200"
                      >
                        -
                      </button>
                      <span className="px-3 font-bold text-stone-900">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="px-2 py-1 font-bold text-stone-700 hover:bg-stone-200"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-600 transition"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Checkout Address & Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
              <h2 className="text-base font-extrabold text-stone-900">Delivery Details & Payment</h2>

              {error && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handlePlaceOrder} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Recipient Name *</label>
                  <input
                    type="text"
                    required
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Recipient Phone *</label>
                  <input
                    type="text"
                    required
                    value={recipientPhone}
                    onChange={(e) => setRecipientPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Shipping Address *</label>
                  <textarea
                    rows={3}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-xs"
                  />
                </div>

                {/* Price Summary Box */}
                <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2 text-xs">
                  <div className="flex justify-between text-stone-600">
                    <span>Products Subtotal</span>
                    <span className="font-bold text-stone-900">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Rural Logistics Shipping</span>
                    <span className="font-bold text-stone-900">₹{logisticsFee}</span>
                  </div>
                  <div className="pt-2 border-t border-stone-200 flex justify-between font-extrabold text-stone-900 text-sm">
                    <span>Grand Total</span>
                    <span className="text-amber-700">₹{grandTotal}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-sm rounded-xl shadow transition flex items-center justify-center gap-2"
                >
                  {loading ? 'Processing Payment...' : 'Pay Now & Place Order (Sandbox)'}
                </button>
              </form>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
