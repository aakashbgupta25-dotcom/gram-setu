import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';

interface ProtectedRouteProps {
  children: JSX.Element;
  allowedRoles?: Role[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="py-20 text-center text-xs font-semibold text-stone-500">
        Verifying authorization credentials...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect user to their appropriate role home page
    const roleHome: Record<Role, string> = {
      CUSTOMER: '/marketplace',
      ENTREPRENEUR: '/entrepreneur',
      LOGISTICS: '/logistics',
      ADMIN: '/admin',
    };
    return <Navigate to={roleHome[user.role] || '/marketplace'} replace />;
  }

  return children;
};
