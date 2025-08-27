import React, { useState, KeyboardEvent } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Sparkles } from "lucide-react";
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  disabled = false,
  placeholder = "Type your message..."
}) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="sticky bottom-0 bg-gradient-to-t from-background via-background to-transparent p-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative flex items-end gap-3 p-4 bg-surface-elevated rounded-2xl border border-border shadow-[var(--shadow-elevated)] backdrop-blur-sm">
          <div className="flex-1 relative">
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              disabled={disabled}
              className={cn(
                "min-h-[48px] max-h-32 resize-none border-0 bg-transparent text-sm",
                "placeholder:text-muted-foreground focus:ring-0 focus-visible:ring-0",
                "scrollbar-thin scrollbar-thumb-border"
              )}
              rows={1}
            />
            {message.trim() && (
              <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">
                Press Enter to send
              </div>
            )}
          </div>
          
          <Button
            onClick={handleSend}
            disabled={!message.trim() || disabled}
            variant="default"
            size="sm"
            className={cn(
              "h-10 w-10 p-0 rounded-xl shrink-0 transition-all duration-300",
              "bg-gradient-to-r from-ken-primary to-ken-secondary",
              "hover:from-ken-primary-glow hover:to-ken-accent",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              "shadow-[var(--shadow-glow)] hover:shadow-[0_0_50px_hsl(var(--ai-primary-glow)_/_0.5)]"
            )}
          >
            {disabled ? (
              <Sparkles className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
        
        <p className="text-xs text-muted-foreground text-center mt-3">
          AI may make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
};