import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Loader2, User } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { refinePromptApi } from '../services/api';

const RefinementChat = () => {
  const { analysisResult, editablePrompt, setEditablePrompt, chatHistory, addChatMessage, isRefining, setIsRefining } = useAppStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isRefining]);

  if (!analysisResult) return null;

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim() || isRefining) return;

    const userMessage = input.trim();
    setInput('');
    addChatMessage({ role: 'user', content: userMessage });
    setIsRefining(true);

    try {
      const response = await refinePromptApi(editablePrompt, userMessage, chatHistory);
      setEditablePrompt(response.updatedPrompt);
      addChatMessage({ role: 'ai', content: 'Prompt updated successfully based on your request.' });
    } catch (error) {
      addChatMessage({ role: 'ai', content: `Error: ${error.message}` });
    } finally {
      setIsRefining(false);
    }
  };

  const suggestions = [
    "Make it luxury",
    "Make it minimal",
    "Use blue colors",
    "Target Gen Z"
  ];

  return (
    <div className="glass-card p-6 space-y-4 flex flex-col h-[500px]">
      <div className="border-b border-[var(--color-stormy)]/10 pb-4">
        <h2 className="text-xl font-bold text-[var(--color-stormy)] flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[var(--color-tangerine)]" />
          Refine Prompt
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        {chatHistory.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center text-[var(--color-stormy)]/50 space-y-4">
            <Sparkles className="w-8 h-8" />
            <p>Tell the AI how you want to adjust the prompt.</p>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {suggestions.map((s, i) => (
                <button 
                  key={i}
                  onClick={() => setInput(s)}
                  className="px-3 py-1.5 bg-white/40 hover:bg-white/60 border border-[var(--color-stormy)]/10 rounded-full text-xs transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          chatHistory.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-[var(--color-pearl)]/20 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-[var(--color-pearl)]" />
                </div>
              )}
              <div className={`p-3 rounded-2xl max-w-[80%] text-sm ${
                msg.role === 'user' 
                  ? 'bg-[var(--color-stormy)] text-white rounded-tr-none' 
                  : 'bg-white/60 text-[var(--color-stormy)] border border-white/60 rounded-tl-none'
              }`}>
                {msg.content}
              </div>
            </div>
          ))
        )}
        {isRefining && (
           <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-[var(--color-pearl)]/20 flex items-center justify-center flex-shrink-0">
                <Loader2 className="w-4 h-4 text-[var(--color-pearl)] animate-spin" />
              </div>
              <div className="p-3 rounded-2xl bg-white/60 text-[var(--color-stormy)] border border-white/60 rounded-tl-none">
                 Refining prompt...
              </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="relative mt-auto">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI to adjust the prompt..."
          className="w-full pl-4 pr-12 py-3 bg-white/50 border border-white/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-pearl)]"
          disabled={isRefining}
        />
        <button 
          type="submit"
          disabled={!input.trim() || isRefining}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[var(--color-tangerine)] text-white rounded-lg disabled:opacity-50 transition-colors hover:bg-[var(--color-tangerine)]/90"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

export default RefinementChat;
