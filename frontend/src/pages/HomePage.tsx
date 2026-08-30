import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import {
  Sparkles,
  ShieldCheck,
  Truck,
  Store,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Star,
  Award,
  Users,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-950 via-stone-900 to-emerald-950 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 my-6 p-8 sm:p-14 border border-amber-900/40 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Rural Product-to-Market Ecosystem
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Connecting Rural Maharashtra’s Artisans & Farmers to National Markets.
          </h1>

          <p className="text-base sm:text-lg text-stone-300 font-normal leading-relaxed">
            GramSetu empowers smallholder producers with digital product showcasing, AI-assisted branding, independent quality verification, QR trust seals, and last-mile logistics.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/marketplace"
              className="px-6 py-3.5 bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm rounded-xl shadow-lg hover:shadow-amber-600/25 transition flex items-center gap-2"
            >
              <Store className="w-4 h-4" />
              {t('exploreMarketplace')}
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/entrepreneur"
              className="px-6 py-3.5 bg-emerald-800/80 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl border border-emerald-600/50 backdrop-blur transition flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-300" />
              {t('joinAsEntrepreneur')}
            </Link>
          </div>

          {/* Quick Metrics */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-stone-800 text-xs text-stone-400">
            <div>
              <p className="text-xl font-black text-amber-400">100%</p>
              <p className="font-medium">Verified Origin</p>
            </div>
            <div>
              <p className="text-xl font-black text-white">6+</p>
              <p className="font-medium">Districts Covered</p>
            </div>
            <div>
              <p className="text-xl font-black text-emerald-400">AI Powered</p>
              <p className="font-medium">Brand Generation</p>
            </div>
            <div>
              <p className="text-xl font-black text-blue-400">End-to-End</p>
              <p className="font-medium">Logistics Tracking</p>
            </div>
          </div>

        </div>
      </section>

      {/* The Core Value Proposition Flow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-extrabold text-amber-700 uppercase tracking-widest">
            How GramSetu Works
          </h2>
          <p className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-1">
            Product → Brand → Trust → Logistics → Market
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm relative space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 font-extrabold flex items-center justify-center text-sm">
              01
            </div>
            <h3 className="font-extrabold text-stone-900 text-base">Digital Showcasing</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Producers add raw product details, village location, batch records, and origin stories.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm relative space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 font-extrabold flex items-center justify-center text-sm">
              02
            </div>
            <h3 className="font-extrabold text-stone-900 text-base">AI Branding Studio</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              GramSetu AI creates brand names, product copy, Marathi summaries, and social media marketing.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm relative space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 font-extrabold flex items-center justify-center text-sm">
              03
            </div>
            <h3 className="font-extrabold text-stone-900 text-base">Verification & QR</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              FSSAI/Artisan documents audited by verifiers to generate QR authenticity certificates.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm relative space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 font-extrabold flex items-center justify-center text-sm">
              04
            </div>
            <h3 className="font-extrabold text-stone-900 text-base">Last-Mile Logistics</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Integrated regional shipping simulation tracks pickup from villages straight to doorstep.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Producer Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Authentic Maharashtra</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
              Featured Verified Products
            </h2>
          </div>
          <Link
            to="/marketplace"
            className="text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1"
          >
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Product Grid Sample */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition group">
            <div className="relative h-48 overflow-hidden bg-stone-100">
              <img
                src="https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=800"
                alt="Mahabaleshwar Strawberry Preserve"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <span className="badge-verified absolute top-3 left-3 shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5" /> Verified Batch
              </span>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-center gap-1.5 text-xs text-stone-500 font-medium">
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                Mahabaleshwar, Satara District
              </div>
              <h3 className="font-bold text-stone-900 text-base leading-snug">
                Mahabaleshwar Natural Strawberry Preserve
              </h3>
              <p className="text-xs text-stone-600 line-clamp-2">
                Handcrafted by Sahyadri Women Self-Help Collective within 4 hours of harvest.
              </p>
              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-stone-400">Price</span>
                  <p className="text-base font-extrabold text-stone-900">₹240</p>
                </div>
                <Link
                  to="/marketplace"
                  className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg transition"
                >
                  View Product
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition group">
            <div className="relative h-48 overflow-hidden bg-stone-100">
              <img
                src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800"
                alt="Kolhapuri Leather Chappal"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <span className="badge-verified absolute top-3 left-3 shadow-sm">
                <Award className="w-3.5 h-3.5 text-purple-600" /> GI Authenticated
              </span>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-center gap-1.5 text-xs text-stone-500 font-medium">
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                Kagal, Kolhapur District
              </div>
              <h3 className="font-bold text-stone-900 text-base leading-snug">
                Authentic Handcrafted Leather Kolhapuri Chappal
              </h3>
              <p className="text-xs text-stone-600 line-clamp-2">
                Vegetable-tanned leather handcrafted by 3rd-generation heritage artisan family.
              </p>
              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-stone-400">Price</span>
                  <p className="text-base font-extrabold text-stone-900">₹1,450</p>
                </div>
                <Link
                  to="/marketplace"
                  className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg transition"
                >
                  View Product
                </Link>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition group">
            <div className="relative h-48 overflow-hidden bg-stone-100">
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"
                alt="Konkan Wild Kokum Agal"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <span className="badge-verified absolute top-3 left-3 shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5" /> FSSAI Verified
              </span>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-center gap-1.5 text-xs text-stone-500 font-medium">
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                Ratnagiri District
              </div>
              <h3 className="font-bold text-stone-900 text-base leading-snug">
                Pure Konkan Wild Kokum Agal (Unsoured Extract)
              </h3>
              <p className="text-xs text-stone-600 line-clamp-2">
                Pure extracts of wild coastal Garcinia indica fruits. Ideal for Solkadhi & cooling drinks.
              </p>
              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-stone-400">Price</span>
                  <p className="text-base font-extrabold text-stone-900">₹180</p>
                </div>
                <Link
                  to="/marketplace"
                  className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg transition"
                >
                  View Product
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
