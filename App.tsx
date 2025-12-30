
import React, { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { ActionButtons } from './components/ActionButtons';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`min-h-[100dvh] relative flex flex-col items-center justify-between transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <BackgroundEffects />
      
      <main className="z-10 w-full max-w-4xl px-6 py-12 md:py-24 flex flex-col items-center text-center space-y-12 mb-auto">
        <Hero />
        <ActionButtons />
      </main>

      <Footer />
    </div>
  );
};

export default App;
