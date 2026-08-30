import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';
import {
  Lock,
  Mail,
  User,
  Store,
  Truck,
  ShieldCheck,
  Building2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [isLoginView, setIsLoginView] = useState(true);
  const [selectedRole, setSelectedRole] = useState<Role>('CUSTOMER');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Form Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [village, setVillage] = useState('Mahabaleshwar');
  const [district, setDistrict] = useState('Satara');
  const [description, setDescription] = useState('');

  // Preset role email hints
  const rolePresets: Record<Role, { name: string; email: string; desc: string; redirect: string }> = {
    CUSTOMER: {
      name: 'Customer Account',
      email: 'rahul@gmail.com',
      desc: 'Discover & purchase verified rural products',
      redirect: '/marketplace',
    },
    ENTREPRENEUR: {
      name: 'Rural Entrepreneur',
      email: 'savita@gramsetu.in',
      desc: 'List products, AI branding, upload FSSAI proof',
      redirect: '/entrepreneur',
    },
    LOGISTICS: {
      name: 'Logistics Partner',
      email: 'logistics@gramsetu.in',
      desc: 'Driver console for tracking & delivery milestones',
      redirect: '/logistics',
    },
    ADMIN: {
      name: 'Quality Verification Lead',
      email: 'admin@gramsetu.in',
      desc: 'Approve product listings, audit proofs & logs',
      redirect: '/admin',
    },
  };

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role);
    setEmail(rolePresets[role].email);
    setPassword('');
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);

    try {
      const endpoint = isLoginView ? '/api/auth/login' : '/api/auth/register';
      const body = isLoginView
        ? { email, password }
        : {
            email,
            password,
            name,
            phone,
            role: selectedRole,
            businessName,
            village,
            district,
            description,
          };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Authentication failed. Please check credentials.');
      }

      login(data.data.token, data.data.user);

      // Redirect based on user role
      const userRole = data.data.user.role as Role;
      navigate(rolePresets[userRole]?.redirect || '/marketplace');
    } catch (err: any) {
      setError(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 bg-gradient-to-br from-stone-900 via-amber-950/30 to-emerald-950/40">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden">
        
        {/* Left Side: Role Selector */}
        <div className="md:col-span-5 bg-gradient-to-br from-stone-900 via-amber-950 to-emerald-950 p-8 text-white flex flex-col justify-between space-y-6">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-amber-600 text-white font-black flex items-center justify-center text-base shadow">
                GS
              </div>
              <span className="font-extrabold text-xl tracking-tight">GramSetu Portal</span>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed">
              Secure authentication for Customers, Rural Entrepreneurs, Logistics Partners, and Quality Verification Leads.
            </p>

            {/* Role Badges Box */}
            <div className="pt-4 border-t border-stone-800 space-y-2.5">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">
                Select Login Role:
              </span>

              <div className="space-y-2 text-xs">
                <button
                  type="button"
                  onClick={() => handleRoleSelect('CUSTOMER')}
                  className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition ${
                    selectedRole === 'CUSTOMER'
                      ? 'bg-amber-600/30 border-amber-500 text-amber-200 font-bold'
                      : 'bg-stone-950/60 border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <User className="w-4 h-4 text-amber-400" /> Customer Portal
                  </span>
                  {selectedRole === 'CUSTOMER' && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleSelect('ENTREPRENEUR')}
                  className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition ${
                    selectedRole === 'ENTREPRENEUR'
                      ? 'bg-emerald-600/30 border-emerald-500 text-emerald-200 font-bold'
                      : 'bg-stone-950/60 border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-emerald-400" /> Rural Entrepreneur
                  </span>
                  {selectedRole === 'ENTREPRENEUR' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleSelect('LOGISTICS')}
                  className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition ${
                    selectedRole === 'LOGISTICS'
                      ? 'bg-blue-600/30 border-blue-500 text-blue-200 font-bold'
                      : 'bg-stone-950/60 border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-400" /> Logistics Partner
                  </span>
                  {selectedRole === 'LOGISTICS' && <CheckCircle2 className="w-4 h-4 text-blue-400" />}
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleSelect('ADMIN')}
                  className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition ${
                    selectedRole === 'ADMIN'
                      ? 'bg-purple-600/30 border-purple-500 text-purple-200 font-bold'
                      : 'bg-stone-950/60 border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-purple-400" /> Admin Verifier
                  </span>
                  {selectedRole === 'ADMIN' && <CheckCircle2 className="w-4 h-4 text-purple-400" />}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-800 text-[11px] text-stone-400">
            🔒 Password authentication required for all roles.
          </div>

        </div>

        {/* Right Side: Password Authentication Form */}
        <div className="md:col-span-7 p-8 flex flex-col justify-between space-y-6">
          
          <div className="space-y-4">
            
            {/* View Mode Switcher */}
            <div className="flex border-b border-stone-200 gap-6">
              <button
                type="button"
                onClick={() => {
                  setIsLoginView(true);
                  setError('');
                }}
                className={`pb-3 text-sm font-bold transition border-b-2 ${
                  isLoginView
                    ? 'border-amber-600 text-amber-700'
                    : 'border-transparent text-stone-400 hover:text-stone-700'
                }`}
              >
                Sign In ({selectedRole})
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsLoginView(false);
                  setError('');
                }}
                className={`pb-3 text-sm font-bold transition border-b-2 ${
                  !isLoginView
                    ? 'border-amber-600 text-amber-700'
                    : 'border-transparent text-stone-400 hover:text-stone-700'
                }`}
              >
                Register New Account
              </button>
            </div>

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Auth Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {!isLoginView && (
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Full Name *</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="e.g. Savita Gaikwad"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                    <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  </div>
                </div>
              )}

              <div>
                <label className="block font-bold text-stone-700 mb-1">Email Address *</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="name@gramsetu.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Enter Password *</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                </div>
              </div>

              {!isLoginView && selectedRole === 'ENTREPRENEUR' && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2">
                  <p className="font-bold text-emerald-900 text-xs flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-emerald-600" /> Rural Enterprise Information
                  </p>
                  <div>
                    <input
                      type="text"
                      placeholder="Business / SHG Collective Name"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-stone-300 rounded-lg text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Village Name"
                      value={village}
                      onChange={(e) => setVillage(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-stone-300 rounded-lg text-xs"
                    />
                    <input
                      type="text"
                      placeholder="District (e.g. Satara)"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-stone-300 rounded-lg text-xs"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center justify-center gap-2"
              >
                {loading
                  ? 'Verifying Password...'
                  : isLoginView
                  ? `Sign In as ${selectedRole}`
                  : `Register New ${selectedRole} Account`}
              </button>
            </form>

          </div>

          {/* Password Credentials Hint */}
          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 text-[11px] text-stone-600 space-y-1">
            <span className="font-bold text-stone-800">Seed Account Credentials:</span>
            <p>
              Email: <span className="font-bold text-amber-900">{email || rolePresets[selectedRole].email}</span> | Password: <span className="font-mono font-bold text-emerald-800">Password123!</span>
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
