import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { ChatHeader } from './ChatHeader';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const AI_RESPONSES = [
  "I'd be happy to help you with that! What specific information are you looking for?",
  "That's an interesting question. Let me think about the best way to approach this...",
  "I understand what you're asking. Here's how I would handle that situation:",
  "Great question! Based on my knowledge, I can provide some insights on this topic.",
  "I'm here to assist you. Could you provide a bit more context so I can give you the most helpful response?",
  "That's a fascinating topic. Let me break this down for you step by step.",
  "I see what you're getting at. Here's my perspective on that:",
  "Thanks for asking! I'll do my best to provide you with accurate and helpful information.",
];

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI assistant. How can I help you today?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const simulateAIResponse = () => {
    setIsTyping(true);
    
    // Simulate typing delay
    setTimeout(() => {
      const randomResponse = AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
      const aiMessage: Message = {
        id: Date.now().toString(),
        text: randomResponse,
        isUser: false,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 2000); // Random delay between 1.5-3.5 seconds
  };

  const handleSendMessage = (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    simulateAIResponse();
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: '1',
        text: "Hello! I'm your AI assistant. How can I help you today?",
        isUser: false,
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <ChatHeader isTyping={isTyping} />
      
      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
          <div className="min-h-full flex flex-col">
            {/* Chat messages */}
            <div className="flex-1 py-8">
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message.text}
                  isUser={message.isUser}
                  timestamp={message.timestamp}
                />
              ))}
              
              {isTyping && (
                <ChatMessage
                  message=""
                  isUser={false}
                  isTyping={true}
                />
              )}
              
              <div ref={messagesEndRef} />
            </div>
            
            {/* Clear chat button */}
            {messages.length > 1 && (
              <div className="flex justify-center pb-4">
                <Button
                  onClick={handleClearChat}
                  variant="outline"
                  size="sm"
                  className="bg-surface border-border hover:bg-surface-elevated"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Clear Chat
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <ChatInput 
        onSendMessage={handleSendMessage} 
        disabled={isTyping}
        placeholder="Ask me anything..."
      />
    </div>
  );
};