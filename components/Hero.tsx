
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="flex flex-col items-center space-y-8 md:space-y-10">
      {/* Logo Area with Spotlight Effect and Circular Mask */}
      <div className="relative flex items-center justify-center">
        {/* Soft Radial Light behind the logo to define the circular shape */}
        <div className="absolute w-[140%] h-[140%] bg-white/20 rounded-full blur-[70px] md:blur-[100px]"></div>
        <div className="absolute w-[100%] h-[100%] bg-white/10 rounded-full blur-[40px]"></div>
        
        {/* Large Circular Logo Container */}
        <div className="relative w-56 h-56 md:w-80 md:h-80 rounded-full overflow-hidden flex items-center justify-center transition-all duration-700 hover:scale-105 shadow-[0_0_60px_rgba(255,255,255,0.15)] bg-transparent border-none">
            <img 
              src="https://i.imgur.com/VG4oUMi.jpeg" 
              alt="Tribo do Lobo Logo" 
              className="w-full h-full object-cover mix-blend-multiply filter contrast-150 brightness-110 scale-[1.05]"
              onError={(e) => {
                 (e.target as HTMLImageElement).src = 'https://i.imgur.com/BRnCTmx.png';
              }}
            />
        </div>
      </div>

      {/* Brand Tagline */}
      <div className="space-y-3 md:space-y-4">
        <p className="text-lg md:text-3xl text-brand-orange font-bold tracking-[0.2em] uppercase italic px-2 drop-shadow-lg">
          Transformando vidas através do movimento
        </p>
      </div>

      {/* Brand Statement - Clean centered version */}
      <div className="max-w-2xl px-6">
        <p className="text-gray-200 leading-relaxed font-semibold text-sm md:text-lg">
          "Desperte seu instinto. Domine seu corpo. Junte-se à alcateia no maior centro de treinamento funcional da região."
        </p>
      </div>
    </div>
  );
};
