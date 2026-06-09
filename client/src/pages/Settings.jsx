import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Bell, ShieldAlert, Cpu, Eye, Save } from 'lucide-react';

const Settings = () => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [marketingMails, setMarketingMails] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [modelType, setModelType] = useState('flash');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card bg-white/50 backdrop-blur-xl border border-white/60 shadow-2xl rounded-3xl p-8 sm:p-12 space-y-8"
      >
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-[var(--color-stormy)]/10 text-[var(--color-stormy)]">
            <SettingsIcon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-[var(--color-stormy)]">Account Settings</h1>
            <p className="text-[var(--color-stormy)]/70 mt-1">Configure your personal preferences and engine tuning.</p>
          </div>
        </div>

        <hr className="border-white/40" />

        <div className="space-y-6">
          {/* Notifications */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[var(--color-stormy)] flex items-center gap-2">
              <Bell className="w-5 h-5 text-[var(--color-tangerine)]" />
              Notifications
            </h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 rounded-2xl bg-white/40 border border-white/30 cursor-pointer">
                <div>
                  <span className="font-semibold block text-[var(--color-stormy)]">Email Updates</span>
                  <span className="text-xs text-[var(--color-stormy)]/70">Receive reports when a design analysis is completed.</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={emailNotifications} 
                  onChange={(e) => setEmailNotifications(e.target.checked)}
                  className="w-5 h-5 accent-[var(--color-stormy)] cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-4 rounded-2xl bg-white/40 border border-white/30 cursor-pointer">
                <div>
                  <span className="font-semibold block text-[var(--color-stormy)]">Product Tips & Features</span>
                  <span className="text-xs text-[var(--color-stormy)]/70">Occasional announcements about new features or prompt tactics.</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={marketingMails} 
                  onChange={(e) => setMarketingMails(e.target.checked)}
                  className="w-5 h-5 accent-[var(--color-stormy)] cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Engine Settings */}
          <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-[var(--color-stormy)] flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[var(--color-tangerine)]" />
              Engine Preferences
            </h3>
            <div className="p-4 rounded-2xl bg-white/40 border border-white/30 space-y-4">
              <div>
                <span className="font-semibold block text-[var(--color-stormy)]">AI Prompt Model</span>
                <span className="text-xs text-[var(--color-stormy)]/70">Choose the model that generates your UI extraction outputs.</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'flash', label: 'Gemini Flash', desc: 'Fast & responsive' },
                  { id: 'pro', label: 'Gemini Pro', desc: 'Intense reasoning' },
                  { id: 'ultra', label: 'Gemini Ultra', desc: 'Maximum detail' }
                ].map((model) => (
                  <button
                    key={model.id}
                    onClick={() => setModelType(model.id)}
                    className={`p-3 rounded-xl border text-left transition-all duration-300 ${
                      modelType === model.id 
                        ? 'border-[var(--color-stormy)] bg-[var(--color-stormy)]/10 text-[var(--color-stormy)] font-bold' 
                        : 'border-white/50 bg-white/20 hover:bg-white/40 text-[var(--color-stormy)]/80'
                    }`}
                  >
                    <span className="block text-sm">{model.label}</span>
                    <span className="block text-[10px] opacity-70 font-normal">{model.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Accessibility & View */}
          <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-[var(--color-stormy)] flex items-center gap-2">
              <Eye className="w-5 h-5 text-[var(--color-tangerine)]" />
              Accessibility & View
            </h3>
            <label className="flex items-center justify-between p-4 rounded-2xl bg-white/40 border border-white/30 cursor-pointer">
              <div>
                <span className="font-semibold block text-[var(--color-stormy)]">High Contrast Colors</span>
                <span className="text-xs text-[var(--color-stormy)]/70">Adapt elements to be more readable with higher luminosity.</span>
              </div>
              <input 
                type="checkbox" 
                checked={highContrast} 
                onChange={(e) => setHighContrast(e.target.checked)}
                className="w-5 h-5 accent-[var(--color-stormy)] cursor-pointer"
              />
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-white/30">
          <span className="text-xs text-green-600 font-semibold h-4">
            {saved && "Settings saved successfully!"}
          </span>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 bg-[var(--color-stormy)] text-white px-6 py-3 rounded-xl font-bold hover:bg-[var(--color-stormy)]/90 transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Settings;
