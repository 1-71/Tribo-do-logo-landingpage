
import React from 'react';
import { MessageSquare, MapPin, Calendar, ArrowRight } from 'lucide-react';

interface ActionButtonProps {
  label: string;
  subLabel: string;
  icon: React.ReactNode;
  bgColor: string;
  textColor: string;
  onClick: () => void;
  delay: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({ label, subLabel, icon, bgColor, textColor, onClick, delay }) => {
  return (
    <button
      onClick={onClick}
      style={{ animationDelay: delay, backgroundColor: bgColor }}
      className={`group relative w-full flex items-center p-5 md:p-6 rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.03] animate-in fade-in slide-in-from-bottom-4 shadow-xl hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)] active:translate-y-1`}
    >
      {/* Subtle Shine Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {/* Icon Area */}
      <div 
        className={`p-3 md:p-4 rounded-xl mr-5 md:mr-6 transition-all duration-500 bg-black/5 group-hover:scale-110 flex items-center justify-center`}
        style={{ color: textColor }}
      >
        {icon}
      </div>

      <div className="flex flex-col text-left">
        <span className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 opacity-70`} style={{ color: textColor }}>{subLabel}</span>
        <span className={`text-xl md:text-3xl font-heading font-black leading-tight uppercase`} style={{ color: textColor }}>{label}</span>
      </div>

      <div className="ml-auto flex items-center justify-center p-2 rounded-full bg-black/5 group-hover:translate-x-2 transition-all duration-300">
        <ArrowRight size={28} style={{ color: textColor }} />
      </div>
    </button>
  );
};

export const ActionButtons: React.FC = () => {
  const handleAtendimento = () => window.open('https://api.whatsapp.com/send?phone=5571986470468&text=Olá%2C%20gostaria%20de%20saber%20um%20pouco%20mais%20sobre%20seus%20serviços.', '_blank');
  const handleLocalizacao = () => window.open('https://www.google.com/maps/dir//Villas+Tênis+Clube+-+R.+Praia+do+Mucuripe,+S%2FN+-+Vilas+do+Atlântico,+Lauro+de+Freitas+-+BA,+42708-360/@-12.8884143,-38.3728997,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x7163f692702f941:0x4a16b88f80c93e12!2m2!1d-38.2904978!2d-12.8884272?entry=ttu&g_ep=EgoyMDI1MDMyNC4wIKXMDSoASAFQAw%3D%3D', '_blank');
  const handleAgendar = () => window.open('https://api.whatsapp.com/send?phone=5571986470468&text=Olá%2C%20gostaria%20de%20marcar%20uma%20aula%20experimental', '_blank');

  return (
    <div className="w-full flex flex-col space-y-4 md:space-y-6">
      <ActionButton
        label="Atendimento"
        subLabel="Suporte via WhatsApp"
        icon={<MessageSquare size={36} strokeWidth={2.5} />}
        bgColor="#2F7C6D" // brand-green
        textColor="#FFFFFF"
        onClick={handleAtendimento}
        delay="100ms"
      />
      
      <ActionButton
        label="Localização"
        subLabel="Venha nos visitar"
        icon={<MapPin size={36} strokeWidth={2.5} />}
        bgColor="#EE8422" // brand-orange
        textColor="#FFFFFF"
        onClick={handleLocalizacao}
        delay="200ms"
      />

      <ActionButton
        label="Aula Experimental"
        subLabel="Garanta sua vaga"
        icon={<Calendar size={36} strokeWidth={2.5} />}
        bgColor="#F1F0F0" // brand-white
        textColor="#000000"
        onClick={handleAgendar}
        delay="300ms"
      />
    </div>
  );
};
