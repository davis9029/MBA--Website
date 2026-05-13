import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useUI } from '../context/UIContext';

type ProductType = 'Módulo' | 'Workshop' | 'Microcredencial' | 'Evento' | 'Unidade Curricular';

interface Product {
  id: string;
  title: string;
  type: ProductType;
  price: number;
  format: string;
  duration: string;
  mode: string;
  tags: string[];
  description: string;
  fullDescription: string;
  image: string;
  ects: number;
  teacher: {
    name: string;
    role: string;
    bio: string;
    avatar: string;
  };
  curriculum: string[];
}

const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    title: "Gestão Financeira Avançada",
    type: "Módulo",
    price: 320,
    format: "Módulo",
    duration: "30h",
    mode: "Online",
    tags: ["Finanças", "Gestão"],
    description: "Domine as ferramentas financeiras essenciais para a tomada de decisão estratégica em ambientes corporativos complexos.",
    fullDescription: "Este módulo foca na análise financeira profunda e na gestão de capital para executivos. Aprenda a interpretar demonstrações financeiras, avaliar investimentos e gerir riscos em mercados voláteis, garantindo a sustentabilidade e o crescimento da sua organização.",
    image: "https://picsum.photos/seed/finance/800/600",
    ects: 4,
    teacher: {
      name: "Helena Matos",
      role: "Especialista em Gestão",
      bio: "Helena Matos é psicóloga organizacional com vasta experiência em gestão de mudança e liderança executiva em grandes corporações.",
      avatar: "https://picsum.photos/seed/trainer5/200/200?grayscale"
    },
    curriculum: [
      "Análise de Demonstrações Financeiras",
      "Avaliação de Investimentos e Projetos",
      "Gestão de Risco e Compliance",
      "Planeamento Financeiro Estratégico",
      "Mercados de Capitais e Financiamento"
    ]
  },
  {
    id: "prod-2",
    title: "IA para Gestores",
    type: "Workshop",
    price: 280,
    format: "Workshop",
    duration: "2 dias",
    mode: "Presencial",
    tags: ["IA", "Tecnologia"],
    description: "Aprenda como aplicar inteligência artificial generativa para otimizar processos e aumentar a produtividade da sua equipa.",
    fullDescription: "A inteligência artificial está a transformar o world dos negócios. Este workshop prático ensina gestores a identificar casos de uso de IA, implementar ferramentas generativas no dia a dia e liderar a transição tecnológica com ética e visão estratégica.",
    image: "https://picsum.photos/seed/ai-managers/800/600",
    ects: 2,
    teacher: {
      name: "Tiago Oliveira",
      role: "Engenheiro de ML",
      bio: "Tiago é engenheiro de Machine Learning focado em aplicações práticas de IA para otimização de fluxos de trabalho criativos e operacionais.",
      avatar: "https://picsum.photos/seed/trainer6/200/200?grayscale"
    },
    curriculum: [
      "Fundamentos de IA Generativa",
      "Prompt Engineering para Executivos",
      "Automação de Processos com IA",
      "Ética e Governança de Dados",
      "Roadmap de Implementação de IA"
    ]
  },
  {
    id: "prod-3",
    title: "ESG e Sustentabilidade",
    type: "Microcredencial",
    price: 180,
    format: "Microcredencial",
    duration: "20h",
    mode: "Online",
    tags: ["ESG", "Estratégia"],
    description: "Integre critérios ambientais, sociais e de governança na estratégia de negócio para criar valor a longo prazo.",
    fullDescription: "A sustentabilidade é hoje um imperativo estratégico. Este módulo explora como os critérios ESG impactam a reputação, o acesso a capital e a resiliência das empresas. Aprenda a reportar impacto e a transformar a sustentabilidade numa vantagem competitiva.",
    image: "https://picsum.photos/seed/esg/800/600",
    ects: 3,
    teacher: {
      name: "Sofia Costa",
      role: "Doutora em Inovação",
      bio: "Sofia conecta startups e grandes corporações para criar ecossistemas de crescimento sustentável e inovação aberta.",
      avatar: "https://picsum.photos/seed/trainer3/200/200?grayscale"
    },
    curriculum: [
      "Os Pilares do ESG",
      "Relatórios de Sustentabilidade e GRI",
      "Economia Circular e Novos Modelos",
      "Investimento Socialmente Responsável",
      "Liderança para o Impacto Positivo"
    ]
  },
  {
    id: "prod-4",
    title: "Marketing Digital",
    type: "Módulo",
    price: 320,
    format: "Módulo",
    duration: "30h",
    mode: "Híbrido",
    tags: ["Marketing", "Digital"],
    description: "Desenvolva estratégias de marketing orientadas por dados para conquistar e reter clientes no ecossistema digital.",
    fullDescription: "O marketing moderno exige uma combinação de criatividade e análise de dados. Neste módulo, exploramos o funil de vendas digital, estratégias de conteúdo, SEO, publicidade paga e como construir uma marca forte num ambiente saturado de informação.",
    image: "https://picsum.photos/seed/marketing/800/600",
    ects: 4,
    teacher: {
      name: "Ana Silva",
      role: "Estrategista Digital",
      bio: "Ana Silva é especialista em transformação de negócios com mais de 15 anos de experiência em consultoria estratégica.",
      avatar: "https://picsum.photos/seed/trainer1/200/200?grayscale"
    },
    curriculum: [
      "Estratégia de Conteúdo e Storytelling",
      "Performance Marketing e Paid Media",
      "SEO e Visibilidade Orgânica",
      "Data-Driven Marketing e Analytics",
      "Gestão de Comunidades e Redes Sociais"
    ]
  },
  {
    id: "prod-5",
    title: "Porto Executive Networking Summit",
    type: "Evento",
    price: 95,
    format: "Evento",
    duration: "Junho",
    mode: "Porto",
    tags: ["Networking", "Liderança"],
    description: "O maior encontro de executivos do norte do país para troca de experiências e expansão de rede de contactos.",
    fullDescription: "Um evento exclusivo desenhado para fomentar a colaboração entre líderes. O Summit combina palestras de alto nível com sessões de networking estruturado, permitindo que os participantes expandam os seus horizontes e criem parcerias estratégicas duradouras.",
    image: "https://picsum.photos/seed/summit/800/600",
    ects: 1,
    teacher: {
      name: "Marco Santos",
      role: "Agile Coach",
      bio: "Marco é pioneiro em metodologias ágeis, ajudando equipas a alcançarem alta performance através de cultura e inovação.",
      avatar: "https://picsum.photos/seed/trainer2/200/200?grayscale"
    },
    curriculum: [
      "Keynotes de Liderança Global",
      "Painéis de Discussão Setorial",
      "Sessões de Speed Networking",
      "Workshops de Co-criação",
      "Jantar de Gala e Networking"
    ]
  },
  {
    id: "prod-6",
    title: "Liderança de Equipas Remotas",
    type: "Microcredencial",
    price: 180,
    format: "Microcredencial",
    duration: "16h",
    mode: "Online",
    tags: ["Liderança", "Gestão"],
    description: "Ferramentas e metodologias para gerir equipas distribuídas com foco em confiança, comunicação e resultados.",
    fullDescription: "O trabalho remoto veio para ficar. Este módulo aborda os desafios específicos de gerir pessoas à distância, desde a manutenção da cultura organizacional até à utilização de ferramentas de colaboração assíncrona e gestão de performance por objetivos.",
    image: "https://picsum.photos/seed/remote-teams/800/600",
    ects: 2,
    teacher: {
      name: "Marco Santos",
      role: "Agile Coach",
      bio: "Marco é pioneiro em metodologias ágeis, ajudando equipas a alcançarem alta performance através de cultura e inovação.",
      avatar: "https://picsum.photos/seed/trainer2/200/200?grayscale"
    },
    curriculum: [
      "Cultura e Confiança no Remoto",
      "Comunicação Assíncrona Eficaz",
      "Ferramentas de Colaboração Digital",
      "Gestão de Performance e OKRs",
      "Bem-estar e Saúde Mental em Equipas"
    ]
  }
];

