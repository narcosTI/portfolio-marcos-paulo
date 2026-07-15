import { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, 
  Wifi, 
  Battery, 
  MessageSquare, 
  Image as ImageIcon, 
  Music, 
  Map, 
  Sun, 
  Settings, 
  Camera, 
  Instagram, 
  Linkedin, 
  Github, 
  Send, 
  Chrome, 
  Lock, 
  Unlock,
  ExternalLink,
  ChevronLeft,
  Circle,
  Menu,
  MessageCircle,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SmartphoneProps {
  onBackToPortfolio: () => void;
}

export default function Smartphone({ onBackToPortfolio }: SmartphoneProps) {
  const [isLocked, setIsLocked] = useState<boolean>(true);
  const [time, setTime] = useState<string>('09:41');
  const [dateStr, setDateStr] = useState<string>('Quarta, 15 de julho');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Live clock and date update
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setTime(`${hours}:${minutes}`);

      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'long' 
      };
      const formattedDate = now.toLocaleDateString('pt-BR', options);
      setDateStr(formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (message: string) => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    setToastMessage(message);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const socialApps = [
    { 
      name: 'WhatsApp', 
      url: 'https://web.whatsapp.com/', 
      icon: <MessageCircle className="w-9 h-9 text-[#25D366]" />,
      color: 'bg-emerald-50 border-emerald-100 hover:bg-emerald-100/50' 
    },
    { 
      name: 'Instagram', 
      url: 'https://www.instagram.com', 
      icon: <Instagram className="w-9 h-9 text-[#E4405F]" />,
      color: 'bg-pink-50 border-pink-100 hover:bg-pink-100/50' 
    },
    { 
      name: 'LinkedIn', 
      url: 'https://www.linkedin.com', 
      icon: <Linkedin className="w-9 h-9 text-[#0A66C2]" />,
      color: 'bg-blue-50 border-blue-100 hover:bg-blue-100/50' 
    },
    { 
      name: 'GitHub', 
      url: 'https://github.com', 
      icon: <Github className="w-9 h-9 text-[#181717]" />,
      color: 'bg-gray-100 border-gray-200 hover:bg-gray-200/50' 
    },
    { 
      name: 'Telegram', 
      url: 'https://web.telegram.org', 
      icon: <Send className="w-9 h-9 text-[#26A5E4]" />,
      color: 'bg-sky-50 border-sky-100 hover:bg-sky-100/50' 
    },
    { 
      name: 'Google', 
      url: 'https://www.google.com', 
      icon: <Search className="w-9 h-9 text-[#4285F4]" />,
      color: 'bg-[#f1f5f9] border-slate-200 hover:bg-slate-200/50' 
    }
  ];

  const regularApps = [
    { name: 'Mensagens', icon: <MessageSquare className="w-8 h-8 text-white" />, color: 'bg-[#4CAF50]' },
    { name: 'Fotos', icon: <ImageIcon className="w-8 h-8 text-white" />, color: 'bg-[#FF9800]' },
    { name: 'Música', icon: <Music className="w-8 h-8 text-white" />, color: 'bg-[#E91E63]' },
    { name: 'Mapa', icon: <Map className="w-8 h-8 text-white" />, color: 'bg-[#2196F3]' },
    { name: 'Clima', icon: <Sun className="w-8 h-8 text-white" />, color: 'bg-[#FFC107]' },
    { name: 'Config.', icon: <Settings className="w-8 h-8 text-white" />, color: 'bg-[#607D8B]' },
    { name: 'Câmera', icon: <Camera className="w-8 h-8 text-white" />, color: 'bg-[#795548]' },
    { name: 'Relógio', icon: <Settings className="w-8 h-8 text-white animate-spin-slow" />, color: 'bg-[#9C27B0]' }
  ];

  const handleOpenSocial = (url: string, name: string) => {
    if (isLocked) {
      showToast('📱 Desbloqueie o celular primeiro');
      return;
    }
    const messages: Record<string, string> = {
      'WhatsApp': '💬 Abrindo WhatsApp Web...',
      'Instagram': '📸 Abrindo Instagram...',
      'LinkedIn': '💼 Abrindo LinkedIn...',
      'GitHub': '💻 Abrindo GitHub...',
      'Telegram': '✈️ Abrindo Telegram...',
      'Google': '🔍 Abrindo Google...'
    };
    showToast(messages[name] || `Abrindo ${name}...`);
    setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 300);
  };

  const handleOpenRegular = (name: string) => {
    if (isLocked) {
      showToast('📱 Desbloqueie o celular primeiro');
      return;
    }
    showToast(`📲 Abrindo ${name}...`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1e2b] to-[#2a2f3f] text-gray-100 flex flex-col justify-between select-none font-sans antialiased">
      
      {/* Top action header for portfolio */}
      <div className="w-full bg-[#11141e]/90 backdrop-blur-md border-b border-white/5 py-3 px-6 flex justify-between items-center relative z-20">
        <button 
          onClick={onBackToPortfolio}
          className="text-white hover:text-[#ffd200] font-bold flex items-center gap-1.5 bg-white/10 hover:bg-white/15 px-4 py-1.5 rounded-full text-xs transition-all"
        >
          <ArrowLeft size={14} />
          Voltar ao Portfólio
        </button>
        <span className="text-xs text-gray-400 font-semibold tracking-wide">
          Projeto Smartphone Virtual Interativo
        </span>
      </div>

      {/* Main Container */}
      <div className="flex-grow flex items-center justify-center p-6 md:p-10">
        
        {/* Smartphone Wrapper Frame */}
        <div className="relative w-[380px] h-[760px] bg-[#0b0b0f] rounded-[48px] p-3 shadow-[0_0_0_3px_#2c2c3a,0_0_0_6px_#1a1a24,0_0_0_9px_#0f0f15,0_30px_60px_rgba(0,0,0,0.85)] border border-white/5 flex flex-col overflow-hidden max-w-full">
          
          {/* Dynamic Notch */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[120px] h-[28px] bg-[#0b0b0f] rounded-b-[20px] z-50 flex items-center justify-center gap-2.5">
            <div className="w-10 h-1 bg-[#232338] rounded-full" />
            <div className="w-3.5 h-3.5 bg-[#1c1c2e] rounded-full border-2 border-[#2a2a3c] shadow-[inset_0_0_3px_#000]" />
          </div>

          {/* Screen */}
          <div className="flex-1 bg-gradient-to-b from-[#ffffff] to-[#e8ecf5] rounded-[36px] overflow-hidden flex flex-col relative shadow-[inset_0_0_15px_rgba(0,0,0,0.1)]">
            
            {/* Status Bar */}
            <div className="bg-white/75 backdrop-blur-md px-6 pt-3 pb-1.5 flex justify-between items-center text-xs font-bold text-[#1e1e2f] border-b border-black/5 z-40">
              <span>9:41</span>
              <div className="flex items-center gap-1.5">
                <Wifi size={13} />
                <span>Wi-Fi</span>
                <Battery size={14} className="ml-1" />
                <span className="text-[10px]">85%</span>
              </div>
            </div>

            {/* Screen Contents Container */}
            <div 
              onDoubleClick={(e) => {
                // If not clicking on a button, lock the phone
                const target = e.target as HTMLElement;
                if (!target.closest('button')) {
                  e.preventDefault();
                  setIsLocked(true);
                  showToast('🔒 Celular bloqueado');
                }
              }}
              className="flex-1 px-5 pt-12 pb-3 overflow-y-auto flex flex-col scrollbar-none relative cursor-default"
            >
              
              {/* Clock Widget */}
              <div className="text-center mt-4 mb-2">
                <div className="text-5xl font-light tracking-tight text-[#1a1a2e] leading-none mb-1">
                  {time}
                </div>
                <div className="text-sm text-[#4a4a6a] font-medium">
                  {dateStr}
                </div>
              </div>

              {/* Social Apps Grid */}
              <div className="mt-4 space-y-1">
                <span className="text-[10px] font-extrabold text-[#6b6b8a] uppercase tracking-wider pl-1.5">
                  ⭐ Redes Sociais
                </span>
                <div className="grid grid-cols-4 gap-4 bg-white/40 p-3 rounded-2xl border border-white/40 backdrop-blur-md shadow-sm">
                  {socialApps.map((app) => (
                    <button
                      key={app.name}
                      onClick={() => handleOpenSocial(app.url, app.name)}
                      className="flex flex-col items-center justify-center space-y-1 active:scale-90 transition-all group focus:outline-none"
                    >
                      <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center shadow-sm relative overflow-hidden transition-all bg-white hover:shadow-md ${app.color}`}>
                        {app.icon}
                        <span className="absolute top-1.5 right-1.5 text-[8px] text-gray-400 opacity-70 group-hover:opacity-100 transition-opacity">
                          🔗
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-[#2c2c44] truncate w-full text-center">
                        {app.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Regular Apps Grid */}
              <div className="mt-6 space-y-1 flex-1">
                <span className="text-[10px] font-extrabold text-[#6b6b8a] uppercase tracking-wider pl-1.5">
                  📱 Aplicativos
                </span>
                <div className="grid grid-cols-4 gap-x-4 gap-y-5 bg-white/40 p-3 rounded-2xl border border-white/40 backdrop-blur-md shadow-sm">
                  {regularApps.map((app) => (
                    <button
                      key={app.name}
                      onClick={() => handleOpenRegular(app.name)}
                      className="flex flex-col items-center justify-center space-y-1 active:scale-90 transition-all focus:outline-none"
                    >
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md ${app.color}`}>
                        {app.icon}
                      </div>
                      <span className="text-[10px] font-bold text-[#2c2c44] truncate w-full text-center">
                        {app.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Simulated Navigation Bar / Buttons */}
            <div className="bg-white/55 backdrop-blur-lg border-t border-black/5 py-2.5 px-6 flex justify-around items-center z-40">
              <button 
                onClick={() => isLocked ? showToast('Desbloqueie primeiro') : showToast('⬅️ Voltar')}
                className="p-2.5 hover:bg-black/5 active:bg-black/10 text-[#2a2a40] font-bold rounded-full transition-colors text-lg"
                title="Voltar"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={() => {
                  if (isLocked) {
                    showToast('Desbloqueie primeiro');
                    return;
                  }
                  showToast('🏠 Tela inicial');
                }}
                className="w-11 h-11 bg-[#e0e0f0] active:bg-[#d0d0e0] border border-black/5 rounded-full flex items-center justify-center text-[#2a2a40] shadow-inner transition-colors"
                title="Início"
              >
                <Circle size={18} fill="#2a2a40" />
              </button>
              <button 
                onClick={() => isLocked ? showToast('Desbloqueie primeiro') : showToast('📋 Aplicativos recentes')}
                className="p-2.5 hover:bg-black/5 active:bg-black/10 text-[#2a2a40] font-bold rounded-full transition-colors"
                title="Recentes"
              >
                <Menu size={18} />
              </button>
            </div>

            {/* Lock / Unlock Overlay Screen */}
            <AnimatePresence>
              {isLocked && (
                <motion.div
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => {
                    setIsLocked(false);
                    showToast('🔓 Celular desbloqueado');
                  }}
                  className="absolute inset-0 bg-black/80 backdrop-blur-md z-50 rounded-[36px] flex flex-col items-center justify-center text-center cursor-pointer select-none"
                >
                  <motion.div 
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1.5 }}
                    className="w-16 h-16 bg-white/10 backdrop-blur-lg rounded-full border border-white/20 flex items-center justify-center mb-4 text-white"
                  >
                    <Lock size={28} className="text-[#ffd200]" />
                  </motion.div>
                  <h3 className="text-xl font-light text-white tracking-wide">
                    Toque para desbloquear
                  </h3>
                  <p className="text-xs text-white/50 mt-2">
                    Clique em qualquer parte da tela
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dynamic Toast Messages inside the screen frame */}
            <AnimatePresence>
              {toastMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-20 left-4 right-4 bg-slate-900/90 border border-white/10 backdrop-blur-md text-white text-xs font-semibold px-4 py-3 rounded-2xl text-center z-50 shadow-lg pointer-events-none"
                >
                  {toastMessage}
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>

      {/* Guide Help Info footer */}
      <div className="w-full text-center text-xs text-gray-500 py-4 border-t border-white/5">
        Toque duas vezes na tela do celular desbloqueada para bloqueá-lo novamente, ou clique no botão "Voltar ao Portfólio" acima.
      </div>

    </div>
  );
}
