import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { socket } from '../services/socket';
import { Loader2 } from 'lucide-react';

const AnalysisProgress = () => {
  const { isAnalyzing, analysisProgress, setAnalysisProgress, analysisResult } = useAppStore();
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const handleEvent = (msg) => {
      setAnalysisProgress(msg);
      setMessages((prev) => [...prev, msg]);
    };

    const listeners = {
      upload_received: () => handleEvent('🌊 Scanning Visual Elements...'),
      analyzing_design: () => handleEvent('🌊 Preparing image...'),
      extracting_colors: () => handleEvent('🌊 Extracting Color Intelligence...'),
      detecting_typography: () => handleEvent('🌊 Detecting Typography...'),
      analyzing_layout: () => handleEvent('🌊 Understanding Layout Structure...'),
      mapping_hierarchy: () => handleEvent('🌊 Mapping Visual Hierarchy...'),
      analyzing_psychology: () => handleEvent('🌊 Analyzing Marketing Psychology...'),
      generating_prompts: () => handleEvent('🌊 Generating Editable Prompt...'),
      analysis_complete: () => setAnalysisProgress('Analysis Complete!'),
      analysis_failed: (data) => setAnalysisProgress(`Error: ${data.error}`)
    };

    // Prevent any duplicate listeners from previous renders
    Object.keys(listeners).forEach(event => {
      socket.off(event); // remove old
      socket.on(event, listeners[event]); // add new
    });

    return () => {
      Object.keys(listeners).forEach(event => {
        socket.off(event, listeners[event]);
      });
    };
  }, [setAnalysisProgress]);

  // Clear messages when starting new analysis
  useEffect(() => {
    if (isAnalyzing && !analysisResult) {
      setMessages([]);
    }
  }, [isAnalyzing, analysisResult]);

  if (!isAnalyzing && !analysisProgress) return null;
  if (!isAnalyzing && analysisResult) return null; // hide progress when done

  return (
    <div className="glass-card p-6 mt-6 flex flex-col gap-4">
      <div className="flex items-center gap-3 text-[var(--color-stormy)] font-bold">
        <Loader2 className="w-5 h-5 animate-spin text-[var(--color-tangerine)]" />
        <span>AI is Thinking...</span>
      </div>
      
      <div className="space-y-2 max-h-48 overflow-y-auto font-mono text-sm">
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[var(--color-stormy)]/80 flex items-center gap-2"
            >
              <span>{msg}</span>
              {i === messages.length - 1 && isAnalyzing && (
                 <motion.span 
                   animate={{ opacity: [1, 0, 1] }} 
                   transition={{ repeat: Infinity, duration: 0.8 }}
                   className="w-2 h-4 bg-[var(--color-tangerine)] inline-block"
                 />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AnalysisProgress;
