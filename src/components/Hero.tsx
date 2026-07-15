import { motion } from 'motion/react';

const profilePic = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80';

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4.5rem)] flex items-center justify-center py-20 px-6 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#f7971e]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Hero Content */}
        <motion.div 
          className="lg:col-span-7 space-y-6 text-left"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#f7971e]/30 bg-[#f7971e]/10 text-[#ffd200] text-xs font-semibold tracking-wider uppercase">
            🚀 Disponível para novos projetos
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-tight text-white">
            Olá, eu sou <span className="bg-gradient-to-r from-[#f7971e] to-[#ffd200] bg-clip-text text-transparent">Marcos Paulo</span>
          </h1>

          <p className="text-xl sm:text-2xl font-medium text-[#ffd200]">
            Desenvolvedor Full Stack
          </p>

          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
            Especializado em criar soluções web completas, desde o front-end até o back-end, com foco em performance, escalabilidade e experiência do usuário.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="#projetos" 
              className="px-8 py-3.5 rounded-full font-bold bg-gradient-to-r from-[#f7971e] to-[#ffd200] text-black shadow-lg hover:shadow-[#f7971e]/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Ver projetos
            </a>
            <a 
              href="#contato" 
              className="px-8 py-3.5 rounded-full font-bold border border-gray-700 bg-gray-900/50 text-gray-300 hover:text-[#ffd200] hover:border-[#ffd200]/50 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Contato
            </a>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div 
          className="lg:col-span-5 flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="relative group">
            {/* Outer animated gradient ring */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-[#f7971e] to-[#ffd200] rounded-full blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200" />
            
            {/* Main avatar container */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-gray-800 bg-[#1a1a1a]">
              <img 
                src={profilePic} 
                alt="Marcos Paulo de Souza Rocha" 
                className="w-full h-full object-cover transform scale-102 group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
