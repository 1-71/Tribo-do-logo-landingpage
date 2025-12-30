
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="z-10 w-full py-10 px-6 border-t border-brand-greenDark/30 bg-black/60 backdrop-blur-md mt-auto">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        <div className="flex space-x-8 uppercase tracking-[0.2em] font-black text-[10px]">
          <a href="#" className="text-gray-400 hover:text-brand-orange transition-all duration-300">Instagram</a>
          <a href="#" className="text-gray-400 hover:text-brand-green transition-all duration-300">Facebook</a>
          <a href="#" className="text-gray-400 hover:text-white transition-all duration-300">WhatsApp</a>
        </div>
        
        <div className="text-center md:text-right">
          <p className="text-gray-500 text-[10px] uppercase tracking-widest font-bold mb-1">
            Alcance sua melhor versão
          </p>
          <p className="text-gray-600 text-[9px] uppercase tracking-tighter">
            © {new Date().getFullYear()} Tribo do Lobo Treino Integrado.
          </p>
        </div>
      </div>
    </footer>
  );
};
