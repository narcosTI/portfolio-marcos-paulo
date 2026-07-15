import { motion } from 'motion/react';
import { ArrowRight, CloudSunRain, ShoppingBag, BarChart3, Smartphone as SmartphoneIcon } from 'lucide-react';

interface ProjectsProps {
  onOpenEcoStore: () => void;
  onOpenDashboard: () => void;
  onOpenSmartphone: () => void;
}

export default function Projects({ onOpenEcoStore, onOpenDashboard, onOpenSmartphone }: ProjectsProps) {
  const projects = [
    {
      id: 'clima',
      title: 'Clima Agora',
      description: 'App de previsão do tempo com geolocalização, mapas interativos e gráficos em tempo real.',
      image: 'https://images.unsplash.com/photo-1506784365847-b8e9d43e8d4b?w=600&h=400&fit=crop',
      tags: ['React', 'Recharts', 'Leaflet', 'API'],
      link: '#clima',
      linkLabel: 'Ver projeto',
      icon: <CloudSunRain className="text-[#ffd200]" size={20} />,
    },
    {
      id: 'ecostore',
      title: 'EcoStore',
      description: 'Loja virtual sustentável com carrinho, pagamentos e área do cliente integrada.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop',
      tags: ['React', 'LocalStorage'],
      link: '#ecostore',
      linkLabel: 'Explorar Loja',
      icon: <ShoppingBag className="text-[#ffd200]" size={20} />,
    },
    {
      id: 'dashboard',
      title: 'Dashboard Analítico',
      description: 'Painel corporativo interativo com gráficos dinâmicos e filtros em tempo real.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
      tags: ['React', 'Recharts', 'TailwindCSS'],
      link: '#dashboard',
      linkLabel: 'Explorar Dashboard',
      icon: <BarChart3 className="text-[#ffd200]" size={20} />,
    },
    {
      id: 'smartphone',
      title: 'Smartphone Virtual',
      description: 'Simulador interativo de smartphone com redes sociais funcionais, widgets de hora, apps e sistema de bloqueio.',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop',
      tags: ['React', 'CSS', 'Social Media'],
      link: '#smartphone',
      linkLabel: 'Abrir Simulador',
      icon: <SmartphoneIcon className="text-[#ffd200]" size={20} />,
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.15,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <section id="projetos" className="py-24 px-6 border-t border-gray-900 bg-black/40">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white">
            Meus <span className="bg-gradient-to-r from-[#f7971e] to-[#ffd200] bg-clip-text text-transparent">Projetos</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Uma seleção de aplicações web funcionais e responsivas desenvolvidas com dedicação e engenharia moderna.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="flex flex-col h-full bg-[#1a1a1a] border border-gray-800 rounded-2xl overflow-hidden shadow-xl hover:border-[#f7971e]/50 hover:shadow-[#f7971e]/5 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 sm:h-56 overflow-hidden bg-gray-900 group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 left-4 p-2 bg-[#1a1a1a]/80 backdrop-blur-md rounded-lg border border-gray-800">
                  {project.icon}
                </div>
              </div>

              {/* Project Info */}
              <div className="flex flex-col flex-grow p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#ffd200] transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-semibold text-[#ffd200] bg-gray-900 border border-gray-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <div>
                  <a
                    href={project.link}
                    onClick={(e) => {
                      if (project.id === 'ecostore') {
                        e.preventDefault();
                        onOpenEcoStore();
                      } else if (project.id === 'dashboard') {
                        e.preventDefault();
                        onOpenDashboard();
                      } else if (project.id === 'smartphone') {
                        e.preventDefault();
                        onOpenSmartphone();
                      }
                    }}
                    className="inline-flex items-center gap-2 font-bold text-sm text-[#ffd200] hover:text-[#f7971e] transition-colors group-links cursor-pointer"
                  >
                    <span>{project.linkLabel}</span>
                    <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
