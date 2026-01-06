import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X, RotateCcw } from "lucide-react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";
import SuggestedQuestions from "./SuggestedQuestions";
import { useChatbot } from "@/hooks/useChatbot";

interface ChatWindowProps {
  onClose: () => void;
}

const ChatWindow = ({ onClose }: ChatWindowProps) => {
  const {
    messages,
    isTyping,
    showSuggestions,
    sendMessage,
    resetChat,
    config,
  } = useChatbot();
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="fixed bottom-24 right-6 w-[380px] h-[560px] max-h-[80vh] bg-card rounded-2xl shadow-chat overflow-hidden flex flex-col border border-border/50 z-50"
    >
      {/* Header */}
      <div className="gradient-primary px-5 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center text-lg">
            {config.botAvatar}
          </div>
          <div>
            <h3 className="font-display font-semibold text-primary-foreground">
              {config.botName}
            </h3>
            <p className="text-xs text-primary-foreground/80">
              Always here to help
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={resetChat}
            className="w-8 h-8 rounded-full hover:bg-primary-foreground/20 flex items-center justify-center text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            title="Reset chat"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-primary-foreground/20 flex items-center justify-center text-primary-foreground/80 hover:text-primary-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 chat-scrollbar gradient-chat">
        {/* Welcome message */}
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <ChatMessage
              content={config.welcomeMessage}
              isUser={false}
              avatar={config.botAvatar}
            />
          </motion.div>
        )}

        {/* Suggested questions */}
        {showSuggestions && messages.length === 0 && (
          <SuggestedQuestions
            questions={config.suggestedQuestions}
            onSelect={sendMessage}
          />
        )}

        {/* Chat messages */}
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            content={message.content}
            isUser={message.isUser}
            avatar={config.botAvatar}
          />
        ))}

        {/* Typing indicator */}
        {isTyping && <TypingIndicator />}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <ChatInput onSend={sendMessage} disabled={isTyping} />
    </motion.div>
  );
};

export default ChatWindow;
