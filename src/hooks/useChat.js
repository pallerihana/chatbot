import { useState, useCallback } from 'react';
import { sendMessageToGemini } from '../services/geminiService';

const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = useCallback(async (content) => {
    // Add user message
    const userMessage = { role: 'user', content };
    setMessages(prev => [...prev, userMessage]);
    
    setLoading(true);

    try {
      // Prepare conversation history for context
      const conversationHistory = [...messages, userMessage];
      
      // Get AI response
      const aiResponse = await sendMessageToGemini(conversationHistory);
      
      // Add AI message
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: aiResponse 
      }]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Add error message
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `Error: ${error.message}. Please check your API key and try again.` 
      }]);
    } finally {
      setLoading(false);
    }
  }, [messages]);

  const clearChat = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    loading,
    sendMessage,
    clearChat
  };
};

export default useChat;