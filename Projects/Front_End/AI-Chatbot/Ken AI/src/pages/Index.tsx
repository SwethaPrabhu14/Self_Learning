import { KenAIPlatform } from '@/components/KenAIPlatform';
import { useEffect } from 'react';

const Index = () => {
  useEffect(() => {
    // Set page title and meta description
    document.title = 'Ken AI - Learn Programming with AI Assistant';
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Master programming with Ken AI - Interactive learning platform with AI chat, hands-on coding practice, test cases, and premium courses. Learn JavaScript, Python, React and more.');
    }
  }, []);

  return (
    <main>
      <h1 className="sr-only">Ken AI - Programming Learning Platform with AI Assistant</h1>
      <KenAIPlatform />
    </main>
  );
};

export default Index;
