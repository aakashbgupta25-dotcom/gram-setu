import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Product, Document } from '../types';
import {
  Sparkles,
  Store,
  FileCheck,
  PlusCircle,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Upload,
  Copy,
  Edit3,
  Package,
  User,
  ShoppingBag,
  Truck,
} from 'lucide-react';

export const EntrepreneurStudioPage: React.FC = () => {
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'ai' | 'documents'>('products');

  // Products & Orders State
  const [myProducts, setMyProducts] = useState<Product[]>([]);
  const [myOrders, setMyOrders] = useState<any[]>([]);
  const [myDocs, setMyDocs] = useState<Document[]>([]);
  const [loading, setLoading] = useState(false);

  // New Product Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Food Processing & Preserves');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('25');
  const [originVillage, setOriginVillage] = useState(user?.entrepreneurProfile?.village || 'Mahabaleshwar');
  const [originDistrict, setOriginDistrict] = useState(user?.entrepreneurProfile?.district || 'Satara');
  const [description, setDescription] = useState('');
  const [story, setStory] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [formMsg, setFormMsg] = useState('');

  // AI Branding Form State
  const [aiTitle, setAiTitle] = useState('');
  const [aiCategory, setAiCategory] = useState('Food Processing & Preserves');
  const [aiVillage, setAiVillage] = useState('Mahabaleshwar');
  const [aiDistrict, setAiDistrict] = useState('Satara');
  const [aiStoryInput, setAiStoryInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);

  // Document Upload State
  const [docType, setDocType] = useState('FSSAI');
  const [docFileName, setDocFileName] = useState('');

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      if (user?.entrepreneurProfile?.id) {
        const prodRes = await fetch(`/api/products?entrepreneurId=${user.entrepreneurProfile.id}`);
        const prodData = await prodRes.json();
        if (prodData.success) setMyProducts(prodData.data);
      }

      if (token) {
        const orderRes = await fetch('/api/orders', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const orderData = await orderRes.json();
        if (orderData.success) setMyOrders(orderData.data);

        const docRes = await fetch('/api/verification/documents', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const docData = await docRes.json();
        if (docData.success) setMyDocs(docData.data);
      }
    } catch (e) {
      console.error('Failed to fetch entrepreneur studio data:', e);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormMsg('');
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          category,
          price,
          stock,
          originVillage,
          originDistrict,
          description,
          story,
          imageUrl,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Failed to list product.');

      setFormMsg('Success! Product listed and submitted for quality verification.');
      setTitle('');
      setDescription('');
      setStory('');
      fetchData();
    } catch (err: any) {
      setFormMsg(`Error: ${err.message}`);
    }
  };

  const handleGenerateAiBranding = async (e: React.FormEvent) => {
    e.preventDefault();
    setAiLoading(true);
    try {
      const res = await fetch('/api/branding/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: aiTitle,
          category: aiCategory,
          village: aiVillage,
          district: aiDistrict,
          rawStory: aiStoryInput,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setAiResult(data.data);
        // Pre-fill creation form with AI output
        setDescription(data.data.productDescription);
        setStory(data.data.producerStory);
      }
    } catch (e) {
      console.error('AI generation failed:', e);
    } finally {
      setAiLoading(false);
    }
  };

  const handleUploadDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docFileName) return;
    try {
      const res = await fetch('/api/verification/documents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          type: docType,
          fileName: docFileName,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setDocFileName('');
        fetchData();
      }
    } catch (e) {
      console.error('Doc upload error:', e);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Studio Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-stone-900 to-emerald-900 text-white rounded-3xl p-6 sm:p-10 border border-emerald-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-widest bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
            Rural Entrepreneur Studio
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-2">
            {user?.entrepreneurProfile?.businessName || `${user?.name || 'Entrepreneur'}'s Studio`}
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-xl">
            Manage your product catalog, use AI to create professional marketing copy, upload FSSAI/Artisan proofs, and track quality verification.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('ai')}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-emerald-200" /> Launch AI Branding Assistant
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-stone-200 gap-6">
        <button
          onClick={() => setActiveTab('products')}
          className={`pb-3 text-sm font-bold transition border-b-2 flex items-center gap-2 ${
            activeTab === 'products'
              ? 'border-emerald-600 text-emerald-800'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Store className="w-4 h-4" /> My Products ({myProducts.length})
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 text-sm font-bold transition border-b-2 flex items-center gap-2 ${
            activeTab === 'orders'
              ? 'border-emerald-600 text-emerald-800'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Package className="w-4 h-4 text-blue-600" /> Customer Orders Received ({myOrders.length})
        </button>

        <button
          onClick={() => setActiveTab('ai')}
          className={`pb-3 text-sm font-bold transition border-b-2 flex items-center gap-2 ${
            activeTab === 'ai'
              ? 'border-emerald-600 text-emerald-800'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-600" /> AI Branding Assistant
        </button>

        <button
          onClick={() => setActiveTab('documents')}
          className={`pb-3 text-sm font-bold transition border-b-2 flex items-center gap-2 ${
            activeTab === 'documents'
              ? 'border-emerald-600 text-emerald-800'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <FileCheck className="w-4 h-4" /> Verification Proofs ({myDocs.length})
        </button>
      </div>

      {/* Tab 1: Products */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Create Product Form */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <h3 className="font-extrabold text-stone-900 text-base flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-emerald-600" /> Add New Rural Product
            </h3>

            {formMsg && (
              <div className="p-3 bg-stone-100 border border-stone-300 rounded-xl text-xs font-semibold text-stone-800">
                {formMsg}
              </div>
            )}

            <form onSubmit={handleCreateProduct} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mahabaleshwar Natural Strawberry Jam"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Food Processing & Preserves">Food Processing & Preserves</option>
                  <option value="Handicrafts & Leatherwork">Handicrafts & Leatherwork</option>
                  <option value="Organic Agro Produce">Organic Agro Produce</option>
                  <option value="Handloom Textiles & Sarees">Handloom Textiles & Sarees</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    placeholder="240"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Initial Stock *</label>
                  <input
                    type="number"
                    required
                    placeholder="25"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Village</label>
                  <input
                    type="text"
                    value={originVillage}
                    onChange={(e) => setOriginVillage(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">District</label>
                  <input
                    type="text"
                    value={originDistrict}
                    onChange={(e) => setOriginDistrict(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe your product ingredients, craftsmanship, or packaging..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Authentic Origin Story</label>
                <textarea
                  rows={3}
                  placeholder="Share how your village self-help group or family crafts this..."
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Image URL</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl transition shadow"
              >
                Submit Product for Quality Verification
              </button>
            </form>
          </div>

          {/* Right Column: Existing Products List */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-extrabold text-stone-900 text-base">
              My Listed Products ({myProducts.length})
            </h3>

            {myProducts.length === 0 ? (
              <div className="bg-white p-8 rounded-2xl border border-stone-200 text-center text-stone-400 text-xs">
                No products listed yet. Fill out the form on the left to add your first rural product!
              </div>
            ) : (
              <div className="space-y-3">
                {myProducts.map((p) => (
                  <div key={p.id} className="bg-white p-4 rounded-2xl border border-stone-200 flex items-center justify-between gap-4 shadow-sm">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'}
                        alt={p.title}
                        className="w-14 h-14 object-cover rounded-xl border border-stone-200"
                      />
                      <div>
                        <h4 className="font-bold text-stone-900 text-sm line-clamp-1">{p.title}</h4>
                        <p className="text-xs text-stone-500">₹{p.price} • Stock: {p.stock} units</p>
                        <span className={`inline-block mt-1 ${p.status === 'VERIFIED' ? 'badge-verified' : 'badge-pending'}`}>
                          {p.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

      {/* Tab: Customer Orders Received */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="font-extrabold text-stone-900 text-lg flex items-center gap-2">
                  <Package className="w-5 h-5 text-blue-600" /> Incoming Customer Orders ({myOrders.length})
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Orders placed by customers for your village enterprise products. Includes buyer identity, delivery address, and product details.
                </p>
              </div>

              <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-lg border border-emerald-200">
                Payment Verified Sandbox
              </span>
            </div>

            {myOrders.length === 0 ? (
              <div className="p-12 text-center text-stone-400 text-xs">
                No orders received yet. Once customers place orders in the marketplace, their buyer name, contact, address, and purchased products will appear here.
              </div>
            ) : (
              <div className="space-y-4">
                {myOrders.map((ord: any) => (
                  <div key={ord.id} className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-stone-200 pb-3 text-xs">
                      <div>
                        <span className="font-mono font-bold text-stone-900 text-sm">Order #{ord.id.substring(0, 8)}</span>
                        <span className="text-stone-400 ml-2">Placed on {new Date(ord.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 font-extrabold rounded-md text-[11px]">
                          {ord.paymentStatus}
                        </span>
                        <span className="px-2.5 py-1 bg-blue-100 text-blue-800 font-extrabold rounded-md text-[11px]">
                          {ord.orderStatus}
                        </span>
                      </div>
                    </div>

                    {/* Content Grid: Customer Info & Product Info */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
                      
                      {/* Customer Details (5 cols) */}
                      <div className="md:col-span-5 bg-white p-4 rounded-xl border border-stone-200 space-y-2">
                        <h4 className="font-extrabold text-stone-900 flex items-center gap-1.5 border-b border-stone-100 pb-1.5">
                          <User className="w-4 h-4 text-blue-600" /> Buyer Contact & Address
                        </h4>
                        <div className="space-y-1 text-stone-700">
                          <p><span className="text-stone-400 font-medium">Customer Name:</span> <strong className="text-stone-900">{ord.recipientName || ord.customer?.name || 'Rahul Sharma'}</strong></p>
                          <p><span className="text-stone-400 font-medium">Phone Number:</span> <strong className="text-stone-900">{ord.recipientPhone || ord.customer?.phone || '+91 98190 77889'}</strong></p>
                          <p><span className="text-stone-400 font-medium">Delivery Address:</span> <span className="text-stone-800 font-semibold">{ord.shippingAddress}</span></p>
                        </div>
                      </div>

                      {/* Purchased Products (7 cols) */}
                      <div className="md:col-span-7 bg-white p-4 rounded-xl border border-stone-200 space-y-2">
                        <h4 className="font-extrabold text-stone-900 flex items-center gap-1.5 border-b border-stone-100 pb-1.5">
                          <ShoppingBag className="w-4 h-4 text-amber-700" /> Purchased Products ({ord.items?.length || 0})
                        </h4>
                        <div className="space-y-2">
                          {ord.items?.map((item: any) => (
                            <div key={item.id} className="flex items-center justify-between gap-3 p-2 rounded-lg bg-stone-50 border border-stone-100">
                              <div className="flex items-center gap-3">
                                <img
                                  src={item.product?.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'}
                                  alt={item.product?.title}
                                  className="w-10 h-10 object-cover rounded-lg border border-stone-200"
                                />
                                <div>
                                  <h5 className="font-bold text-stone-900 text-xs">{item.product?.title || 'Product'}</h5>
                                  <p className="text-[11px] text-stone-500">₹{item.unitPrice} per unit</p>
                                </div>
                              </div>

                              <div className="text-right">
                                <span className="text-xs font-extrabold text-amber-800">x{item.quantity} units</span>
                                <p className="font-bold text-stone-900 text-xs">₹{item.unitPrice * item.quantity}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="pt-2 border-t border-stone-100 flex justify-between font-extrabold text-stone-900">
                          <span>Total Amount Paid</span>
                          <span className="text-emerald-700">₹{ord.totalAmount}</span>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: AI Branding Assistant */}
      {activeTab === 'ai' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <h3 className="font-extrabold text-stone-900 text-base flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-600" /> AI Brand Content Generator
            </h3>
            <p className="text-xs text-stone-500">
              Input your basic product details. GramSetu AI will construct marketing brand names, professional e-commerce stories, social captions, and Marathi copy.
            </p>

            <form onSubmit={handleGenerateAiBranding} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Product Title / Idea *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mahabaleshwar Strawberry Preserve"
                  value={aiTitle}
                  onChange={(e) => setAiTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Village</label>
                  <input
                    type="text"
                    value={aiVillage}
                    onChange={(e) => setAiVillage(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">District</label>
                  <input
                    type="text"
                    value={aiDistrict}
                    onChange={(e) => setAiDistrict(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Key Producer Details / Raw Notes</label>
                <textarea
                  rows={3}
                  placeholder="e.g. Fresh strawberries boiled with unrefined cane sugar by women SHG..."
                  value={aiStoryInput}
                  onChange={(e) => setAiStoryInput(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl"
                />
              </div>

              <button
                type="submit"
                disabled={aiLoading}
                className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl transition shadow flex items-center justify-center gap-2"
              >
                {aiLoading ? 'Generating AI Content...' : 'Generate Brand & Marketing Copy'}
              </button>
            </form>
          </div>

          {/* AI Result Output */}
          <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <h3 className="font-extrabold text-stone-900 text-base">Generated AI Branding Suite</h3>

            {!aiResult ? (
              <div className="p-12 text-center text-stone-400 text-xs italic">
                Fill out the generator form on the left to see instant AI brand copy ideas!
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                
                {/* Brand Name Ideas */}
                <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                  <h4 className="font-bold text-amber-900 mb-2">Suggested Brand Name Ideas:</h4>
                  <div className="flex flex-wrap gap-2">
                    {aiResult.brandNameIdeas?.map((b: string, i: number) => (
                      <span key={i} className="bg-white px-3 py-1 rounded-lg border border-amber-300 font-bold text-amber-900">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-1">
                  <h4 className="font-bold text-stone-800">E-Commerce Product Description:</h4>
                  <p className="text-stone-600 leading-relaxed">{aiResult.productDescription}</p>
                </div>

                {/* Marathi Summary */}
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-1">
                  <h4 className="font-bold text-emerald-900">मराठी सारांश (Marathi Summary):</h4>
                  <p className="text-emerald-800 font-medium">{aiResult.marathiSummary}</p>
                </div>

                {/* Social Captions */}
                <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                  <h4 className="font-bold text-stone-800">Social Media Marketing Captions:</h4>
                  {aiResult.socialCaptions?.map((cap: string, idx: number) => (
                    <p key={idx} className="p-2 bg-white rounded border border-stone-200 text-stone-600">
                      {cap}
                    </p>
                  ))}
                </div>

              </div>
            )}
          </div>

        </div>
      )}

      {/* Tab 3: Documents */}
      {activeTab === 'documents' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <h3 className="font-extrabold text-stone-900 text-base flex items-center gap-2">
              <Upload className="w-5 h-5 text-emerald-600" /> Upload Verification Proof
            </h3>
            <p className="text-xs text-stone-500">
              Upload official government certifications (FSSAI, GST, UDYAM, Artisan Identity) to receive the QR authenticity mark on your product batches.
            </p>

            <form onSubmit={handleUploadDocument} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Document Type *</label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl"
                >
                  <option value="FSSAI">FSSAI Food Safety License</option>
                  <option value="ARTISAN_CARD">Government Artisan Identity Card</option>
                  <option value="UDYAM">Udyam MSME Registration</option>
                  <option value="GST">GST Certificate</option>
                  <option value="QUALITY_CERT">Lab Quality Certificate</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Document File Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. FSSAI_Sahyadri_2026.pdf"
                  value={docFileName}
                  onChange={(e) => setDocFileName(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl transition shadow"
              >
                Submit Document for Review
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <h3 className="font-extrabold text-stone-900 text-base">Uploaded Proof Documents</h3>
            {myDocs.length === 0 ? (
              <div className="p-8 text-center text-stone-400 text-xs">
                No verification proof documents uploaded yet.
              </div>
            ) : (
              <div className="space-y-3">
                {myDocs.map((d) => (
                  <div key={d.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-stone-900">{d.fileName}</span>
                      <p className="text-stone-500">Type: {d.type}</p>
                    </div>
                    <span className={d.verificationStatus === 'APPROVED' ? 'badge-verified' : 'badge-pending'}>
                      {d.verificationStatus}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