const TABS = ["Todos", "Módulos", "Unidades Curriculares", "Workshops", "Microcredenciais", "Eventos"];
const PRICE_RANGES = ["Todos", "0-100", "100-200", "200-300", "300+"];

const CatalogSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Todos");
  const [activePriceRange, setActivePriceRange] = useState("Todos");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesTab = activeTab === "Todos" || (
      (activeTab === "Módulos" && p.type === "Módulo") ||
      (activeTab === "Workshops" && p.type === "Workshop") ||
      (activeTab === "Microcredenciais" && p.type === "Microcredencial") ||
      (activeTab === "Eventos" && p.type === "Evento") ||
      (activeTab === "Unidades Curriculares" && p.type === "Unidade Curricular")
    );

    const matchesPrice = activePriceRange === "Todos" || (
      (activePriceRange === "0-100" && p.price >= 0 && p.price <= 100) ||
      (activePriceRange === "100-200" && p.price > 100 && p.price <= 200) ||
      (activePriceRange === "200-300" && p.price > 200 && p.price <= 300) ||
      (activePriceRange === "300+" && p.price > 300)
    );

    return matchesTab && matchesPrice;
  });

  const getBadgeStyles = (type: ProductType) => {
    switch (type) {
      case 'Workshop': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Módulo': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'Microcredencial': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'Evento': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  return (
    <section className="py-24 px-6 bg-[#000000]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 tracking-tight">
            Catálogo Completo
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-sans">
            Explore a nossa oferta formativa de excelência e encontre o próximo passo para a sua carreira executiva.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="space-y-8 mb-16">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 border-b border-white/10 pb-4 animate-flow-bg rounded-xl p-2" role="tablist" aria-label="Categorias de Cursos">
            {TABS.map((tab, index) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                aria-controls="catalog-grid"
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 text-sm font-medium transition-all relative ${
                  activeTab === tab ? 'text-[#5de0e6]' : 'text-gray-500 hover:text-white'
                } ${index === 1 ? 'animate-shine' : ''}`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-[-17px] left-0 right-0 h-0.5 bg-[#5de0e6]"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            {/* Price Range Filters */}
            <div className="flex flex-col items-center gap-3">
              <span id="price-filter-label" className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Preço (€)</span>
              <div className="flex flex-wrap justify-center gap-1 bg-white/5 p-1 rounded-full border border-white/10" role="group" aria-labelledby="price-filter-label">
                {PRICE_RANGES.map((range) => (
                  <button
                    key={range}
                    aria-pressed={activePriceRange === range}
                    onClick={() => setActivePriceRange(range)}
                    className={`px-4 py-1.5 rounded-full text-[11px] font-bold transition-all ${
                      activePriceRange === range 
                        ? 'bg-[#5de0e6] text-black shadow-[0_0_15px_rgba(93,224,230,0.3)]' 
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {range === "Todos" ? "Todos" : range.includes("+") ? range : `€${range}`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results Count for Screen Readers */}
        <div className="sr-only" aria-live="polite">
          {filteredProducts.length} cursos encontrados.
        </div>

        {/* Grid */}
        <ul id="catalog-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.li
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col group"
              >
                {/* Card Body */}
                <div className="p-8 flex-grow">
                  <div className="flex justify-between items-start mb-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${getBadgeStyles(product.type)}`}>
                      {product.type}
                    </span>
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-white mb-2 leading-tight">
                    {product.title}
                  </h3>
                  <p className="text-xs text-[#5de0e6] font-medium mb-6 uppercase tracking-wider">
                    {product.format} · {product.duration} · {product.mode}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {product.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-white/5 border border-white/10 rounded text-[10px] text-gray-400 font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="p-8 pt-0 flex items-center justify-between mt-auto">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Investimento</span>
                    <span className="text-3xl font-serif font-bold text-[#5de0e6]">
                      €{product.price}
                    </span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="px-6 py-3 bg-[#004aad] text-white text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-[#003a8a] transition-colors shadow-lg shadow-[#004aad]/20"
                  >
                    Saber Mais
                  </motion.button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
      
      {/* Lead Modal Import workaround or just keep it simple */}
      {/* I will not add OnboardingModal here to avoid duplication if it's already in Header, 
          but usually buttons need a target. I'll just make it a scroll to contacts or keep it simple. */}
    </section>
  );
};

export default CatalogSection;
