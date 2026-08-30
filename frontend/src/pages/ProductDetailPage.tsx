import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product } from '../types';
import {
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Truck,
  ShoppingBag,
  Star,
  QrCode,
  Calendar,
  Building2,
  ArrowLeft,
  Share2,
} from 'lucide-react';

interface ProductDetailPageProps {
  onAddToCart: (product: Product) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'story' | 'batch' | 'reviews'>('story');

  useEffect(() => {
    if (id) {
      fetchProductDetail(id);
    }
  }, [id]);

  const fetchProductDetail = async (productId: string) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/products/${productId}`);
      const data = await response.json();
      if (data.success) {
        setProduct(data.data);
      }
    } catch (e) {
      console.error('Failed to fetch product detail:', e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-stone-500 font-medium">
        Loading verified product story...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-stone-800">Product Not Found</h2>
        <Link to="/marketplace" className="text-amber-700 font-bold underline text-sm">
          Return to Marketplace
        </Link>
      </div>
    );
  }

  const batch = product.batches && product.batches.length > 0 ? product.batches[0] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Back Navigation */}
      <Link
        to="/marketplace"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-stone-900 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Marketplace Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Image Gallery & Origin Tag */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative rounded-3xl overflow-hidden border border-stone-200 shadow-md bg-stone-100 h-96 sm:h-[450px]">
            <img
              src={product.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <span className="badge-verified absolute top-4 left-4 shadow-md bg-white/90 backdrop-blur-md">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Verified Authenticity
            </span>
          </div>

          {/* Producer Profile Card */}
          {product.entrepreneur && (
            <div className="bg-gradient-to-br from-emerald-900 to-stone-900 text-white p-5 rounded-2xl border border-emerald-800/50 shadow-sm space-y-2">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Rural Enterprise Producer
                </span>
              </div>
              <h4 className="text-base font-extrabold text-white">
                {product.entrepreneur.businessName}
              </h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                {product.entrepreneur.description}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold pt-1">
                <MapPin className="w-3.5 h-3.5" />
                {product.originVillage}, {product.originDistrict} District, Maharashtra
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Title, Price, Batch QR, Add to Cart */}
        <div className="lg:col-span-6 space-y-6">
          
          <div>
            <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-100 px-2.5 py-1 rounded border border-amber-300">
              {product.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-2">
              {product.title}
            </h1>
          </div>

          {/* Price & Stock */}
          <div className="flex items-baseline gap-3 p-4 bg-stone-100 rounded-2xl border border-stone-200">
            <span className="text-3xl font-black text-stone-900">₹{product.price}</span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
              In Stock: {product.stock} Units Available
            </span>
          </div>

          {/* QR Verification Box */}
          {batch && (
            <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-2xl flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-amber-900 text-xs">
                  <QrCode className="w-4 h-4 text-amber-700" />
                  QR Authenticity Mark: {batch.qrId}
                </div>
                <p className="text-[11px] text-amber-800">
                  Batch No: <span className="font-mono font-bold">{batch.batchNo}</span> | Manufactured: {batch.manufactureDate}
                </p>
              </div>
              <Link
                to={`/verify/${batch.qrId}`}
                className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg transition whitespace-nowrap"
              >
                Scan Certificate
              </Link>
            </div>
          )}

          {/* Add to Cart & Checkout CTA */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => onAddToCart(product)}
              className="flex-1 py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-sm rounded-xl shadow-lg transition flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" /> Add to Shopping Cart
            </button>
          </div>

          {/* Delivery & Logistics Estimate */}
          <div className="p-4 border border-stone-200 rounded-2xl bg-white space-y-2 text-xs text-stone-600">
            <div className="flex items-center gap-2 font-bold text-stone-900">
              <Truck className="w-4 h-4 text-blue-600" />
              Direct Rural Logistics Delivery
            </div>
            <p>
              Shipped via Shri. Ganesh Transport / MahaRural Logistics directly from {product.originDistrict} District. Estimated delivery in 2–4 business days.
            </p>
          </div>

          {/* Tabs: Story / Batch / Reviews */}
          <div className="border-t border-stone-200 pt-6">
            <div className="flex border-b border-stone-200 gap-6">
              <button
                onClick={() => setActiveTab('story')}
                className={`pb-2 text-xs font-bold transition border-b-2 ${
                  activeTab === 'story'
                    ? 'border-amber-600 text-amber-700'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                Authentic Origin Story
              </button>
              <button
                onClick={() => setActiveTab('batch')}
                className={`pb-2 text-xs font-bold transition border-b-2 ${
                  activeTab === 'batch'
                    ? 'border-amber-600 text-amber-700'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                Batch & Quality Audit
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-2 text-xs font-bold transition border-b-2 ${
                  activeTab === 'reviews'
                    ? 'border-amber-600 text-amber-700'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                Customer Reviews ({product.reviews?.length || 0})
              </button>
            </div>

            <div className="py-4 text-xs text-stone-700 leading-relaxed">
              {activeTab === 'story' && (
                <p className="bg-stone-50 p-4 rounded-xl border border-stone-200 font-medium">
                  {product.story}
                </p>
              )}

              {activeTab === 'batch' && batch && (
                <div className="space-y-2 bg-stone-50 p-4 rounded-xl border border-stone-200">
                  <p><span className="font-bold">Batch Number:</span> {batch.batchNo}</p>
                  <p><span className="font-bold">Manufacture Date:</span> {batch.manufactureDate}</p>
                  <p><span className="font-bold">Expiry Date:</span> {batch.expiryDate || 'N/A'}</p>
                  <p><span className="font-bold">Verification Note:</span> {batch.notes || 'Audited by GramSetu Platform'}</p>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-3">
                  {!product.reviews || product.reviews.length === 0 ? (
                    <p className="text-stone-400 italic">No customer reviews yet. Be the first to order and review!</p>
                  ) : (
                    product.reviews.map((rev) => (
                      <div key={rev.id} className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-stone-800">{rev.customer?.name || 'Verified Buyer'}</span>
                          <div className="flex items-center text-amber-500">
                            {'★'.repeat(rev.rating)}
                          </div>
                        </div>
                        <p className="text-stone-600">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
