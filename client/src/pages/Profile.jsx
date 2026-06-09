import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from '../features/auth/store/useAuthStore';
import { Mail, User, Calendar, Shield, Camera, Sparkles } from 'lucide-react';

const Profile = () => {
  const { user } = useAuthStore();
  const [imgError, setImgError] = useState(false);

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="glass-card p-8 text-center max-w-sm">
          <p className="text-lg font-bold text-[var(--color-stormy)]">Please log in to view your profile.</p>
        </div>
      </div>
    );
  }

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
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card overflow-hidden bg-white/50 backdrop-blur-xl border border-white/60 shadow-2xl rounded-3xl"
      >
        {/* Banner with Gradient */}
        <div className="h-48 bg-gradient-to-r from-[var(--color-stormy)] to-[var(--color-tangerine)] relative">
          <div className="absolute -bottom-16 left-8 sm:left-12">
            <div className="relative w-32 h-32 rounded-full border-4 border-white bg-[var(--color-stormy)] text-white text-3xl font-extrabold flex items-center justify-center shadow-lg overflow-hidden group">
              {hasAvatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-full h-full object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <span>{getInitials(user.name)}</span>
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="pt-20 pb-12 px-8 sm:px-12 space-y-8">
          <div>
            <h1 className="text-3xl font-extrabold text-[var(--color-stormy)] flex items-center gap-2">
              {user.name}
              <span className="bg-[var(--color-tangerine)]/15 text-[var(--color-tangerine)] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {user.role || 'User'}
              </span>
            </h1>
            <p className="text-[var(--color-stormy)]/70 mt-1">Manage your personal information and preferences.</p>
          </div>

          <hr className="border-white/40" />

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/40 border border-white/30">
              <div className="p-3 rounded-xl bg-[var(--color-stormy)]/10 text-[var(--color-stormy)]">
                <User className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-[var(--color-stormy)]/60 font-semibold">Full Name</p>
                <p className="text-base font-bold text-[var(--color-stormy)]">{user.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/40 border border-white/30">
              <div className="p-3 rounded-xl bg-[var(--color-stormy)]/10 text-[var(--color-stormy)]">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-[var(--color-stormy)]/60 font-semibold">Email Address</p>
                <p className="text-base font-bold text-[var(--color-stormy)]">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/40 border border-white/30">
              <div className="p-3 rounded-xl bg-[var(--color-stormy)]/10 text-[var(--color-stormy)]">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-[var(--color-stormy)]/60 font-semibold">Account Role</p>
                <p className="text-base font-bold text-[var(--color-stormy)] capitalize">{user.role || 'Standard User'}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/40 border border-white/30">
              <div className="p-3 rounded-xl bg-[var(--color-stormy)]/10 text-[var(--color-stormy)]">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-[var(--color-stormy)]/60 font-semibold">Member Since</p>
                <p className="text-base font-bold text-[var(--color-stormy)]">
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'June 2026'}
                </p>
              </div>
            </div>
          </div>

          {/* Prompt / Feature Hint */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[var(--color-stormy)]/5 to-[var(--color-tangerine)]/5 border border-white/40 flex items-start gap-4">
            <Sparkles className="w-6 h-6 text-[var(--color-tangerine)] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-[var(--color-stormy)]">Echo Token Usage</h4>
              <p className="text-sm text-[var(--color-stormy)]/85 mt-1">
                You are on the <span className="font-bold text-[var(--color-tangerine)]">Free tier</span>. Your tokens reset every week. Upgrade to Pro for unlimited reverse-engineering capabilities.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
