
import React from 'react';

export const BackgroundEffects: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-black">
      {/* Main Background Image - Optimized for full coverage */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.imgur.com/X1Ucxoo.jpeg" 
          alt="Background" 
          className="w-full h-full object-cover object-center opacity-50 scale-105"
        />
        {/* Dark Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90"></div>
      </div>

      {/* Brand Green Glow - Adjusted for better mobile fill */}
      <div className="absolute top-[-10%] left-[-10%] w-[80%] h-[50%] bg-[#2F7C6D]/20 rounded-full blur-[120px] animate-pulse-slow z-10"></div>
      
      {/* Brand Orange Glow */}
      <div className="absolute bottom-[-5%] right-[-5%] w-[80%] h-[50%] bg-[#EE8422]/15 rounded-full blur-[120px] animate-pulse-slow z-10" style={{ animationDelay: '2s' }}></div>

      {/* Grid Pattern Overlay for texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] opacity-20 z-20"></div>
    </div>
  );
};
