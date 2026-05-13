import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Linkedin, Copy, CheckCircle, Send, MessageSquare } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useUI } from '../context/UIContext';

const Contactos: React.FC = () => {
  const { setIsHeaderHidden } = useUI();
  const [hoveredTile, setHoveredTile] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [formFocused, setFormFocused] = useState(false);

  useEffect(() => {
    setIsHeaderHidden(formFocused);
  }, [formFocused, setIsHeaderHidden]);

  const handleCopy = () => {
    navigator.clipboard.writeText('info@mbaexectutivo.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tiles = [
    { id: 1, title: 'Concierge', type: 'form' },
    { id: 2, title: 'Global Map', type: 'map' },
    { id: 3, title: 'Direct Line', type: 'info', icon: Phone, data: '+351 210 000 000', sub: 'WhatsApp Disponível', link: 'tel:+351210000000' },
    { id: 4, title: 'Corporate Email', type: 'info', icon: Mail, data: 'info@mbaexectutivo.com', sub: 'Resposta em 24h', action: handleCopy },
    { id: 5, title: 'Global Presence', type: 'info', icon: MapPin, data: 'R. Jaime Lopes Amorim, 4465-004 São Mamede de Infesta.', sub: '9:00 - 18:00 (WET)', link: 'https://www.google.com/maps/place/PEA+-+Porto+Executive+Academy/@41.1897126,-8.5984516,17z/data=!3m1!4b1!4m6!3m5!1s0xd2465113b8b3745:0x35cb2cbc59bec0ad!8m2!3d41.1897126!4d-8.5984516!16s%2Fg%2F11hrb2752t?entry=ttu&g_ep=EgoyMDI2MDQwOC4wIKXMDSoASAFQAw%3D%3D' },
    { id: 6, title: 'Professional Network', type: 'info', icon: Linkedin, data: 'timeleft-mba', sub: '12.4k Seguidores', link: 'https://linkedin.com/company/timeleft-mba' },
  ];

  return (
    <div className="min-h-screen bg-[#004aad] relative overflow-hidden font-sans selection:bg-[#5de0e6]/30">
      {/* Fluid Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] bg-[#5de0e6] rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#5de0e6] rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <Header />

      <main className="relative z-10 pt-32 pb-20 px-6 md:px-10 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-black tracking-tighter mb-4">
            Contactos<span className="text-[#5de0e6]">.</span>
          </h1>
          <p className="text-black/60 text-xl font-medium max-w-2xl">
            A nossa equipa de concierge está disponível para desenhar o seu percurso de liderança personalizado.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {/* Tile 1: Concierge Form (Large Vertical) */}
          <motion.div
            onHoverStart={() => setHoveredTile(1)}
            onHoverEnd={() => setHoveredTile(null)}
            animate={{ 
              scale: hoveredTile === 1 ? 1.02 : 1,
              y: hoveredTile === 1 ? -10 : 0,
              opacity: hoveredTile !== null && hoveredTile !== 1 ? 0.4 : 1,
              filter: hoveredTile !== null && hoveredTile !== 1 ? 'blur(4px)' : 'blur(0px)'
            }}
            className="md:row-span-2 bg-white/20 backdrop-blur-[45px] border border-white/40 rounded-[40px] p-10 flex flex-col shadow-2xl transition-all duration-500"
          >
            <div className="mb-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#5de0e6] mb-2 block">Concierge</span>
              <h2 className="text-3xl font-bold text-black">Enviar Mensagem</h2>
            </div>

            <form className="flex-grow flex flex-col gap-8">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="Nome Completo"
                  onFocus={() => setFormFocused(true)}
                  onBlur={() => setFormFocused(false)}
                  className="w-full bg-transparent border-b-2 border-black/10 py-3 text-lg font-medium text-black placeholder:text-black/30 focus:outline-none focus:border-[#5de0e6] transition-all"
                />
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#5de0e6] group-focus-within:w-full transition-all duration-500 shadow-[0_0_10px_rgba(93,224,230,0.5)]" />
              </div>

              <div className="relative group">
                <input 
                  type="email" 
                  placeholder="Email Corporativo"
                  onFocus={() => setFormFocused(true)}
                  onBlur={() => setFormFocused(false)}
                  className="w-full bg-transparent border-b-2 border-black/10 py-3 text-lg font-medium text-black placeholder:text-black/30 focus:outline-none focus:border-[#5de0e6] transition-all"
                />
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#5de0e6] group-focus-within:w-full transition-all duration-500 shadow-[0_0_10px_rgba(93,224,230,0.5)]" />
              </div>

              <div className="relative group flex-grow">
                <textarea 
                  placeholder="A sua mensagem..."
                  onFocus={() => setFormFocused(true)}
                  onBlur={() => setFormFocused(false)}
                  className="w-full h-full bg-transparent border-b-2 border-black/10 py-3 text-lg font-medium text-black placeholder:text-black/30 focus:outline-none focus:border-[#5de0e6] transition-all resize-none"
                />
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#5de0e6] group-focus-within:w-full transition-all duration-500 shadow-[0_0_10px_rgba(93,224,230,0.5)]" />
              </div>

              <button className="relative w-full group/btn overflow-hidden py-5 bg-black text-white text-xs font-bold uppercase tracking-[0.3em] rounded-2xl transition-all shadow-xl mt-4">
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Enviar Mensagem <Send className="w-4 h-4" />
                </span>
                <div className="absolute inset-0 bg-[#5de0e6] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
              </button>
            </form>
          </motion.div>

          {/* Tile 2: Global Map (Large Square) */}
          <motion.div
            onHoverStart={() => setHoveredTile(2)}
            onHoverEnd={() => setHoveredTile(null)}
            animate={{ 
              scale: hoveredTile === 2 ? 1.02 : 1,
              y: hoveredTile === 2 ? -10 : 0,
              opacity: hoveredTile !== null && hoveredTile !== 2 ? 0.4 : 1,
              filter: hoveredTile !== null && hoveredTile !== 2 ? 'blur(4px)' : 'blur(0px)'
            }}
            className="md:col-span-2 md:row-span-1 bg-black/10 backdrop-blur-[45px] border border-white/10 rounded-[40px] overflow-hidden relative group shadow-2xl transition-all duration-500"
          >
            {/* Stylized Map Placeholder */}
            <div className="absolute inset-0 opacity-40 mix-blend-overlay">
              <svg className="w-full h-full" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M100 200Q150 150 200 200T300 200T400 250T500 200T600 150T700 200" stroke="#5de0e6" strokeWidth="2" strokeDasharray="10 10" />
                <circle cx="400" cy="200" r="150" stroke="#5de0e6" strokeWidth="1" />
                <circle cx="400" cy="200" r="100" stroke="#5de0e6" strokeWidth="1" />
                <circle cx="400" cy="200" r="50" stroke="#5de0e6" strokeWidth="1" />
              </svg>
            </div>
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-[#5de0e6]/20 rounded-full blur-xl animate-ping" />
                <MapPin className="w-12 h-12 text-[#5de0e6] relative z-10" />
              </div>
            </div>

            <div className="absolute bottom-8 left-8">
              <h2 className="text-2xl font-bold text-white mb-1">Porto, Portugal</h2>
              <p className="text-[#5de0e6] font-bold text-sm uppercase tracking-widest">Sede Global</p>
            </div>
          </motion.div>

          {/* Small Tiles (3, 4, 5, 6) */}
          {[3, 4, 5, 6].map((id) => {
            const tile = tiles.find(t => t.id === id)!;
            const Icon = tile.icon!;
            
            return (
              <motion.div
                key={id}
                onHoverStart={() => setHoveredTile(id)}
                onHoverEnd={() => setHoveredTile(null)}
                animate={{ 
                  scale: hoveredTile === id ? 1.05 : 1,
                  y: hoveredTile === id ? -10 : 0,
                  opacity: hoveredTile !== null && hoveredTile !== id ? 0.4 : 1,
                  filter: hoveredTile !== null && hoveredTile !== id ? 'blur(4px)' : 'blur(0px)'
                }}
                className="bg-white/10 backdrop-blur-[45px] border border-white/20 rounded-[40px] p-8 flex flex-col justify-between group shadow-xl transition-all duration-500 cursor-pointer"
                onClick={() => {
                  if (tile.link) window.open(tile.link, '_blank');
                  if (tile.action) tile.action();
                }}
              >
                <div className="flex justify-between items-start">
                  <div className={`p-3 rounded-2xl bg-black/5 text-black group-hover:bg-[#5de0e6] group-hover:text-black transition-colors ${id === 3 ? 'animate-pulse shadow-[0_0_15px_rgba(93,224,230,0.5)]' : ''}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  {id === 4 && (
                    <div className="text-black/40 hover:text-black transition-colors">
                      {copied ? <CheckCircle className="w-5 h-5 text-[#5de0e6]" /> : <Copy className="w-5 h-5" />}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-black/40 mb-2">{tile.title}</h3>
                  <p className="text-xl font-bold text-black break-words leading-tight mb-1">{tile.data}</p>
                  <p className="text-sm font-bold text-[#004aad]/60">{tile.sub}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contactos;
