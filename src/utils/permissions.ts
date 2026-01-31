import { User } from '@/contexts/AuthContext';

export type UserRole = 'MANAGER' | 'STORE_KEEPER';

export const canAccessDashboard = (user: User | null): boolean => {
  return user?.role === 'MANAGER';
};

export const canViewProducts = (user: User | null): boolean => {
  return user !== null; // Both roles can view
};

export const canAddEditProducts = (user: User | null): boolean => {
  return user !== null; // Both roles can add/edit
};

export const canAccessFeature = (user: User | null, requiredRole: UserRole | UserRole[]): boolean => {
  if (!user) return false;
  if (Array.isArray(requiredRole)) {
    return requiredRole.includes(user.role);
  }
  return user.role === requiredRole;
};
