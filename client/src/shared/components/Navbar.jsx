import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../features/auth/store/useAuthStore';
import UserAvatar from './UserAvatar';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { isAuthenticated, user, isLoading, error } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll detection for dynamic navbar styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on path changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const renderTokens = () => {
    if (isLoading) {
      return (
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/20 animate-pulse text-xs font-semibold text-[var(--color-stormy)]/60">
          <Sparkles className="w-3.5 h-3.5 animate-spin" />
          <span>Tokens...</span>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-100 text-xs font-semibold text-rose-600">
          <span>Error</span>
        </div>
      );
    }

    if (!user) return null;

    const balance = user.tokenBalance !== undefined ? user.tokenBalance : 9;
    
    let style = 'bg-emerald-50 border-emerald-150 text-emerald-700';
    let label = `${balance} Tokens`;

    if (balance === 3) {
      style = 'bg-amber-50 border-amber-250 text-amber-700 font-bold animate-pulse';
      label = '3 Tokens Left';
    } else if (balance === 0) {
      style = 'bg-rose-50 border-rose-250 text-rose-600 font-bold';
      label = '0 Tokens Remaining';
    }

    return (
      <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all duration-300 ${style}`}>
        <Sparkles className={`w-3.5 h-3.5 ${balance > 0 ? 'text-amber-500' : 'text-rose-400'}`} />
        <span>{label}</span>
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-6 lg:px-8 pt-4 pb-2 transition-all duration-300">
      <div 
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/70 backdrop-blur-xl border-white/50 shadow-lg' 
            : 'bg-white/40 backdrop-blur-md border-white/30 shadow-sm'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-6">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[var(--color-stormy)] to-[var(--color-tangerine)] flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-110 duration-300">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="flex items-center text-xl tracking-tight font-extrabold">
              <span className="text-[var(--color-stormy)] transition-colors group-hover:text-[var(--color-tangerine)]">Design</span>
              <span className="text-[var(--color-tangerine)] transition-colors group-hover:text-[var(--color-stormy)]">Echo</span>
            </span>
          </Link>
          
          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 font-semibold text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 rounded-xl transition-all duration-300 hover:text-[var(--color-tangerine)] ${
                  isActive(link.path) 
                    ? 'text-[var(--color-tangerine)]' 
                    : 'text-[var(--color-stormy)]/85 hover:bg-white/40'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <motion.span 
                    layoutId="activeNavIndicator"
                    className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-[var(--color-tangerine)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop / Core Controls & Avatar */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                {/* Token balance pill for desktop */}
                <div className="hidden sm:block">
                  {renderTokens()}
                </div>
                <Link 
                  to="/workspace" 
                  className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    isActive('/workspace')
                      ? 'bg-[var(--color-stormy)] text-white shadow-md'
                      : 'border border-[var(--color-stormy)]/30 text-[var(--color-stormy)] hover:bg-[var(--color-stormy)] hover:text-white'
                  }`}
                >
                  Workspace
                </Link>
                <UserAvatar />
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-3">
                <Link 
                  to="/login" 
                  className="px-4 py-2 text-sm font-semibold text-[var(--color-stormy)] hover:text-[var(--color-tangerine)] transition-colors"
                >
                  Log In
                </Link>
                <Link 
                  to="/register" 
                  className="px-5 py-2 rounded-xl bg-[var(--color-stormy)] text-white text-sm font-semibold hover:bg-[var(--color-stormy)]/95 transition-all hover:scale-[1.02] shadow-md hover:shadow-lg"
                >
                  Try Free
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-[var(--color-stormy)] hover:bg-white/50 transition-colors md:hidden focus:outline-none focus:ring-2 focus:ring-[var(--color-stormy)]/30"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden border-t border-white/20 bg-white/10 backdrop-blur-xl rounded-b-2xl"
            >
              <div className="flex flex-col gap-2 p-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                      isActive(link.path)
                        ? 'bg-[var(--color-stormy)] text-white shadow-sm'
                        : 'text-[var(--color-stormy)] hover:bg-white/40'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                
                {/* Mobile View Authentication Controls */}
                {!isAuthenticated ? (
                  <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-white/20">
                    <Link
                      to="/login"
                      className="px-4 py-2.5 rounded-xl text-center text-sm font-semibold text-[var(--color-stormy)] hover:bg-white/40 transition-colors"
                    >
                      Log In
                    </Link>
                    <Link
                      to="/register"
                      className="px-4 py-2.5 rounded-xl text-center text-sm font-semibold bg-[var(--color-stormy)] text-white hover:bg-[var(--color-stormy)]/90 transition-colors"
                    >
                      Try Free
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-white/20">
                    {/* Token balance display for mobile */}
                    <div className="flex items-center justify-between px-4 py-2">
                      <span className="text-sm font-semibold text-[var(--color-stormy)]/70">Remaining Tokens</span>
                      {renderTokens()}
                    </div>
                    <Link
                      to="/workspace"
                      className={`px-4 py-2.5 rounded-xl text-center text-sm font-semibold transition-colors sm:hidden ${
                        isActive('/workspace')
                          ? 'bg-[var(--color-stormy)] text-white'
                          : 'border border-[var(--color-stormy)]/20 text-[var(--color-stormy)] hover:bg-white/40'
                      }`}
                    >
                      Workspace
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;

