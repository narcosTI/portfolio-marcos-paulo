import { motion } from 'motion/react';
import { Award, Users, Heart } from 'lucide-react';

export default function About() {
  const stats = [
    {
      id: 1,
      value: '5+',
      label: 'Projetos concluídos',
      icon: <Award className="text-[#ffd200]" size={24} />,
    },
    {
      id: 2,
      value: '3+',
      label: 'Clientes satisfeitos',
      icon: <Users className="text-[#ffd200]" size={24} />,
    },
    {
      id: 3,
      value: '100%',
      label: 'Dedicação total',
      icon: <Heart className="text-[#ffd200]" size={24} />,
    },
  ];

  return (
    <section id="sobre" className="py-24 px-6 border-t border-gray-900 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#151515] border border-gray-800/80 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#f7971e]/5 rounded-full blur-[80px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* About Text */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-white">
                Sobre <span className="bg-gradient-to-r from-[#f7971e] to-[#ffd200] bg-clip-text text-transparent">mim</span>
              </h2>
              
              <div className="space-y-4 text-gray-300 leading-relaxed text-base sm:text-lg font-normal">
                <p>
                  Sou o <strong className="text-white">Marcos Paulo de Souza Rocha</strong>, desenvolvedor Full Stack com experiência em criar soluções web completas e escaláveis. Trabalho com tecnologias modernas tanto no front-end quanto no back-end.
                </p>
                <p>
                  Minha abordagem combina design centrado no usuário com arquitetura de sistemas robusta, garantindo aplicações de alto desempenho e de fácil manutenção.
                </p>
                <p>
                  Além de escrever código limpo, sou um entusiasta de design e interfaces modernas. Acredito na tecnologia como uma ferramenta para simplificar processos complexos. Vamos construir algo incrível juntos?
                </p>
              </div>
            </div>

            {/* Stats Block */}
            <div className="lg:col-span-5 flex flex-col gap-5 w-full">
              {stats.map((stat) => (
                <motion.div
                  key={stat.id}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-5 p-5 bg-[#1f1f1f] border border-gray-800/60 rounded-2xl transition-all shadow-md hover:border-[#ffd200]/30"
                >
                  <div className="p-3 bg-gray-900 rounded-xl border border-gray-800">
                    {stat.icon}
                  </div>
                  <div>
                    <h4 className="text-2xl sm:text-3xl font-extrabold font-mono text-[#ffd200]">
                      {stat.value}
                    </h4>
                    <p className="text-sm text-gray-400 font-medium">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
