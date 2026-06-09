import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, Loader2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useAuthStore } from '../features/auth/store/useAuthStore';
import { uploadDesign } from '../services/api';
import { socket } from '../services/socket';

const UploadModule = () => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [cooldown, setCooldown] = useState(0);
  const [error, setError] = useState('');
  
  const fileInputRef = useRef(null);
  const isRequestingRef = useRef(false);
  
  const { user, updateTokenBalance } = useAuthStore();
  const { 
    isAnalyzing, 
    setIsAnalyzing, 
    setUploadedImageUrl, 
    setAnalysisResult, 
    setAnalysisProgress 
  } = useAppStore();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    setError('');
    if (!selectedFile) return;
    
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (!validTypes.includes(selectedFile.type)) {
      setError('Please upload a PNG, JPG, JPEG, or WEBP image.');
      return;
    }
    
    if (selectedFile.size > 20 * 1024 * 1024) {
      setError('Image must be less than 20MB.');
      return;
    }
    
    setFile(selectedFile);
    // Create local preview immediately
    const objectUrl = URL.createObjectURL(selectedFile);
    setUploadedImageUrl(objectUrl);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!file || cooldown > 0 || isAnalyzing || isRequestingRef.current) return;
    
    setError('');

    // Pre-validate token balance locally
    const currentTokens = user?.tokenBalance !== undefined ? user.tokenBalance : 9;
    if (currentTokens < 3) {
      setError('Insufficient tokens. Please wait for the weekly refresh.');
      return;
    }

    isRequestingRef.current = true;
    setIsAnalyzing(true);
    setAnalysisResult(null);
    setAnalysisProgress('Preparing image...');
    
    try {
      const response = await uploadDesign(file, socket.id);
      setAnalysisResult(response.analysis);
      
      // Update token balance in store with values from response
      if (response.tokenBalance !== undefined) {
        updateTokenBalance(response.tokenBalance);
      }
      
      startCooldown();
    } catch (err) {
      setError(err.message || 'Failed to analyze design.');
      setIsAnalyzing(false);
    } finally {
      isRequestingRef.current = false;
    }
  };

  const startCooldown = () => {
    setCooldown(10);
    const interval = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsAnalyzing(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const currentTokens = user?.tokenBalance !== undefined ? user.tokenBalance : 9;
  const hasEnoughTokens = currentTokens >= 3;
  const isButtonDisabled = !file || isAnalyzing || cooldown > 0 || !hasEnoughTokens;

  const getButtonContent = () => {
    if (isAnalyzing && cooldown === 0) {
      return (
        <span className="flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          Analyzing...
        </span>
      );
    }
    
    if (cooldown > 0) {
      return `Ready again in ${cooldown}s`;
    }

    if (!hasEnoughTokens) {
      return 'Insufficient Tokens (Need 3 Tokens)';
    }

    return 'Analyze Design • 3 Tokens';
  };

  return (
    <div className="flex flex-col gap-6">
      <div 
        className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-2xl transition-colors ${
          dragActive ? 'border-[var(--color-tangerine)] bg-[var(--color-tangerine)]/5' : 'border-[var(--color-stormy)]/20 bg-white/40'
        } hover:bg-white/60`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/png, image/jpeg, image/jpg, image/webp"
          onChange={handleChange}
        />
        
        {file ? (
          <div className="flex flex-col items-center gap-4 text-center p-4">
             <ImageIcon className="w-12 h-12 text-[var(--color-pearl)]" />
             <p className="font-medium text-[var(--color-stormy)] line-clamp-1">{file.name}</p>
             <button 
                onClick={() => fileInputRef.current?.click()}
                className="text-sm text-[var(--color-tangerine)] font-medium hover:underline"
             >
                Change Image
             </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 text-center">
            <UploadCloud className="w-12 h-12 text-[var(--color-stormy)]/50" />
            <div className="space-y-1 text-sm text-[var(--color-stormy)]/70">
              <p className="font-semibold text-[var(--color-stormy)] text-base">Click to upload or drag and drop</p>
              <p>PNG, JPG, WEBP (Max 20MB)</p>
            </div>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-2 rounded-full bg-[var(--color-pearl)] text-white text-sm font-medium hover:bg-[var(--color-stormy)] transition-colors"
            >
              Select File
            </button>
          </div>
        )}
      </div>

      {error && <p className="text-red-500 text-sm font-medium text-center">{error}</p>}

      <button
        onClick={handleAnalyze}
        disabled={isButtonDisabled}
        title="This action consumes 3 tokens."
        className="w-full py-4 rounded-xl font-bold text-white transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed bg-[var(--color-stormy)] hover:bg-[var(--color-stormy)]/90 cursor-pointer"
      >
        {getButtonContent()}
      </button>
    </div>
  );
};

export default UploadModule;
