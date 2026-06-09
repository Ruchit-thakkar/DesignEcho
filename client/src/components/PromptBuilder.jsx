import React, { useState } from 'react';
import { Copy, Check, RefreshCw } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const PromptBuilder = () => {
  const { analysisResult, editablePrompt, setEditablePrompt } = useAppStore();
  const [copiedText, setCopiedText] = useState('');

  if (!analysisResult) return null;

  const originalTemplate = analysisResult.editablePrompt || analysisResult.recreationPrompt;

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const handleReset = () => {
    setEditablePrompt(originalTemplate);
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-[var(--color-stormy)]/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-[var(--color-stormy)]">Recreation Prompt</h2>
          <p className="text-sm text-[var(--color-stormy)]/70">Use this prompt in Midjourney or DALL-E to recreate the design.</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
           <div className="flex justify-between items-center">
             <label className="font-semibold text-[var(--color-stormy)]">Base Prompt</label>
             <button 
                onClick={() => handleCopy(analysisResult.recreationPrompt, 'base')}
                className="text-[var(--color-tangerine)] hover:text-[var(--color-stormy)] transition-colors flex items-center gap-1 text-sm font-medium"
             >
                {copiedText === 'base' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedText === 'base' ? 'Copied' : 'Copy'}
             </button>
           </div>
           <div className="p-4 bg-[var(--color-stormy)]/5 rounded-xl text-sm font-mono text-[var(--color-stormy)]/90 max-h-40 overflow-y-auto">
             {analysisResult.recreationPrompt}
           </div>
        </div>

        <div className="space-y-2">
           <div className="flex justify-between items-center">
             <label className="font-semibold text-[var(--color-stormy)]">Editable Template</label>
             <div className="flex gap-3">
               <button 
                  onClick={handleReset}
                  className="text-[var(--color-stormy)]/60 hover:text-[var(--color-stormy)] transition-colors flex items-center gap-1 text-sm font-medium"
               >
                  <RefreshCw className="w-4 h-4" />
                  Reset
               </button>
               <button 
                  onClick={() => handleCopy(editablePrompt, 'editable')}
                  className="text-[var(--color-tangerine)] hover:text-[var(--color-stormy)] transition-colors flex items-center gap-1 text-sm font-medium"
               >
                  {copiedText === 'editable' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedText === 'editable' ? 'Copied' : 'Copy'}
               </button>
             </div>
           </div>
           <textarea 
             value={editablePrompt}
             onChange={(e) => setEditablePrompt(e.target.value)}
             className="w-full h-48 p-4 bg-white/50 border border-white/60 rounded-xl text-sm font-mono text-[var(--color-stormy)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pearl)] resize-none"
             placeholder="Your editable prompt template will appear here..."
           />
        </div>
      </div>
    </div>
  );
};

export default PromptBuilder;
