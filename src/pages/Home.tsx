import React, { useState } from 'react';
import { motion } from "motion/react";
import { ReactNode } from "react";
import { Link } from "react-router-dom";
import FluidSimulation from "../components/FluidSimulation";
import TrainerSlider from "../components/TrainerSlider";
import VideoTestimonials from "../components/VideoTestimonials";
import Header from "../components/Header";
import Footer from "../components/Footer";
import OnboardingModal from "../components/OnboardingModal";
import { 
  ArrowRight, 
  Zap, 
  Rocket, 
  Lightbulb, 
  LayoutGrid, 
  BarChart3,
  Instagram,
  Facebook,
  Mail,
  MapPin,
  Check,
  Users,
  Wallet,
  Clock,
  Calendar,
  Globe,
  CircleDollarSign,
  Building2,
  Briefcase
} from "lucide-react";

const NavItem = ({ children, href = "#" }: { children: ReactNode; href?: string }) => (
  <a href={href} className="text-xs font-medium tracking-widest uppercase hover:text-brand-blue transition-colors">
    {children}
  </a>
);

const ServiceCard = ({ icon: Icon, title }: { icon: any; title: string }) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-brand-blue backdrop-blur-sm"
  >
    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.3)]">
      <Icon className="w-6 h-6 text-brand-blue" />
    </div>
    <span className="text-sm font-bold leading-tight text-white">{title}</span>
  </motion.div>
);

