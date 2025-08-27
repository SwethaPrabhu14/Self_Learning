import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from '@/lib/utils';

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  timestamp?: Date;
  isTyping?: boolean;
}

const TypingIndicator = () => (
  <div className="flex space-x-1 p-4">
    <div className="typing-dot w-2 h-2 bg-ken-primary rounded-full"></div>
    <div className="typing-dot w-2 h-2 bg-ken-primary rounded-full"></div>
    <div className="typing-dot w-2 h-2 bg-ken-primary rounded-full"></div>
  </div>
);

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  isUser,
  timestamp,
  isTyping = false
}) => {
  return (
    <div className={cn(
      "flex gap-3 max-w-4xl mx-auto p-4 message-animation",
      isUser ? "flex-row-reverse" : "flex-row"
    )}>
      <Avatar className={cn(
        "w-8 h-8 shrink-0",
        isUser ? "ring-2 ring-ken-success" : "ring-2 ring-ken-primary glow-effect"
      )}>
        <AvatarImage 
          src={isUser ? "/api/placeholder/32/32" : "/api/placeholder/32/32"} 
          alt={isUser ? "User" : "Ken AI"} 
        />
        <AvatarFallback className={cn(
          "text-xs font-semibold",
          isUser 
            ? "bg-gradient-to-br from-ken-success to-ken-success text-white" 
            : "bg-gradient-to-br from-ken-primary to-ken-secondary text-white"
        )}>
          {isUser ? "U" : "AI"}
        </AvatarFallback>
      </Avatar>
      
      <div className={cn(
        "flex flex-col",
        isUser ? "items-end" : "items-start"
      )}>
        <div className={cn(
          "rounded-2xl px-4 py-3 max-w-lg shadow-[var(--shadow-message)] transition-all duration-300 hover:shadow-[var(--shadow-elevated)]",
          isUser 
            ? "bg-gradient-to-br from-ken-success to-ken-success text-white ml-12" 
            : "bg-surface-elevated text-foreground mr-12 border border-border"
        )}>
          {isTyping ? (
            <TypingIndicator />
          ) : (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
          )}
        </div>
        
        {timestamp && !isTyping && (
          <span className="text-xs text-muted-foreground mt-1 px-2">
            {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        )}
      </div>
    </div>
  );
};