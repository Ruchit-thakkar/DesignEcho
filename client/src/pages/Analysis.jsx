import React, { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import UploadModule from '../components/UploadModule';
import AnalysisProgress from '../components/AnalysisProgress';
import AnalysisResults from '../components/AnalysisResults';
import PromptBuilder from '../components/PromptBuilder';
import RefinementChat from '../components/RefinementChat';
import ExportOptions from '../components/ExportOptions';

const Analysis = () => {
  const { uploadedImageUrl, analysisResult, resetStore } = useAppStore();

  useEffect(() => {
    // Reset store when leaving page
    return () => resetStore();
  }, [resetStore]);

  return (
    <div className="py-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Upload & Progress (40%) */}
        <div className="w-full lg:w-[40%] flex flex-col gap-6">
          <div className="glass-card p-6 sticky top-24">
            <h2 className="text-2xl font-bold text-[var(--color-stormy)] mb-4">Design Input</h2>
            <UploadModule />
            
            {uploadedImageUrl && (
              <div className="mt-6 border border-[var(--color-stormy)]/10 rounded-xl overflow-hidden shadow-sm">
                <img 
                  src={uploadedImageUrl} 
                  alt="Uploaded Design" 
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
            
            <AnalysisProgress />
          </div>
        </div>

        {/* Right Side: Results & Builder (60%) */}
        <div className="w-full lg:w-[60%] flex flex-col gap-6">
          {!analysisResult ? (
            <div className="h-full min-h-[400px] glass-card flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 rounded-full bg-[var(--color-pearl)]/20 flex items-center justify-center mb-4">
                 <span className="text-3xl">✨</span>
              </div>
              <h3 className="text-xl font-bold text-[var(--color-stormy)]">Awaiting Design</h3>
              <p className="text-[var(--color-stormy)]/70 mt-2 max-w-sm">
                Upload a design on the left to instantly uncover colors, typography, layout mapping, and AI recreation prompts.
              </p>
            </div>
          ) : (
            <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-700">
              <AnalysisResults />
              
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                 <PromptBuilder />
                 <RefinementChat />
              </div>
              
              <ExportOptions />
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Analysis;
