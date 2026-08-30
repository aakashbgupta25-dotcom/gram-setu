import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  switchRoleDemo: (role: Role) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('gramsetu_token');
    const storedUser = localStorage.getItem('gramsetu_user');

    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse stored user:', e);
        localStorage.removeItem('gramsetu_token');
        localStorage.removeItem('gramsetu_user');
      }
    } else {
      // Auto-authenticate default demo customer on initial load
      switchRoleDemo('CUSTOMER');
    }
    setIsLoading(false);
  }, []);

  const login = (newToken: string, newUser: User) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('gramsetu_token', newToken);
    localStorage.setItem('gramsetu_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('gramsetu_token');
    localStorage.removeItem('gramsetu_user');
  };

  // Demo helper to seamlessly switch roles using seeded DB credentials & real backend JWT tokens
  const switchRoleDemo = async (role: Role) => {
    const seedCreds: Record<Role, { email: string; password: string }> = {
      CUSTOMER: { email: 'rahul@gmail.com', password: 'Password123!' },
      ENTREPRENEUR: { email: 'savita@gramsetu.in', password: 'Password123!' },
      LOGISTICS: { email: 'logistics@gramsetu.in', password: 'Password123!' },
      ADMIN: { email: 'admin@gramsetu.in', password: 'Password123!' },
    };

    try {
      const { email, password } = seedCreds[role];
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok && data.success && data.data) {
        login(data.data.token, data.data.user);
      }
    } catch (e) {
      console.error('Role demo switch login failed:', e);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        logout,
        switchRoleDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
