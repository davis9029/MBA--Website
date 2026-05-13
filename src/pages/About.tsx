import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ArrowRight, Facebook, Instagram, Mail, MapPin } from "lucide-react";

const ParallaxImage = ({ src, alt, className }: { src: string; alt: string; className?: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale: 1.2 }}
        className="absolute inset-0 w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

const About: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-brand-dark selection:bg-brand-blue selection:text-white overflow-x-hidden"
    >
      <Header />

      {/* Hero Section with Video Background */}
      <section className="relative min-h-screen flex items-center pt-32 px-6 overflow-hidden" aria-label="Hero">
        <video
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay pointer-events-none"
        >
          <source src="https://cdn.pixabay.com/video/2021/04/12/70860-536551842_large.mp4" type="video/mp4" />
        </video>
        
        {/* Large Outlined 'LEGACY' Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <h1 className="text-[20vw] font-display font-black leading-none opacity-5 tracking-tighter" style={{ WebkitTextStroke: '2px white', color: 'transparent' }}>
            LEGACY
          </h1>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-[#5de0e6] font-bold uppercase tracking-[0.3em] text-sm mb-6 block"
              >
                Sobre Nós
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-6xl md:text-8xl lg:text-9xl font-display font-bold leading-[0.9]"
                style={{ color: '#ddd1d1' }}
              >
                Building <br />
                <span className="italic font-light" style={{ color: '#867d7d' }}>The Future</span>
              </motion.h2>
            </div>
            
            <div className="lg:col-span-5 lg:pb-12">
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light italic"
              >
                "O MBA Executivo não é apenas um curso, é um manifesto para a liderança do amanhã. Onde a tradição encontra a disrupção."
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Timeline: Broken Grid Content Section */}
      <section className="py-32 px-6 relative" aria-labelledby="timeline-heading">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20 text-center md:text-left"
          >
            <h2 id="timeline-heading" className="text-4xl md:text-6xl font-display font-bold text-white mb-4">Nossa <span className="italic font-light text-brand-blue">Jornada</span></h2>
            <div className="w-24 h-1 bg-brand-blue" aria-hidden="true" />
          </motion.div>

          {/* Asymmetric Bento Grid Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:auto-rows-[200px]">
            
            {/* Milestone 1: Foundation (2015) */}
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="md:col-span-8 md:row-span-3 rounded-[2rem] overflow-hidden relative group"
            >
              <ParallaxImage 
                src="https://picsum.photos/seed/foundation-2015/1200/800" 
                alt="Foundation 2015" 
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/40 to-transparent p-12 flex flex-col justify-end pointer-events-none">
                <span className="text-brand-blue font-mono text-xl mb-2">2015</span>
                <h3 className="text-4xl font-bold text-white mb-4">A Fundação</h3>
                <p className="text-gray-300 max-w-md">Onde a visão de uma educação executiva de elite começou a ganhar forma, unindo tradição e inovação.</p>
              </div>
            </motion.div>

            {/* Vertical Label: STRATEGY */}
            <div className="md:col-span-1 md:row-span-3 hidden md:flex items-center justify-center">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="rotate-90 text-8xl font-display font-black whitespace-nowrap uppercase tracking-widest" 
                style={{ color: '#565252' }}
              >
                ESTRATEGIA
              </motion.span>
            </div>

            {/* Milestone 2: First Cohort (2017) */}
            <motion.div 
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="md:col-span-3 md:row-span-2 bg-brand-blue rounded-[2rem] p-8 flex flex-col justify-between"
            >
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowRight className="text-white" />
                </div>
                <span className="text-white font-mono font-bold">2017</span>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-white mb-2">Primeira Turma</h4>
                <p className="text-white/80 text-sm">Lançamento oficial do MBA Executivo, recebendo os primeiros líderes visionários.</p>
              </div>
            </motion.div>

            {/* Milestone 3: Expansion (2019) */}
            <motion.div 
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 50 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="md:col-span-3 md:row-span-1 bg-white/5 border border-white/10 rounded-[2rem] p-8 flex items-center justify-between"
            >
              <div className="flex flex-col">
                <span className="text-brand-blue font-mono text-sm">2019</span>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Expansão Global</span>
              </div>
              <span className="text-4xl font-display font-bold text-[#5de0e6]">INTL</span>
            </motion.div>

            {/* Milestone 4: Digital Transformation (2021) */}
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="md:col-span-4 md:row-span-2 bg-white rounded-[2rem] p-10 flex flex-col justify-center border border-black/5 shadow-xl relative overflow-hidden"
            >
              <span className="text-brand-blue font-mono text-sm mb-4">2021</span>
              <p className="text-2xl font-display italic text-brand-dark mb-6 leading-tight">
                "Integramos a tecnologia não como ferramenta, mas como DNA da nossa liderança."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-1 h-px bg-brand-blue" />
                <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">Transformação Digital</span>
              </div>
            </motion.div>

            {/* Milestone 5: Elite Network (2023) */}
            <motion.div 
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="md:col-span-5 md:row-span-2 rounded-[2rem] overflow-hidden relative group"
            >
              <ParallaxImage 
                src="https://picsum.photos/seed/network-2023/800/600" 
                alt="Elite Network 2023" 
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-brand-dark/60 flex flex-col justify-center items-center text-center p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <span className="text-[#5de0e6] font-mono text-2xl mb-2">2023</span>
                <h4 className="text-3xl font-bold text-white">500+ Líderes</h4>
                <p className="text-gray-300 mt-2">Nossa rede alcança um marco histórico de graduados influentes.</p>
              </div>
            </motion.div>

            {/* Milestone 6: Innovation Hub (2025) */}
            <motion.div 
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -50 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="md:col-span-3 md:row-span-2 flex flex-col justify-between p-8 border border-white/5 rounded-[2rem] bg-gradient-to-br from-white/5 to-transparent"
            >
              <div className="flex justify-between items-start">
                <span className="text-6xl font-display font-bold text-white/10">25'</span>
                <span className="text-brand-blue font-mono font-bold">2025</span>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Innovation Hub</h4>
                <p className="text-sm text-gray-500">Inauguração do novo centro de pesquisa e desenvolvimento executivo.</p>
              </div>
            </motion.div>

            {/* Milestone 7: Future Legacy (2026) */}
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="md:col-span-12 md:row-span-1 bg-brand-blue/10 border border-brand-blue/20 rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div className="flex items-center gap-6">
                <span className="text-4xl font-display font-black text-brand-blue">2026</span>
                <div className="h-12 w-px bg-brand-blue/30 hidden md:block" />
                <h3 className="text-2xl font-bold text-white">O Legado Continua</h3>
              </div>
              <p className="text-gray-400 max-w-xl text-center md:text-right">Redefinindo os padrões de excelência e preparando a próxima geração para os desafios de uma nova década.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default About;
