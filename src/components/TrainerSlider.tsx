import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Linkedin, Twitter, Globe } from 'lucide-react';

interface Trainer {
  id: number;
  name: string;
  specialty: string;
  image: string;
  bio?: string;
}

const TRAINERS: Trainer[] = [
  { 
    id: 1, 
    name: "Ana Silva", 
    specialty: "Estratégia Digital", 
    image: "https://picsum.photos/seed/trainer1/600/800",
    bio: "Especialista em transformação de negócios com mais de 15 anos de experiência em consultoria estratégica para empresas Fortune 500."
  },
  { 
    id: 2, 
    name: "Marco Santos", 
    specialty: "Liderança Ágil", 
    image: "https://picsum.photos/seed/trainer2/600/800",
    bio: "Pioneiro em metodologias ágeis no Brasil, ajudando equipes a alcançarem alta performance através de cultura e processos inovadores."
  },
  { 
    id: 3, 
    name: "Sofia Costa", 
    specialty: "Inovação Aberta", 
    image: "https://picsum.photos/seed/trainer3/600/800",
    bio: "Doutora em Inovação, Sofia conecta startups e grandes corporações para criar ecossistemas de crescimento sustentável."
  },
  { 
    id: 4, 
    name: "Ricardo Pereira", 
    specialty: "Transformação Digital", 
    image: "https://picsum.photos/seed/trainer4/600/800",
    bio: "Líder de tecnologia focado em modernização de infraestrutura e implementação de soluções baseadas em dados."
  },
  { 
    id: 5, 
    name: "Helena Matos", 
    specialty: "Gestão de Mudança", 
    image: "https://picsum.photos/seed/trainer5/600/800",
    bio: "Psicóloga organizacional dedicada a mitigar resistências e potencializar o capital humano durante transições complexas."
  },
  { 
    id: 6, 
    name: "Tiago Oliveira", 
    specialty: "IA Generativa", 
    image: "https://picsum.photos/seed/trainer6/600/800",
    bio: "Engenheiro de ML com foco em aplicações práticas de IA para otimização de fluxos de trabalho criativos e operacionais."
  },
];

const TrainerSlider: React.FC = () => {
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);

  // Duplicate trainers for seamless loop
  const cards = [...TRAINERS, { id: 'cta', isCTA: true }];
  const allCards = [...cards, ...cards]; // Duplicate once for seamless loop

  return (
    <div className="w-full overflow-hidden py-12 relative">
      {/* Subtle background glow to illuminate cards */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-blue/5 to-transparent pointer-events-none" />
      
      <div className="flex w-max gap-6 pr-6 animate-marquee">
        {allCards.map((item, idx) => (
          <div 
            key={`${item.id}-${idx}`}
            className="flex-shrink-0 w-[280px] md:w-[320px] lg:w-[360px]"
          >
            {'isCTA' in item ? (
              <div className="aspect-[3/4] rounded-3xl bg-gradient-to-br from-brand-blue/20 to-purple-500/20 backdrop-blur-xl border border-white/10 flex items-center justify-center p-8 text-center group relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  className="relative z-10 px-8 py-4 bg-white text-black font-bold rounded-full shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)] transition-all uppercase tracking-widest text-sm"
                >
                  Ver Mais
                </motion.button>
              </div>
            ) : (
              <button 
                type="button"
                className="w-full text-left space-y-4 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-brand-blue rounded-3xl p-1"
                onClick={() => setSelectedTrainer(item as Trainer)}
                aria-label={`Ver detalhes de ${(item as Trainer).name}`}
              >
                <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-white/5 relative">
                  <img 
                    src={(item as Trainer).image} 
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 scale-110 group-hover:scale-100 transition-all duration-700 pointer-events-none" aria-hidden="true" />
                  
                  {/* Hover Info Overlay */}
                  <div className="absolute inset-0 flex items-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5de0e6] mb-2 block">Clique para detalhes</span>
                    </div>
                  </div>
                </div>
                <div className="px-2">
                  <h4 className="text-xl font-bold text-white tracking-tight">{(item as Trainer).name}</h4>
                  <p className="text-sm text-[#5de0e6]/80 font-medium tracking-wide">{(item as Trainer).specialty}</p>
                </div>
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Trainer Detail Modal */}
      <AnimatePresence>
        {selectedTrainer && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8" role="dialog" aria-modal="true" aria-labelledby="modal-trainer-name">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTrainer(null)}
              className="absolute inset-0 bg-brand-dark/90 backdrop-blur-md"
              aria-hidden="true"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-brand-dark border border-white/10 rounded-[40px] overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedTrainer(null)}
                aria-label="Fechar detalhes"
                className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="w-full md:w-2/5 aspect-[3/4] md:aspect-auto relative">
                <img 
                  src={selectedTrainer.image} 
                  alt=""
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent md:bg-gradient-to-r" aria-hidden="true" />
              </div>

              <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
                <div className="mb-8">
                  <span className="text-[#5de0e6] font-bold uppercase tracking-widest text-xs mb-3 block">Trainer Especialista</span>
                  <h2 id="modal-trainer-name" className="text-4xl md:text-5xl font-bold text-white mb-2">{selectedTrainer.name}</h2>
                  <p className="text-xl text-gray-400 font-medium">{selectedTrainer.specialty}</p>
                </div>

                <div className="mb-10">
                  <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Sobre</h3>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {selectedTrainer.bio || "Biografia em breve. Este trainer é um dos nossos principais especialistas em inovação e transformação digital."}
                  </p>
                </div>

                <div className="flex items-center gap-6">
                  <a href="#" aria-label={`LinkedIn de ${selectedTrainer.name}`} className="text-gray-400 hover:text-[#5de0e6] transition-colors"><Linkedin className="w-6 h-6" aria-hidden="true" /></a>
                  <a href="#" aria-label={`Twitter de ${selectedTrainer.name}`} className="text-gray-400 hover:text-[#5de0e6] transition-colors"><Twitter className="w-6 h-6" aria-hidden="true" /></a>
                  <a href="#" aria-label={`Website de ${selectedTrainer.name}`} className="text-gray-400 hover:text-[#5de0e6] transition-colors"><Globe className="w-6 h-6" aria-hidden="true" /></a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TrainerSlider;
