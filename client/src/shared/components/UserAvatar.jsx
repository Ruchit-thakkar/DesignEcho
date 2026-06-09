import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Settings, LogOut, ChevronDown, AlertCircle, Loader2 } from 'lucide-react';
import { useAuthStore } from '../../features/auth/store/useAuthStore';

const UserAvatar = () => {
  const { user, logout } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState(null);
  const [imgError, setImgError] = useState(false);
  const [imgLoading, setImgLoading] = useState(true);

  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const modalRef = useRef(null);
  const cancelBtnRef = useRef(null);
  const confirmBtnRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard navigation & accessibility for dropdown and modal
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (showLogoutModal) {
          setShowLogoutModal(false);
          buttonRef.current?.focus();
        } else if (isOpen) {
          setIsOpen(false);
          buttonRef.current?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, showLogoutModal]);

  // Focus trap for modal accessibility
  useEffect(() => {
    if (showLogoutModal) {
      // Focus on the cancel button when the modal opens for safety
      setTimeout(() => {
        cancelBtnRef.current?.focus();
      }, 50);

      const handleTabKey = (e) => {
        if (e.key === 'Tab') {
          const focusableElements = [cancelBtnRef.current, confirmBtnRef.current];
          const activeElement = document.activeElement;

          if (e.shiftKey) {
            // Shift + Tab: Go backward
            if (activeElement === focusableElements[0]) {
              focusableElements[1]?.focus();
              e.preventDefault();
            }
          } else {
            // Tab: Go forward
            if (activeElement === focusableElements[1]) {
              focusableElements[0]?.focus();
              e.preventDefault();
            }
          }
        }
      };

      document.addEventListener('keydown', handleTabKey);
      return () => document.removeEventListener('keydown', handleTabKey);
    }
  }, [showLogoutModal]);

  const handleLogoutInitiate = () => {
    setIsOpen(false);
    setLogoutError(null);
    setShowLogoutModal(true);
  };

  const handleLogoutConfirm = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    setLogoutError(null);
    try {
      await logout();
      setShowLogoutModal(false);
      navigate('/');
    } catch (err) {
      console.error('Logout error:', err);
      setLogoutError(err.response?.data?.error || 'Failed to logout. Please try again.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (!user) return null;

  // Initials for fallback avatar
  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  const hasAvatar = user.avatar && !imgError;

  return (
    <div className="relative inline-block text-left">
      {/* Avatar Button */}
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label="User menu"
        className="flex items-center gap-2 p-1 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-stormy)]/50 focus:ring-offset-2 active:scale-95 group cursor-pointer"
      >
        <div className="relative w-9 h-9 rounded-full overflow-hidden flex items-center justify-center bg-[var(--color-stormy)] text-white font-semibold text-sm shadow-inner transition-transform group-hover:scale-105">
          {hasAvatar ? (
            <>
              {imgLoading && (
                <div className="absolute inset-0 bg-white/10 animate-pulse flex items-center justify-center">
                  <span className="text-[10px] text-white/70">...</span>
                </div>
              )}
              <img
                src={user.avatar}
                alt={user.name}
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  imgLoading ? 'opacity-0' : 'opacity-100'
                }`}
                onLoad={() => setImgLoading(false)}
                onError={() => {
                  setImgError(true);
                  setImgLoading(false);
                }}
              />
            </>
          ) : (
            <span className="tracking-wider">{getInitials(user.name)}</span>
          )}
        </div>
        
        <span className="hidden sm:inline-block text-sm font-semibold text-[var(--color-stormy)] px-1 group-hover:text-[var(--color-tangerine)] transition-colors">
          {user.name.split(' ')[0]}
        </span>
        
        <ChevronDown 
          className={`w-4 h-4 text-[var(--color-stormy)]/70 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-[var(--color-tangerine)]' : 'group-hover:text-[var(--color-tangerine)]'
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            role="menu"
            aria-orientation="vertical"
            className="absolute right-0 mt-3 w-56 origin-top-right rounded-2xl border border-white/40 bg-white/70 backdrop-blur-xl p-2 shadow-2xl ring-1 ring-black/5 focus:outline-none z-50"
          >
            {/* User Info Section */}
            <div className="px-4 py-3 border-b border-gray-100/60 mb-1">
              <p className="text-xs text-[var(--color-stormy)]/60 font-medium">Signed in as</p>
              <p className="text-sm font-bold text-[var(--color-stormy)] truncate">{user.name}</p>
              <p className="text-xs text-[var(--color-stormy)]/70 truncate">{user.email}</p>
            </div>

            {/* Menu Items */}
            <div className="space-y-1">
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                role="menuitem"
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-[var(--color-stormy)] hover:bg-[var(--color-stormy)] hover:text-white transition-all duration-200 group"
              >
                <User className="w-4 h-4 text-[var(--color-stormy)]/75 group-hover:text-white transition-colors" />
                View Profile
              </Link>
              
              <Link
                to="/settings"
                onClick={() => setIsOpen(false)}
                role="menuitem"
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-[var(--color-stormy)] hover:bg-[var(--color-stormy)] hover:text-white transition-all duration-200 group"
              >
                <Settings className="w-4 h-4 text-[var(--color-stormy)]/75 group-hover:text-white transition-colors" />
                Settings
              </Link>

              <hr className="border-gray-100/60 my-1" />

              <button
                onClick={handleLogoutInitiate}
                role="menuitem"
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-all duration-200 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Logout Confirmation Modal Overlay */}
      <AnimatePresence>
        {showLogoutModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => {
                if (!isLoggingOut) setShowLogoutModal(false);
              }}
            />

            {/* Modal Card */}
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', duration: 0.35 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="logout-modal-title"
              aria-describedby="logout-modal-desc"
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/50 bg-white/85 backdrop-blur-xl p-6 shadow-2xl z-10"
            >
              <div className="flex flex-col items-center text-center">
                {/* Visual Icon Header */}
                <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mb-4 border border-rose-100">
                  <LogOut className="w-6 h-6 animate-pulse" />
                </div>

                <h3 
                  id="logout-modal-title" 
                  className="text-xl font-extrabold text-[var(--color-stormy)]"
                >
                  Confirm Logout
                </h3>
                
                <p 
                  id="logout-modal-desc" 
                  className="text-sm text-[var(--color-stormy)]/80 mt-2 max-w-xs leading-relaxed"
                >
                  Are you sure you want to log out? Any unsaved analysis settings or builder state might be lost.
                </p>

                {logoutError && (
                  <div className="mt-3 flex items-center gap-2 text-rose-600 bg-rose-50 border border-rose-100 px-4 py-2.5 rounded-2xl text-xs font-semibold w-full text-left">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{logoutError}</span>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-3 mt-6 w-full">
                  <button
                    ref={cancelBtnRef}
                    disabled={isLoggingOut}
                    onClick={() => setShowLogoutModal(false)}
                    className="flex-1 px-4 py-3 rounded-2xl border border-gray-200 text-sm font-bold text-[var(--color-stormy)]/85 hover:bg-white/60 transition-colors disabled:opacity-50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--color-stormy)]/20"
                  >
                    Cancel
                  </button>
                  
                  <button
                    ref={confirmBtnRef}
                    disabled={isLoggingOut}
                    onClick={handleLogoutConfirm}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold transition-all shadow-md active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500/35"
                  >
                    {isLoggingOut ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Logging Out...
                      </>
                    ) : (
                      'Confirm Logout'
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserAvatar;
