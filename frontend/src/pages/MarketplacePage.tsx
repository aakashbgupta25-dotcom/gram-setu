import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Product } from '../types';
import { Search, Filter, MapPin, CheckCircle2, ShoppingBag, Sparkles, ArrowRight } from 'lucide-react';

interface MarketplacePageProps {
  onAddToCart: (product: Product) => void;
}

export const MarketplacePage: React.FC<MarketplacePageProps> = ({ onAddToCart }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('ALL');

  const categories = [
    'ALL',
    'Food Processing & Preserves',
    'Handicrafts & Leatherwork',
    'Organic Agro Produce',
    'Handloom Textiles & Sarees',
  ];

  const districts = ['ALL', 'Satara', 'Kolhapur', 'Ratnagiri', 'Solapur', 'Sindhudurg', 'Nashik', 'Pune', 'Sangli', 'Nagpur', 'Ahmednagar', 'Aurangabad', 'Palghar', 'Amravati', 'Chandrapur'];

  useEffect(() => {
    fetchProducts();
  }, [searchQuery, selectedCategory, selectedDistrict]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (searchQuery) queryParams.append('search', searchQuery);
      if (selectedCategory !== 'ALL') queryParams.append('category', selectedCategory);
      if (selectedDistrict !== 'ALL') queryParams.append('district', selectedDistrict);

      const response = await fetch(`/api/products?${queryParams.toString()}`);
      const data = await response.json();

      if (data.success) {
        setProducts(data.data);
      }
    } catch (e) {
      console.error('Failed to fetch marketplace products:', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-white rounded-3xl p-6 sm:p-10 border border-amber-900/30 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest bg-amber-950 px-2.5 py-1 rounded border border-amber-800">
            Verified Rural Marketplace
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-2">
            Discover Authentic Rural Maharashtra
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-xl">
            Directly from village self-help groups, certified artisans, and smallholder farmers. Each product is batch-verified with QR authenticity certificates.
          </p>
        </div>

        <Link
          to="/verify"
          className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-2 whitespace-nowrap"
        >
          <CheckCircle2 className="w-4 h-4" />
          Verify QR Certificate
        </Link>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Search products, villages, stories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
          </div>

          {/* District Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter className="w-4 h-4 text-stone-500" />
            <span className="text-xs font-bold text-stone-700 whitespace-nowrap">District:</span>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d === 'ALL' ? 'All Maharashtra Districts' : d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs font-bold text-stone-500 mr-2 whitespace-nowrap">Categories:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
              }`}
            >
              {cat === 'ALL' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Catalog Grid */}
      {loading ? (
        <div className="py-16 text-center text-stone-500 font-medium">
          Loading verified rural products...
        </div>
      ) : products.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-stone-200 text-center space-y-3">
          <Sparkles className="w-8 h-8 text-amber-500 mx-auto" />
          <h3 className="text-lg font-bold text-stone-900">No matching products found</h3>
          <p className="text-xs text-stone-500 max-w-md mx-auto">
            Try adjusting your search query or switching categories/districts to explore more rural products from Maharashtra.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-stone-100">
                  <img
                    src={product.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <span className="badge-verified absolute top-3 left-3 shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {product.status === 'VERIFIED' ? 'Verified Batch' : 'Pending Audit'}
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="flex items-center gap-1 font-medium text-amber-700">
                      <MapPin className="w-3.5 h-3.5" />
                      {product.originVillage}, {product.originDistrict}
                    </span>
                    <span className="bg-stone-100 px-2 py-0.5 rounded text-[10px] font-bold text-stone-600">
                      {product.category}
                    </span>
                  </div>

                  <Link to={`/products/${product.id}`} className="block group-hover:text-amber-700 transition">
                    <h3 className="font-extrabold text-stone-900 text-base leading-snug line-clamp-1">
                      {product.title}
                    </h3>
                  </Link>

                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  {product.entrepreneur?.businessName && (
                    <p className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
                      Producer: {product.entrepreneur.businessName}
                    </p>
                  )}
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-stone-100 flex items-center justify-between mt-4">
                <div>
                  <span className="text-[10px] text-stone-400 uppercase font-semibold">Price</span>
                  <p className="text-lg font-black text-stone-900">₹{product.price}</p>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/products/${product.id}`}
                    className="px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs rounded-xl transition"
                  >
                    Details
                  </Link>
                  <button
                    onClick={() => onAddToCart(product)}
                    className="px-3 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
