import React, { useState } from 'react';
import { motion, AnimatePresence } from "motion/react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FluidSimulation from "../components/FluidSimulation";
import { 
  ArrowRight, 
  Linkedin, 
  Instagram, 
  Sparkles, 
  Search,
  Filter,
  ExternalLink,
  MessageCircle,
  Share2,
  Rocket
} from "lucide-react";
import { Link } from 'react-router-dom';

type NewsType = 'linkedin' | 'instagram' | 'artigo' | 'inovacao';

interface NewsItem {
  id: string;
  type: NewsType;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  link: string;
  content?: string;
  socialProof?: {
    user: string;
    comment: string;
    avatar: string;
  }[];
}

const newsData: NewsItem[] = [
  {
    id: 'inscricoes-abertas',
    type: 'artigo',
    title: 'Inscrições Abertas: O Futuro da Gestão Executiva',
    excerpt: 'Descubra como o nosso MBA está a moldar os líderes de amanhã através de uma abordagem prática e tecnológica.',
    date: '27 de Abril, 2026',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop',
    link: '/noticias/inscricoes-abertas',
    content: `
      O nosso MBA Executivo está com inscrições abertas para o próximo ciclo académico. 
      Este programa foi desenhado para profissionais que procuram não apenas conhecimento, mas uma transformação real na sua forma de liderar.
      
      ### O Projeto Global
      No coração do nosso MBA está o Projeto Global – uma experiência integrativa onde os alunos aplicam todo o conhecimento adquirido num desafio empresarial real, escalável e de alto impacto. 
      Não é apenas uma tese; é um modelo de negócio pronto para o mercado.
    `,
    socialProof: [
      {
        user: '@marta_executiva',
        comment: 'A melhor decisão de carreira que tomei este ano! #MBAExecutivo #Liderança',
        avatar: 'https://i.pravatar.cc/150?u=marta'
      },
      {
        user: 'João Silva',
        comment: 'O Projeto Global deu-me as ferramentas para lançar a minha própria startup tecnológica.',
        avatar: 'https://i.pravatar.cc/150?u=joao'
      }
    ]
  },
  {
    id: 'post-linkedin-1',
    type: 'linkedin',
    title: 'Transformação Digital nas PME',
    excerpt: 'A digitalização não é mais uma opção, é um requisito de sobrevivência. Veja as nossas dicas no LinkedIn.',
    date: 'há 1 dia',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2026&auto=format&fit=crop',
    link: 'https://linkedin.com'
  },
  {
    id: 'post-insta-1',
    type: 'instagram',
    title: 'Snapshot do Campus: Inovação em Acção',
    excerpt: 'Momentos da nossa última aula sobre Business Intelligence e IA Aplicada.',
    date: 'há 5 horas',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop',
    link: 'https://instagram.com'
  },
  {
    id: 'inovacao-1',
    type: 'inovacao',
    title: 'Novo Módulo: Sustentabilidade e ESG',
    excerpt: 'Apresentamos o nosso novo módulo curricular focado em governação ética e sustentabilidade empresarial.',
    date: '20 de Abril, 2026',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2070&auto=format&fit=crop',
    link: '#'
  },
  {
    id: 'artigo-2',
    type: 'artigo',
    title: 'Gestão de Operações na Era da IA',
    excerpt: 'Como a inteligência artificial está a optimizar cadeias de abastecimento e processos internos.',
    date: '15 de Abril, 2026',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop',
    link: '#'
  }
];

