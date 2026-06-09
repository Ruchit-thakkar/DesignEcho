const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const uploadDesign = async (file, socketId) => {
  const formData = new FormData();
  formData.append('image', file);
  formData.append('socketId', socketId);

  const token = localStorage.getItem('token');
  const headers = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}/analysis/upload`, {
    method: 'POST',
    headers: headers,
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to upload and analyze');
  }

  return response.json();
};

export const refinePromptApi = async (currentPrompt, userInstruction, chatHistory) => {
  const response = await fetch(`${API_URL}/analysis/refine`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ currentPrompt, userInstruction, chatHistory }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to refine prompt');
  }

  return response.json();
};
