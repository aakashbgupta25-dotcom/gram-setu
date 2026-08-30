import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Sparkles, MapPin, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Value Proposition Banner */}
        <div className="bg-gradient-to-r from-stone-800 via-amber-950/40 to-stone-800 rounded-2xl p-6 sm:p-8 mb-12 border border-amber-900/30 text-center shadow-lg">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
            The Rural Product-to-Market Engine
          </p>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            PRODUCT <span className="text-amber-500">→</span> BRAND <span className="text-amber-500">→</span> TRUST <span className="text-amber-500">→</span> LOGISTICS <span className="text-amber-500">→</span> MARKET
          </h3>
          <p className="text-sm text-stone-400 max-w-2xl mx-auto mt-2">
            GramSetu empowers smallholder producers and rural self-help groups across Maharashtra to build verified digital brands and access national markets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-600 text-white font-bold flex items-center justify-center text-sm">
                GS
              </div>
              <span className="text-lg font-bold text-white tracking-tight">GramSetu</span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed mb-4">
              "From Village to Global Market" — An integrated digital platform for rural entrepreneurs, artisans, and farmers in Maharashtra.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-amber-400 font-medium">
              <MapPin className="w-4 h-4" />
              Serving Satara, Kolhapur, Ratnagiri, Solapur, Sindhudurg & Nashik
            </div>
          </div>

          {/* Core Modules */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Platform Modules</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/marketplace" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Rural Marketplace
                </Link>
              </li>
              <li>
                <Link to="/entrepreneur" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                  AI Branding Studio
                </Link>
              </li>
              <li>
                <Link to="/verify" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
                  QR Verification Portal
                </Link>
              </li>
              <li>
                <Link to="/logistics" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-blue-400" />
                  Last-Mile Logistics Tracker
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Key Categories</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>Food Processing & Preserves</li>
              <li>Handicrafts & Leatherwork</li>
              <li>Organic Agro Produce</li>
              <li>Handloom Textiles & Sarees</li>
              <li>Forest & Botanical Extracts</li>
            </ul>
          </div>

          {/* Security & Verification Guarantee */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Security & Quality</h4>
            <div className="bg-stone-800 p-4 rounded-xl border border-stone-700 space-y-2 text-xs text-stone-300">
              <div className="flex items-center gap-2 font-semibold text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                Verified Producers Only
              </div>
              <p className="text-[11px] text-stone-400 leading-tight">
                All batch numbers, FSSAI certificates, and GI tags are independently reviewed by GramSetu verification leads before receiving the QR authenticity mark.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 GramSetu Ecosystem. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Maharashtra Rural Entrepreneurs
          </p>
        </div>

      </div>
    </footer>
  );
};
