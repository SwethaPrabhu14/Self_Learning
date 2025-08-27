import React from 'react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { Bot, Code, ShoppingCart, Menu, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import kenAiLogo from '@/assets/ken-ai-logo.png';

interface AppHeaderProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ onNavigate, currentSection }) => {
  const navItems = [
    { id: 'chat', label: 'AI Chat', icon: Bot },
    { id: 'learn', label: 'Learn Code', icon: Code },
    { id: 'practice', label: 'Practice', icon: BookOpen },
    { id: 'shop', label: 'Shop', icon: ShoppingCart },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ken-primary to-ken-secondary p-1.5 shadow-[var(--shadow-glow)]">
            <img 
              src={kenAiLogo} 
              alt="Ken AI - Learning Platform" 
              className="w-full h-full object-contain filter brightness-0 invert"
            />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-ken-primary to-ken-secondary bg-clip-text text-transparent">
              Ken AI
            </h1>
            <p className="text-xs text-muted-foreground -mt-1">Learn • Practice • Code</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                variant={currentSection === item.id ? "default" : "ghost"}
                size="sm"
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "transition-all duration-200",
                  currentSection === item.id 
                    ? "bg-gradient-to-r from-ken-primary to-ken-secondary text-white shadow-[var(--shadow-glow)]" 
                    : "hover:bg-accent"
                )}
              >
                <Icon className="h-4 w-4 mr-2" />
                {item.label}
              </Button>
            );
          })}
        </nav>

        {/* Theme Toggle & Mobile Menu */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};