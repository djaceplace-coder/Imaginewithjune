import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  role: 'user' | 'creator' | 'business' | 'admin' | null;
  login: (role: 'user' | 'creator' | 'business' | 'admin') => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState<'user' | 'creator' | 'business' | 'admin' | null>(null);

  // In a real app, this would check Supabase/localStorage
  useEffect(() => {
    const savedAuth = localStorage.getItem('junestudios_auth');
    const savedRole = localStorage.getItem('junestudios_role');
    if (savedAuth === 'true' && savedRole) {
      setIsAuthenticated(true);
      setRole(savedRole as any);
    }
  }, []);

  const login = (newRole: 'user' | 'creator' | 'business' | 'admin') => {
    setIsAuthenticated(true);
    setRole(newRole);
    localStorage.setItem('junestudios_auth', 'true');
    localStorage.setItem('junestudios_role', newRole);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setRole(null);
    localStorage.removeItem('junestudios_auth');
    localStorage.removeItem('junestudios_role');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
