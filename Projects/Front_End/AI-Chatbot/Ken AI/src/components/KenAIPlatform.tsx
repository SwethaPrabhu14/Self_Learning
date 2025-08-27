import React, { useState } from 'react';
import { AppHeader } from '@/components/AppHeader';
import { ChatInterface } from '@/components/ChatInterface';
import { LearnSection } from '@/components/LearnSection';
import { PracticeSection } from '@/components/PracticeSection';
import { ShopSection } from '@/components/ShopSection';

export const KenAIPlatform: React.FC = () => {
  const [currentSection, setCurrentSection] = useState('chat');

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'chat':
        return <ChatInterface />;
      case 'learn':
        return <LearnSection />;
      case 'practice':
        return <PracticeSection />;
      case 'shop':
        return <ShopSection />;
      default:
        return <ChatInterface />;
    }
  };

  const isFullHeight = currentSection === 'chat';

  return (
    <div className={`${isFullHeight ? 'h-screen flex flex-col' : 'min-h-screen bg-background'}`}>
      <AppHeader onNavigate={setCurrentSection} currentSection={currentSection} />
      
      {isFullHeight ? (
        <div className="flex-1 overflow-hidden">
          {renderCurrentSection()}
        </div>
      ) : (
        <main className="pb-8">
          {renderCurrentSection()}
        </main>
      )}
    </div>
  );
};