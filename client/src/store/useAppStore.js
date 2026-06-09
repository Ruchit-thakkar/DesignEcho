import { create } from 'zustand';

export const useAppStore = create((set) => ({
  // Analysis State
  isAnalyzing: false,
  analysisProgress: null, // string message of current step
  analysisResult: null,
  uploadedImageUrl: null,
  
  // Prompt Builder State
  editablePrompt: '',
  
  // Chat State
  chatHistory: [],
  isRefining: false,
  
  // Actions
  setIsAnalyzing: (status) => set({ isAnalyzing: status }),
  setAnalysisProgress: (msg) => set({ analysisProgress: msg }),
  setAnalysisResult: (result) => set({ 
    analysisResult: result, 
    editablePrompt: result?.editablePrompt || ''
  }),
  setUploadedImageUrl: (url) => set({ uploadedImageUrl: url }),
  setEditablePrompt: (prompt) => set({ editablePrompt: prompt }),
  
  addChatMessage: (msg) => set((state) => ({ chatHistory: [...state.chatHistory, msg] })),
  setIsRefining: (status) => set({ isRefining: status }),
  resetStore: () => set({
    isAnalyzing: false,
    analysisProgress: null,
    analysisResult: null,
    uploadedImageUrl: null,
    editablePrompt: '',
    chatHistory: [],
    isRefining: false,
  })
}));
