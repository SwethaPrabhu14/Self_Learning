import React from 'react';
import { Bot, Sparkles } from "lucide-react";
import { cn } from '@/lib/utils';

interface ChatHeaderProps {
  isTyping?: boolean;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ isTyping = false }) => {
  return (
    <header className="sticky top-0 z-10 bg-surface-elevated/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-4xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className={cn(
                "w-10 h-10 rounded-xl bg-gradient-to-br from-ken-primary to-ken-secondary",
                "flex items-center justify-center shadow-[var(--shadow-glow)]",
                isTyping && "glow-effect"
              )}>
                <Bot className="h-5 w-5 text-white" />
              </div>
              {isTyping && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-ken-accent rounded-full animate-pulse">
                  <Sparkles className="h-2 w-2 text-white m-0.5" />
                </div>
              )}
            </div>
            
            <div>
              <h1 className="text-lg font-semibold text-foreground">Ken AI Assistant</h1>
              <p className="text-sm text-muted-foreground">
                {isTyping ? "Thinking..." : "Ready to help"}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-ai-primary rounded-full animate-pulse"></div>
            <span className="text-xs text-muted-foreground">Online</span>
          </div>
        </div>
      </div>
    </header>
  );
};