const Home: React.FC = () => {
  const [onboardingType, setOnboardingType] = useState<'login' | 'signup' | null>(null);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-brand-dark selection:bg-brand-blue selection:text-white overflow-x-hidden"
    >
      <Header />

      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        aria-label="Introdução"
        className="relative !overflow-hidden group !border-none !outline-none !shadow-none !bg-transparent"
        style={{ 
          paddingLeft: '25px', 
          paddingTop: '166px', 
          height: '557.198px',
          overflow: 'hidden'
        }}
      >
        {/* Interactive Fluid Simulation Background */}
        <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
          <FluidSimulation />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-7xl font-display font-black leading-[1.1] mb-4 !text-[#ffebeb]"
              >
                MBA Executivo
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl md:text-2xl font-display font-medium text-white mb-10 tracking-tight"
              >
                Formamos líderes, criamos futuros
              </motion.p>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                className="group flex items-center gap-3 px-8 py-4 rounded-full border-2 border-[#f4f4f4] text-white font-bold tracking-wider uppercase text-sm hover:bg-white hover:text-brand-blue transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                REINVENT YOUR FUTURE WITH US
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block"
            >
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* PÚBLICO-ALVO Section */}
      <section className="px-6 relative bg-[#004aad]" style={{ paddingTop: '87px', paddingBottom: '67px' }} aria-labelledby="target-audience-heading">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 md:p-20 bg-[#fff6f6]/60 border-[#938d8d] border rounded-[40px] text-center"
          >
            <motion.h2 
              id="target-audience-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-black !text-black uppercase tracking-tighter mb-8"
            >
              A QUEM SE DESTINA
            </motion.h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  title: "Gestores", 
                  icon: Users, 
                  desc: "Líderes que buscam excelência e visão estratégica para as suas equipas." 
                },
                { 
                  title: "PMEs", 
                  icon: Building2, 
                  desc: "Empresas em crescimento que procuram consolidar a sua posição no mercado." 
                },
                { 
                  title: "Startups", 
                  icon: Rocket, 
                  desc: "Projetos inovadores que necessitam de escala e gestão profissionalizada." 
                },
                { 
                  title: "Empresários", 
                  icon: Briefcase, 
                  desc: "Investidores e visionários focados em impacto e rentabilidade sustentável." 
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 rounded-[32px] !bg-white/40 !backdrop-blur-[45px] border border-white/60 flex flex-col items-center text-center group h-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-black/10 transition-all duration-300">
                    <item.icon className="w-8 h-8 !text-black" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-display font-black !text-black uppercase tracking-tighter mb-4">{item.title}</h3>
                  <p className="text-sm !text-black/70 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* O SEU PRÓXIMO PASSO Section */}
      <section className="pb-32 pt-[46px] px-6 relative overflow-hidden !bg-transparent" aria-labelledby="next-step-heading">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <motion.h2 
              id="next-step-heading" 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-display font-black !text-white tracking-tighter mb-8 uppercase"
            >
              O SEU PRÓXIMO PASSO
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl md:text-2xl font-light leading-relaxed !text-white max-w-4xl mx-auto"
            >
              Este programa é desenhado para profissionais que pretendem assumir funções de direção nos próximos 3 a 5 anos e procuram impacto real na gestão.
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-[1fr_300px] gap-8 items-center">
            {/* Information Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { 
                  icon: Calendar, 
                  title: "PRÓXIMA EDIÇÃO", 
                  content: "21 de Setembro de 2026" 
                },
                { 
                  icon: Clock, 
                  title: "DURAÇÃO", 
                  content: "16 Meses de Formação (504h a 552h totais)" 
                },
                { 
                  icon: Globe, 
                  title: "REGIME", 
                  content: "Executivo / Híbrido (Presencial/Online)" 
                },
                { 
                  icon: CircleDollarSign, 
                  title: "INVESTIMENTO", 
                  content: "A partir de 7.500€ (Pagamento faseado)" 
                }
              ].map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-[32px] !bg-white/40 !backdrop-blur-[45px] border border-white/60 flex flex-col items-center text-center group h-full shadow-lg"
                >
                  <card.icon className="w-8 h-8 !text-black mb-6" strokeWidth={1.5} />
                  <h4 className="text-[10px] font-bold mb-3 !text-black uppercase tracking-[0.2em]">{card.title}</h4>
                  <p className="text-sm !text-black leading-snug font-bold">
                    {card.content}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4">
              <motion.button
                onClick={() => setOnboardingType('signup')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-5 rounded-full bg-[#5de0e6] !text-black font-black uppercase text-xs tracking-widest shadow-lg shadow-[#5de0e6]/20 transition-all"
              >
                Pedido de brochura
              </motion.button>
              <motion.a
                href="https://docs.google.com/forms/d/e/1FAIpQLScciecKulikS_88ZcneiURcB75JohyydVEK-h0nPi39-0OIWw/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-5 rounded-full !bg-black border border-[#5de0e6] !text-[#5de0e6] font-black uppercase text-xs tracking-widest transition-all flex items-center justify-center text-center"
              >
                Candidatar-se
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <motion.section 
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ type: "spring", stiffness: 100, damping: 12, bounce: 0.4 }}
        aria-labelledby="intro-heading"
        className="py-24 px-6 animate-flow-bg overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col gap-24">
            <div>
              <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-300 mb-12 text-center max-w-4xl mx-auto">
                Acreditamos que a teoria só tem valor quando gera impacto concreto. O MBA Executivo prepara líderes para enfrentar desafios reais de gestão, combinando visão estratégica com uma forte ligação ao mundo empresarial.
              </p>
              
              <div className="flex justify-center mb-8">
                <h3 id="intro-heading" className="text-lg font-bold uppercase tracking-widest px-6 py-2 bg-black rounded-lg">escolha como:</h3>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <ServiceCard icon={Zap} title="Aplicação Prática Imediata" />
                <ServiceCard icon={Briefcase} title="Ligação ao Tecido Empresarial" />
                <ServiceCard icon={Rocket} title="Rede Profissional Qualificada" />
                <ServiceCard icon={Lightbulb} title="Mentoria e Coaching" />
                <ServiceCard icon={LayoutGrid} title="Projetos Reais" />
                <ServiceCard icon={BarChart3} title="Visão Estratégica Transversal" />
              </div>
            </div>

            <div className="flex flex-col items-center cursor-default w-full">
              <h3 className="text-3xl md:text-5xl font-display font-black !text-black uppercase tracking-tighter mb-12 text-center">
                Formadores
              </h3>
              <div className="w-full">
                <TrainerSlider />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Video Testimonials Section */}
      <VideoTestimonials />

      {/* Executive Pulse Section */}
      <section className="py-24 px-6 relative" aria-labelledby="pulse-heading">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div>
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-brand-blue font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
              >
                Actualizações em Tempo Real
              </motion.span>
              <motion.h2 
                id="pulse-heading"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-display font-bold text-white tracking-tighter"
              >
                The Executive <span className="italic font-light text-brand-blue">Pulse</span>
              </motion.h2>
            </div>
            <Link to="/noticias" className="group flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#5de0e6] hover:text-white transition-colors">
              Ver tudo no News Hub
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1: Internal News */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative h-[450px] rounded-[3rem] overflow-hidden cursor-pointer shadow-2xl border border-white/10 bg-white/10 backdrop-blur-[45px]"
            >
              <div className="absolute inset-0 p-12 flex flex-col justify-end bg-gradient-to-t from-white/90 via-white/60 to-transparent">
                <div className="mb-6">
                  <span className="px-3 py-1 bg-black text-[10px] font-bold uppercase tracking-widest text-[#5de0e6] rounded-full mb-4 inline-block">
                    Destaque Interno
                  </span>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#000000]">27 de Abril, 2026</p>
                </div>
                <h3 className="text-4xl font-display font-bold text-[#000000] mb-6 leading-tight">
                  Inscrições Abertas para o MBA: <span className="text-brand-blue italic">Reinvente o seu Futuro</span>
                </h3>
                <Link to="/noticias" className="w-14 h-14 rounded-full border-2 border-black/20 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                  <ArrowRight className="w-6 h-6" />
                </Link>
              </div>
              <div className="absolute top-10 right-10 opacity-10 group-hover:opacity-40 transition-opacity">
                <Rocket className="w-12 h-12 text-black" />
              </div>
            </motion.div>

            {/* Card 2: Social Mirror */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative h-[450px] rounded-[3rem] overflow-hidden cursor-pointer shadow-2xl border border-white/10 bg-white/10 backdrop-blur-[45px]"
            >
              <div className="absolute top-10 right-10 z-20">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                  <Instagram className="w-6 h-6 text-[#E4405F]" />
                </div>
              </div>

              <div className="absolute inset-0">
                <img 
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop" 
                  alt="Social Post"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-20"
                />
              </div>

              <div className="absolute inset-0 p-12 flex flex-col justify-end bg-gradient-to-t from-white/95 via-white/80 to-transparent">
                <div className="mb-6">
                  <span className="px-3 py-1 bg-black text-[10px] font-bold uppercase tracking-widest text-[#5de0e6] rounded-full mb-4 inline-block">
                    Latest Social
                  </span>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#000000]">há 2 horas</p>
                </div>
                <h3 className="text-4xl font-display font-bold text-[#000000] mb-6 leading-tight">
                  A liderança não é um título, é um comportamento. <span className="text-brand-blue italic">Insight do dia.</span>
                </h3>
                <div className="flex items-center gap-2 text-xs font-bold text-black uppercase tracking-widest group-hover:gap-4 transition-all">
                  Ver no Instagram <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6" aria-labelledby="contact-heading">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            whileHover={{ scale: 1.01, boxShadow: "0 20px 60px rgba(0, 102, 255, 0.4)" }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="bg-brand-blue rounded-[2rem] p-8 md:p-16 shadow-[0_0_100px_rgba(0,102,255,0.3)] relative overflow-hidden min-h-[644.333px] flex flex-col justify-center cursor-default"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-black/10 rounded-full blur-3xl" aria-hidden="true" />
            
            <div className="relative z-10">
              <h2 id="contact-heading" className="text-3xl md:text-5xl font-display italic font-light mb-2">vamos</h2>
              <h3 className="text-4xl md:text-6xl font-display font-bold mb-12">conversar?</h3>
              
              <form className="grid md:grid-cols-2 gap-8">
                <div className="space-y-1">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest opacity-80">nome</label>
                  <input id="name" type="text" className="w-full bg-transparent border-b-2 border-white/30 py-2 focus:border-white outline-none transition-colors" required />
                </div>
                <div className="space-y-1">
                  <label htmlFor="company" className="text-xs font-bold uppercase tracking-widest opacity-80">empresa</label>
                  <input id="company" type="text" className="w-full bg-transparent border-b-2 border-white/30 py-2 focus:border-white outline-none transition-colors" />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label htmlFor="help" className="text-xs font-bold uppercase tracking-widest opacity-80">como podemos te ajudar a crescer?</label>
                  <select id="help" className="w-full bg-transparent border-b-2 border-white/30 py-2 focus:border-white outline-none transition-colors appearance-none">
                    <option className="bg-brand-blue">Selecione uma opção</option>
                    <option className="bg-brand-blue">Consultoria</option>
                    <option className="bg-brand-blue">Palestras</option>
                    <option className="bg-brand-blue">Treinamentos</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest opacity-80">e-mail</label>
                  <input id="email" type="email" className="w-full bg-transparent border-b-2 border-white/30 py-2 focus:border-white outline-none transition-colors" required />
                </div>
                <div className="space-y-1">
                  <label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest opacity-80">telefone</label>
                  <input id="phone" type="tel" className="w-full bg-transparent border-b-2 border-white/30 py-2 focus:border-white outline-none transition-colors" />
                </div>
                
                <div className="md:col-span-2 flex flex-col md:flex-row items-center justify-between gap-8 mt-8">
                  <div className="flex items-center gap-3 bg-white/10 px-4 py-3 rounded-lg border border-white/20">
                    <div className="w-5 h-5 border-2 border-white/50 rounded flex items-center justify-center" aria-hidden="true">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-xs font-medium">Não sou um robô</span>
                    <img src="https://www.gstatic.com/recaptcha/api2/logo_48.png" alt="reCAPTCHA" className="w-6 h-6 ml-4" />
                  </div>
                  
                  <motion.button
                    whileHover={{ x: 5 }}
                    type="submit"
                    className="flex items-center gap-4 text-xl font-bold uppercase tracking-widest group"
                  >
                    ENVIAR
                    <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center group-hover:bg-white group-hover:text-brand-blue transition-all">
                      <ArrowRight className="w-6 h-6" aria-hidden="true" />
                    </div>
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />

      <OnboardingModal 
        type={onboardingType || 'signup'}
        isOpen={onboardingType !== null}
        onClose={() => setOnboardingType(null)}
      />
    </motion.div>
  );
};

export default Home;
