import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  Truck,
  Store,
  Globe,
  User,
  LogOut,
  Search,
  Menu,
  X,
  CheckCircle2,
  Package,
} from 'lucide-react';

interface NavbarProps {
  onOpenAuthModal?: () => void;
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount }) => {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const userMenuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/marketplace?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const role = user?.role || 'GUEST';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Identity */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-600 via-amber-700 to-stone-900 text-white flex items-center justify-center font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
              GS
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl text-stone-900 tracking-tight">GramSetu</span>
                <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-1.5 py-0.5 rounded border border-amber-300">
                  MH-RURAL
                </span>
              </div>
              <p className="text-xs text-stone-500 font-medium tracking-wide">
                {t('tagline')}
              </p>
            </div>
          </Link>

          {/* Search Input Bar (Desktop) */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products (e.g. Mahabaleshwar Jam, Kolhapuri Chappal)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-stone-100 border border-stone-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            </div>
          </form>

          {/* Navigation Items (Strictly Tailored by Active Role) */}
          <nav className="hidden lg:flex items-center gap-5">
            
            {/* Guest & Customer & Admin: Marketplace */}
            {(role === 'GUEST' || role === 'CUSTOMER' || role === 'LOGISTICS' || role === 'ADMIN') && (
              <Link
                to="/marketplace"
                className="text-sm font-semibold text-stone-700 hover:text-amber-700 transition flex items-center gap-1.5"
              >
                <Store className="w-4 h-4 text-stone-500" />
                Marketplace
              </Link>
            )}

            {/* Customer: My Orders & Delivery */}
            {role === 'CUSTOMER' && (
              <Link
                to="/logistics"
                className="text-sm font-semibold text-stone-700 hover:text-blue-700 transition flex items-center gap-1.5"
              >
                <Package className="w-4 h-4 text-blue-600" />
                My Orders & Delivery
              </Link>
            )}

            {/* Entrepreneur Only: Studio (Products, AI Branding, Docs) */}
            {role === 'ENTREPRENEUR' && (
              <>
                <Link
                  to="/entrepreneur"
                  className="text-sm font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 hover:bg-emerald-100 transition flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  My Enterprise Studio
                </Link>
                <Link
                  to="/logistics"
                  className="text-sm font-semibold text-stone-700 hover:text-blue-700 transition flex items-center gap-1.5"
                >
                  <Truck className="w-4 h-4 text-blue-600" />
                  Product Pickups
                </Link>
              </>
            )}

            {/* Logistics Partner Only: Driver Console */}
            {role === 'LOGISTICS' && (
              <Link
                to="/logistics"
                className="text-sm font-bold text-blue-800 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200 hover:bg-blue-100 transition flex items-center gap-1.5"
              >
                <Truck className="w-4 h-4 text-blue-600" />
                Logistics Driver Console
              </Link>
            )}

            {/* Admin Only: Moderation Queue */}
            {role === 'ADMIN' && (
              <Link
                to="/admin"
                className="text-sm font-bold text-purple-800 bg-purple-50 px-3 py-1.5 rounded-lg border border-purple-200 hover:bg-purple-100 transition flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4 text-purple-600" />
                Admin Governance Queue
              </Link>
            )}

            {/* QR Trust Portal (Available to Guest, Customer, Entrepreneur, Admin) */}
            {role !== 'LOGISTICS' && (
              <Link
                to="/verify"
                className="text-sm font-semibold text-stone-700 hover:text-amber-700 transition flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                QR Trust Portal
              </Link>
            )}
          </nav>

          {/* Right Action Tools */}
          <div className="flex items-center gap-3">
            
            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}
              className="px-2.5 py-1.5 rounded-lg border border-stone-300 text-xs font-bold text-stone-700 hover:bg-stone-100 transition flex items-center gap-1.5"
              title="Toggle Language / भाषा बदला"
            >
              <Globe className="w-3.5 h-3.5 text-amber-600" />
              {language === 'en' ? 'मराठी' : 'English'}
            </button>

            {/* Shopping Cart (Customer / Guest) */}
            {(role === 'GUEST' || role === 'CUSTOMER') && (
              <Link
                to="/cart"
                className="relative p-2 text-stone-700 hover:text-amber-700 transition"
                aria-label="Cart"
              >
                <ShoppingBag className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center shadow">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            {/* User Account Dropdown */}
            {user ? (
              <div
                ref={userMenuRef}
                className="relative"
                onMouseEnter={() => setUserDropdownOpen(true)}
                onMouseLeave={() => setUserDropdownOpen(false)}
              >
                <button
                  onClick={() => setUserDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-stone-100 border border-stone-200 text-xs font-bold text-stone-800 hover:bg-stone-200 transition"
                  title="Click or hover to view profile / sign out"
                >
                  <User className="w-4 h-4 text-amber-700" />
                  <span className="max-w-[110px] truncate">{user.name}</span>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 top-full pt-1.5 w-56 z-50">
                    <div className="bg-white rounded-xl shadow-xl border border-stone-200 py-2">
                      <div className="px-4 py-2 border-b border-stone-100">
                        <p className="text-[10px] text-stone-400 font-semibold uppercase">Logged in as</p>
                        <p className="text-xs font-extrabold text-stone-900 truncate">{user.name}</p>
                        <p className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 inline-block mt-1">
                          {user.role}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          logout();
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2 transition"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out Account
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold shadow-sm transition"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-stone-600 hover:text-stone-900"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 px-4 py-4 space-y-3">
          <form onSubmit={handleSearchSubmit} className="mb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-stone-100 border border-stone-300 rounded-lg text-sm"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            </div>
          </form>

          {(role === 'GUEST' || role === 'CUSTOMER' || role === 'ADMIN') && (
            <Link
              to="/marketplace"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-stone-100 font-semibold text-stone-700"
            >
              Marketplace
            </Link>
          )}

          {role === 'ENTREPRENEUR' && (
            <Link
              to="/entrepreneur"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg bg-emerald-50 text-emerald-800 font-bold"
            >
              My Enterprise Studio
            </Link>
          )}

          {(role === 'CUSTOMER' || role === 'ENTREPRENEUR' || role === 'LOGISTICS') && (
            <Link
              to="/logistics"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-stone-100 font-semibold text-stone-700"
            >
              {role === 'CUSTOMER' ? 'My Orders Delivery' : role === 'ENTREPRENEUR' ? 'Product Pickups' : 'Driver Console'}
            </Link>
          )}

          {role === 'ADMIN' && (
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg bg-purple-50 text-purple-700 font-bold"
            >
              Admin Governance Queue
            </Link>
          )}

          {!user && (
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg bg-amber-600 text-white font-bold text-center"
            >
              Sign In
            </Link>
          )}
        </div>
      )}
    </header>
  );
};
