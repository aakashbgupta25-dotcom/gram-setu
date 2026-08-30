import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';
import { ShieldCheck, UserCheck, Truck, Store, UserX } from 'lucide-react';

export const RoleDemoBar: React.FC = () => {
  const { user, switchRoleDemo, logout } = useAuth();

  const currentRole: Role | 'GUEST' = user ? user.role : 'GUEST';

  return (
    <div className="bg-stone-900 text-stone-200 text-xs py-1.5 px-4 flex flex-wrap items-center justify-between border-b border-stone-800">
      <div className="flex items-center gap-2">
        <span className="font-semibold text-amber-400 uppercase tracking-wider text-[10px] bg-amber-950 px-2 py-0.5 rounded border border-amber-800/50">
          Demo Mode
        </span>
        <span className="text-stone-400 hidden sm:inline">Active View:</span>
        <span className="font-bold text-white flex items-center gap-1.5 bg-stone-800 px-2 py-0.5 rounded">
          {currentRole === 'ADMIN' && <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />}
          {currentRole === 'ENTREPRENEUR' && <Store className="w-3.5 h-3.5 text-emerald-400" />}
          {currentRole === 'LOGISTICS' && <Truck className="w-3.5 h-3.5 text-blue-400" />}
          {currentRole === 'CUSTOMER' && <UserCheck className="w-3.5 h-3.5 text-amber-400" />}
          {currentRole === 'GUEST' && <UserX className="w-3.5 h-3.5 text-stone-400" />}
          {currentRole}
        </span>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        <span className="text-stone-400 text-[11px] mr-1 hidden md:inline">Switch Role:</span>
        
        <button
          onClick={() => switchRoleDemo('CUSTOMER')}
          className={`px-2 py-1 rounded transition text-[11px] font-medium ${
            currentRole === 'CUSTOMER'
              ? 'bg-amber-600 text-white'
              : 'bg-stone-800 hover:bg-stone-700 text-stone-300'
          }`}
        >
          Customer
        </button>

        <button
          onClick={() => switchRoleDemo('ENTREPRENEUR')}
          className={`px-2 py-1 rounded transition text-[11px] font-medium ${
            currentRole === 'ENTREPRENEUR'
              ? 'bg-emerald-600 text-white'
              : 'bg-stone-800 hover:bg-stone-700 text-stone-300'
          }`}
        >
          Entrepreneur
        </button>

        <button
          onClick={() => switchRoleDemo('LOGISTICS')}
          className={`px-2 py-1 rounded transition text-[11px] font-medium ${
            currentRole === 'LOGISTICS'
              ? 'bg-blue-600 text-white'
              : 'bg-stone-800 hover:bg-stone-700 text-stone-300'
          }`}
        >
          Logistics
        </button>

        <button
          onClick={() => switchRoleDemo('ADMIN')}
          className={`px-2 py-1 rounded transition text-[11px] font-medium ${
            currentRole === 'ADMIN'
              ? 'bg-purple-600 text-white'
              : 'bg-stone-800 hover:bg-stone-700 text-stone-300'
          }`}
        >
          Admin
        </button>

        {user && (
          <button
            onClick={logout}
            className="ml-2 text-rose-400 hover:text-rose-300 text-[11px] underline"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
};