const News: React.FC = () => {
  const [filter, setFilter] = useState<string>('Tudo');
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  const filters = ['Tudo', 'LinkedIn', 'Instagram', 'Inovações Académicas'];

  const filteredNews = newsData.filter(item => {
    if (filter === 'Tudo') return true;
    if (filter === 'LinkedIn') return item.type === 'linkedin';
    if (filter === 'Instagram') return item.type === 'instagram';
    if (filter === 'Inovações Académicas') return item.type === 'inovacao' || item.type === 'artigo';
    return true;
  });

  return (
    <div className="min-h-screen bg-brand-dark selection:bg-brand-blue selection:text-white overflow-x-hidden font-sans">
      <Header />
      
      {/* Background Fluid Simulation */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-30" aria-hidden="true">
        <FluidSimulation />
      </div>

      <main className="relative z-10 pt-40 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="mb-16">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-brand-blue font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
            >
              The Executive Network
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-display font-bold text-white tracking-tighter leading-[0.9] mb-12"
            >
              News <span className="italic font-light text-brand-blue">Hub</span>
            </motion.h1>

            {/* Filter Navigation */}
            <div className="flex flex-wrap gap-4 items-center border-y border-white/10 py-8">
              <Filter className="w-4 h-4 text-[#5de0e6] mr-4" />
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                    filter === f 
                    ? 'bg-[#5de0e6] text-black shadow-[0_0_20px_rgba(93,224,230,0.4)]' 
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Asymmetric Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredNews.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative group cursor-pointer overflow-hidden rounded-[3rem] border border-white/5 bg-white/5 backdrop-blur-[45px] shadow-2xl flex flex-col ${
                    index % 3 === 0 ? 'md:col-span-8 h-[600px]' : 'md:col-span-4 h-[600px]'
                  }`}
                >
                  <div className="absolute top-10 right-10 z-20">
                    <div className="p-3 bg-black/5 backdrop-blur-md rounded-2xl border border-black/10">
                      {item.type === 'linkedin' && <Linkedin className="w-5 h-5 text-[#0A66C2]" />}
                      {item.type === 'instagram' && <Instagram className="w-5 h-5 text-[#E4405F]" />}
                      {item.type === 'artigo' && <Sparkles className="w-5 h-5 text-[#FFD700]" />}
                      {item.type === 'inovacao' && <Sparkles className="w-5 h-5 text-brand-blue" />}
                    </div>
                  </div>

                  {/* Image Container with Floating Animation */}
                  <div className="absolute inset-0 overflow-hidden">
                    <motion.img 
                      animate={{ 
                        y: [0, -10, 0],
                        scale: [1, 1.02, 1]
                      }}
                      transition={{ 
                        duration: 8, 
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Content Area */}
                  <div className="relative mt-auto p-12 bg-gradient-to-t from-white/90 via-white/40 to-transparent">
                    <div className="mb-6">
                      <span className="px-3 py-1 bg-black text-[10px] font-bold uppercase tracking-widest text-[#5de0e6] rounded-full mb-4 inline-block">
                        {item.type}
                      </span>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black">{item.date}</p>
                    </div>
                    
                    <h3 className="text-3xl font-display font-bold text-black mb-4 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-black/70 font-medium text-sm line-clamp-2 mb-8">
                      {item.excerpt}
                    </p>

                    <button 
                      onClick={() => item.type === 'artigo' ? setSelectedArticle(item) : window.open(item.link, '_blank')}
                      className="flex items-center gap-4 text-[10px] font-bold text-black uppercase tracking-[0.3em] group-hover:gap-6 transition-all"
                    >
                      {item.type === 'artigo' ? 'Ler artigo completo' : 'Ver post original'}
                      <div className="w-8 h-8 rounded-full border border-black/20 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Article Detail View (The Bridge) */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-brand-dark/95 backdrop-blur-3xl overflow-y-auto"
          >
            <div className="max-w-4xl mx-auto py-24 px-6 relative">
              <button 
                onClick={() => setSelectedArticle(null)}
                className="fixed top-12 right-12 w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors z-[210]"
              >
                ✖
              </button>

              <div className="space-y-12">
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                >
                  <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-[500px] object-cover rounded-[4rem] shadow-2xl mb-12 shadow-brand-blue/20" />
                  
                  <div className="flex items-center gap-4 mb-8">
                    <span className="px-4 py-2 bg-[#5de0e6] text-[10px] font-bold uppercase tracking-widest text-black rounded-full">
                      Destaque Académico
                    </span>
                    <span className="text-white/40 font-bold uppercase text-[10px] tracking-widest">{selectedArticle.date}</span>
                  </div>

                  <h1 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tighter mb-12 leading-[0.9]">
                    {selectedArticle.title}
                  </h1>

                  <div className="prose prose-invert max-w-none prose-p:text-xl prose-p:font-light prose-p:leading-relaxed text-white/80 space-y-8">
                    {selectedArticle.content?.split('\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </motion.div>

                {/* Sign-up Bridge */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  className="bg-[#5de0e6] rounded-[3rem] p-12 md:p-20 text-black text-center relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform">
                    <Rocket className="w-32 h-32" />
                  </div>
                  <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 tracking-tighter">
                    Pronto para <span className="italic font-light">liderar</span>?
                  </h2>
                  <p className="text-lg font-bold mb-12 max-w-2xl mx-auto opacity-80 uppercase tracking-widest">
                    As inscrições para o próximo ciclo do MBA Executivo fecham em breve. Garanta o seu lugar na elite empresarial.
                  </p>
                  <button className="px-12 py-6 bg-[#000000] text-[#5de0e6] rounded-full text-xs font-bold uppercase tracking-[0.3em] hover:bg-[#5de0e6] hover:text-[#000000] transition-all shadow-2xl shadow-[#5de0e6]/20">
                    Abrir Wizard de Inscrição
                  </button>
                </motion.div>

                {/* Social Proof Footer */}
                <div className="border-t border-white/10 pt-16">
                  <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-[#5de0e6] mb-12">Social Proof & Mentions</h4>
                  <div className="grid md:grid-cols-2 gap-8">
                    {selectedArticle.socialProof?.map((proof, i) => (
                      <div key={i} className="p-8 rounded-[2rem] bg-white/5 border border-white/10 flex gap-6">
                        <img src={proof.avatar} alt={proof.user} className="w-14 h-14 rounded-full border-2 border-[#5de0e6]" />
                        <div>
                          <p className="font-bold text-white mb-2">{proof.user}</p>
                          <p className="text-sm text-white/60 leading-relaxed italic">"{proof.comment}"</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default News;
