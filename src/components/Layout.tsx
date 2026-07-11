import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Menu, X, ZapOff } from 'lucide-react';
import { useState } from 'react';
import { useOffline } from '../hooks/useOffline';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isWomenHub = location.pathname === '/women';
  const isOffline = useOffline();
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Manifesto', path: '/manifesto' },
    { name: "Women's Hub", path: '/women' },
    { name: 'Codex', path: '/codex' },
    { name: 'Create', path: isAuthenticated ? '/create/app' : '/create' },
  ];

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 flex flex-col ${isWomenHub ? 'bg-[#FAF5F7] text-gray-900' : 'bg-[#0A0A0A] text-white'}`}>
      {isOffline && (
        <div className="bg-yellow-500 text-black text-xs font-bold py-1.5 px-4 flex items-center justify-center gap-2 z-[60] relative">
          <ZapOff className="w-3 h-3" />
          OFFLINE MODE ACTIVE — Local edits saved.
        </div>
      )}
      <nav className={`sticky top-0 w-full z-50 border-b backdrop-blur-md ${isWomenHub ? 'border-[#EAE0E5] bg-[#FAF5F7]/80' : 'border-white/10 bg-[#0A0A0A]/80'}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tighter">
            <Sparkles className={`w-5 h-5 ${isWomenHub ? 'text-purple-500' : 'text-white'}`} />
            JUNESTUDIOS
          </Link>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`transition-colors ${
                  location.pathname === link.path 
                    ? (isWomenHub ? 'text-purple-600' : 'text-white')
                    : (isWomenHub ? 'text-gray-500 hover:text-gray-900' : 'text-white/60 hover:text-white')
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <button 
                onClick={logout}
                className={`text-sm font-medium ${isWomenHub ? 'text-gray-600 hover:text-gray-900' : 'text-white/80 hover:text-white'}`}
              >
                Sign Out
              </button>
            ) : null}
            <Link 
              to={isAuthenticated ? "/dashboard" : "/auth"} 
              className={`text-sm px-5 py-2 rounded-full font-medium flex items-center gap-2 transition-all ${
                isWomenHub 
                  ? 'bg-purple-600 text-white hover:bg-purple-700' 
                  : 'bg-white text-black hover:bg-white/90'
              }`}
            >
              {isAuthenticated ? 'Dashboard' : 'Sign In / Join'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`md:hidden absolute top-16 w-full border-b shadow-2xl ${isWomenHub ? 'bg-[#FAF5F7] border-[#EAE0E5]' : 'bg-[#0A0A0A] border-white/10'}`}
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium ${
                    location.pathname === link.path 
                      ? (isWomenHub ? 'text-purple-600' : 'text-white')
                      : (isWomenHub ? 'text-gray-500' : 'text-white/60')
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      <main className="flex-1 flex flex-col relative">
        <Outlet />
      </main>
    </div>
  );
}
