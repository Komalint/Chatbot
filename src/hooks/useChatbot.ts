import { useState, useCallback } from "react";
import Fuse from "fuse.js";
import { qaData, chatbotConfig, QAPair } from "@/data/chatbotData";

export interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

// Initialize Fuse.js for fuzzy search
const fuse = new Fuse(qaData, {
  keys: [
    { name: "question", weight: 0.4 },
    { name: "keywords", weight: 0.4 },
    { name: "answer", weight: 0.2 },
  ],
  threshold: 0.4,
  includeScore: true,
});

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useChatbot = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);

  const findAnswer = useCallback((query: string): string => {
    const results = fuse.search(query);
    
    if (results.length > 0 && results[0].score !== undefined && results[0].score < 0.5) {
      return results[0].item.answer;
    }
    
    // If no good match, return fallback with suggestions
    const categories = [...new Set(qaData.map(q => q.category).filter(Boolean))];
    return `${chatbotConfig.noMatchResponse}\n\nHere are some topics I can help with: ${categories.slice(0, 3).join(", ")}.`;
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: generateId(),
      content,
      isUser: true,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setShowSuggestions(false);
    setIsTyping(true);

    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, chatbotConfig.typingDelay));

    // Get answer
    const answer = findAnswer(content);
    
    const botMessage: Message = {
      id: generateId(),
      content: answer,
      isUser: false,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages(prev => [...prev, botMessage]);
  }, [findAnswer]);

  const resetChat = useCallback(() => {
    setMessages([]);
    setShowSuggestions(true);
    setIsTyping(false);
  }, []);

  return {
    messages,
    isTyping,
    showSuggestions,
    sendMessage,
    resetChat,
    config: chatbotConfig,
  };
};
