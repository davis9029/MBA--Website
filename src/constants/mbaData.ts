export interface UC {
  id: string;
  title: string;
  price: number;
  objectivos: string[];
  conteudos: string[];
}

export interface Pillar {
  id: string;
  title: string;
  description: string;
  image: string;
  ucs: UC[];
}

export const MBA_DATA: Pillar[] = [
  {
    id: "financas",
    title: "Finanças",
    description: "Domine a arquitetura financeira e a gestão estratégica de valor.",
    image: "https://picsum.photos/seed/finance-pillar/800/600",
    ucs: [
      {
        id: "fin-1",
        title: "Análise Financeira",
        price: 450,
        objectivos: ["Saber ler e interpretar relatórios e contas de empresas, desenvolvendo ferramentas de análise que permitam efetuar diagnósticos económicos e financeiros."],
        conteudos: [
          "Análise de balanços, demonstrações de resultados e mapas de fluxos de caixa.",
          "Método dos rácios e indicadores para elaboração de um diagnóstico financeiro de uma empresa.",
          "A apresentação de contas de empresas cotadas em bolsa.",
          "Estudo de casos."
        ]
      },
      {
        id: "fin-2",
        title: "Planeamento e Controlo Estratégico",
        price: 450,
        objectivos: [
          "Compreender a importância da Contabilidade de Gestão como sistema de informação de apoio ao processo de controlo de gestão e à tomada de decisão.",
          "Entender as diferentes dimensões de custeio (e.g. produto, cliente, mercado), níveis e técnicas de custeio.",
          "Apresentar os conceitos, objetivos e atividades ligados ao processo de Planeamento e Controlo de Gestão.",
          "Avaliar as limitações dos sistemas tradicionais de Contabilidade de Custos."
        ],
        conteudos: [
          "Capítulo 1 - Contabilidade de Gestão: Cost Accounting vs Management Accounting vs Strategic Management Accounting.",
          "Repartição dos custos indiretos e Método dos centros de custo.",
          "Métodos de custeio: Direto e Indireto.",
          "Capítulo 2 - Planeamento e Controlo Orçamental: Orçamento como instrumento de planeamento.",
          "Capítulo 3 - Novos Instrumentos de Controlo de Gestão Estratégica: Life-Cycle costing, Target costing, Kaizen costing, Balanced Scorecard."
        ]
      },
      {
        id: "fin-3",
        title: "Finanças Empresariais",
        price: 450,
        objectivos: [
          "Desenvolver a problemática das Finanças Empresariais, apresentando a formulação das mais importantes questões que se colocam na atividade financeira da empresa.",
          "Suporte à análise e à tomada das decisões financeiras da empresa, fundamentalmente as de investimento e de financiamento."
        ],
        conteudos: [
          "O Paradigma Financeiro das Empresas.",
          "As Decisões de Investimento: Métodos de Avaliação.",
          "As Decisões Financeiras de Curto Prazo: Gestão de Tesouraria.",
          "As Decisões de Financiamento com Capitais Próprios.",
          "Operações de Financiamento com Dívida e Instrumentos Híbridas.",
          "A Política de Dividendos."
        ]
      },
      {
        id: "fin-4",
        title: "Análise de Títulos e Instrumentos Financeiros Derivados",
        price: 450,
        objectivos: [
          "Conhecer os vários tipos de títulos financeiros disponíveis no mercado financeiro.",
          "Distinguir as diferenças, vantagens e desvantagens dos vários títulos financeiros.",
          "Conhecer com detalhe os instrumentos de renda fixa.",
          "Conhecer os vários instrumentos financeiros derivados e conseguir distingui-los."
        ],
        conteudos: [
          "Títulos Financeiros: Definição e tipos.",
          "Instrumentos de Renda Fixa: Curvas de taxa de juro, Yield to maturity, Duration.",
          "Instrumentos Financeiros Derivados: Futuros, Opções, Swaps.",
          "Análise de cash flows e métodos de avaliação de derivados."
        ]
      },
      {
        id: "fin-5",
        title: "Gestão Financeira e de Investimento",
        price: 450,
        objectivos: [
          "Entender o conceito de custo de capital e a forma de o estimar.",
          "Calcular e interpretar o custo médio ponderado de capital (WACC).",
          "Compreender a relação entre rentabilidade e risco à luz da Modern Portfolio Theory.",
          "Aferir o desempenho de uma carteira de investimentos."
        ],
        conteudos: [
          "Estrutura de capital de uma empresa.",
          "O custo médio ponderado de capital (WACC).",
          "Teoria do tradeoff estático do capital. Pecking order theory.",
          "Modelo de Índice Único e CAPM.",
          "Avaliação de desempenho na gestão de carteiras."
        ]
      },
      {
        id: "fin-6",
        title: "Mercados Financeiros Globais",
        price: 450,
        objectivos: [
          "Identificar os principais mercados financeiros internacionais e compreender como estão interrelacionados.",
          "Compreender o caso particular do risco cambial.",
          "Saber obter informação económica clara e concisa para apoio à decisão."
        ],
        conteudos: [
          "Mercados financeiros internacionais.",
          "Mercado cambial: funcionamento e determinantes da taxa de câmbio.",
          "Fontes de exposição e tipos de risco cambial.",
          "Estratégias e instrumentos de cobertura."
        ]
      },
      {
        id: "fin-7",
        title: "Fusões e Aquisições",
        price: 450,
        objectivos: [
          "Reconhecer a importância da avaliação de empresas e negócios no processo de tomada de decisão.",
          "Identificar as diferentes metodologias de avaliação empresarial.",
          "Realizar avaliações com base nos modelos do desconto dos cash-flows.",
          "Efetuar a avaliação relativa de uma empresa com base nos múltiplos de mercado."
        ],
        conteudos: [
          "Fusões e aquisições e a criação de valor.",
          "Metodologias de avaliação de empresas: Valor intrínseco vs Valor relativo.",
          "Estimar fluxos de caixa futuros e calcular o custo de capital.",
          "Financiamento de M&A: Dívida e Capital."
        ]
      }
    ]
  },
  {
    id: "inovacao",
    title: "Inovação e Tecnologia",
    description: "Lidere a disrupção tecnológica e a transformação de modelos de negócio.",
    image: "https://picsum.photos/seed/innovation-pillar/800/600",
    ucs: [
      {
        id: "ino-1",
        title: "Gestão da Inovação",
        price: 450,
        objectivos: [
          "Compreender a importância da inovação no contexto empresarial.",
          "Definir o conceito de gestão da inovação.",
          "Dominar os processos da inovação e da gestão da inovação.",
          "Saber identificar as métricas e indicadores-chave na gestão da inovação."
        ],
        conteudos: [
          "Conceito de gestão de inovação: Importância e Definição.",
          "Ciclo de inovação: Ideação, Triagem, Prototipagem, Implementação.",
          "Modelos de gestão de inovação: O dilema do inovador, Regra 70-20-10.",
          "Medir e monitorizar a inovação: Métricas de input e output."
        ]
      },
      {
        id: "ino-2",
        title: "Lean Startup",
        price: 450,
        objectivos: [
          "Aprender os conceitos de Lean Startup, as suas técnicas e ferramentas de suporte.",
          "Aprender a desenvolver ou evoluir uma organização com os princípios Lean Startup.",
          "Foco na criação de um produto mínimo viável (MVP) para validar hipóteses."
        ],
        conteudos: [
          "Lean Development e Validação de Hipóteses.",
          "Feedback Contínuo e Iteração Rápida.",
          "Desenvolvimento Orientado ao Cliente.",
          "Build-Measure-Learn.",
          "Inovação Contínua."
        ]
      },
      {
        id: "ino-3",
        title: "Transformação de Modelos de Negócio com Design Thinking and Agile",
        price: 450,
        objectivos: [
          "Compreender e aplicar os princípios do Lean, Kaizen e Agile no contexto da transformação de modelos de negócio.",
          "Articular os valores e princípios do Manifesto Ágil.",
          "Implementar práticas de Kanban e Scrum.",
          "Aplicar o processo de Duplo Diamante do Design Thinking."
        ],
        conteudos: [
          "Evolução da Gestão: Lean, Kaizen, Agile.",
          "Gestão do Fluxo de Trabalho: Kanban (STATIK, Definition of Done).",
          "Design Thinking: Duplo Diamante (Descobrir, Definir, Desenvolver, Entregar).",
          "Scrum: Valores, Papéis, Eventos e Artefatos.",
          "Ferramentas Digitais para Gestão Ágil."
        ]
      },
      {
        id: "ino-4",
        title: "Transformação Digital",
        price: 450,
        objectivos: [
          "Compreender e aplicar os princípios do Lean, Kaizen e Agile no contexto da transformação de modelos de negócio.",
          "Analisar e comparar abordagens de gestão (Management 3.0).",
          "Medir e interpretar métricas de fluxo para tomar decisões informadas."
        ],
        conteudos: [
          "Fundamentos de Transformação Digital.",
          "Visualização de fluxo e pensamento sistémico.",
          "Estratégias de redução do Trabalho em Progresso (WIP).",
          "Sistema puxado para a gestão de tarefas e demandas."
        ]
      },
      {
        id: "ino-5",
        title: "Métricas e Análises de Dados",
        price: 450,
        objectivos: [
          "Inovação e criação de valor através de produtos e serviços orientadas a dados.",
          "Dados como ferramenta de apoio à tomada de decisão.",
          "Visualização, interpretação e navegação de dados e resultados."
        ],
        conteudos: [
          "Organizações orientadas a dados: Técnicas de análise e métricas.",
          "Papeis do Chief Data Officer e Chief Analytics Officer.",
          "Integração de fontes de dados e modelação.",
          "Visualização e Dashboards de apoio à tomada de decisão."
        ]
      }
    ]
  },
  {
    id: "marketing",
    title: "Marketing",
    description: "Conecte-se com o consumidor na era da experiência digital.",
    image: "https://picsum.photos/seed/marketing-pillar/800/600",
    ucs: [
      {
        id: "mar-1",
        title: "Gestão de Marketing",
        price: 450,
        objectivos: [
          "Compreender os elementos-chave de marketing estratégico.",
          "Conhecer e implementar diferentes ferramentas de marketing.",
          "Delinear um plano de marketing."
        ],
        conteudos: [
          "Diagnóstico: Orientação para o mercado, Pesquisa, Segmentação.",
          "Estratégia: Targeting, Posicionamento, Objectivos.",
          "Tácticas: Produto, Preço, Comunicação, Distribuição.",
          "Ferramentas: Content Marketing, Marketing de influência, Jobs To Be Done."
        ]
      },
      {
        id: "mar-2",
        title: "Comunicação de Marca",
        price: 450,
        objectivos: [
          "Compreender o que é uma Comunicação Integrada de Marketing.",
          "Compreender a importância do conhecimento do consumidor e do comprador.",
          "Escrever um plano de comunicações de marketing usando a Estrutura SOSTAC."
        ],
        conteudos: [
          "O consumidor é que manda.",
          "Estratégia de marca e Teoria de Comunicação.",
          "Trabalhar com agências para desenvolver publicidade.",
          "O Plano de Comunicação e Compra de Media."
        ]
      },
      {
        id: "mar-3",
        title: "Jornada e Experiência do Consumidor",
        price: 450,
        objectivos: [
          "Mapear a jornada experiencial: Pessoas, Processos e Sistemas.",
          "Definir e estruturar Personas.",
          "Explorar a Jornada e a Experiência do Consumidor para além da compra."
        ],
        conteudos: [
          "Modelos da Hierarquia dos Efeitos da Comunicação.",
          "Fatores que impactam a Jornada do Consumidor.",
          "Tendências e Valores de Consumo, Matriz da Segmentação.",
          "Metodologias quanti-qualitativas para conhecer o consumidor."
        ]
      },
      {
        id: "mar-4",
        title: "Gestão de Vendas e Negociações",
        price: 450,
        objectivos: [
          "Entender a importância do entendimento do comprador e do cliente para criar valor.",
          "Identificar diferentes estratégias de venda.",
          "Compreender e saber utilizar as diferentes estratégias de negociação."
        ],
        conteudos: [
          "Introdução às Vendas e Entender o comprador.",
          "Estratégia de vendas e O Processo de Venda.",
          "Gestão de contas e da equipa de vendas.",
          "A arte da negociação."
        ]
      },
      {
        id: "mar-5",
        title: "Marketing Digital",
        price: 450,
        objectivos: [
          "Desenvolver e implementar estratégias de marketing digital eficazes.",
          "Dominar as principais ferramentas e plataformas digitais.",
          "Dominar métricas, analisar resultados e interpretar dados."
        ],
        conteudos: [
          "Fundamentos Marketing Digital e Tendências.",
          "Redes Sociais e Marketing de Influência.",
          "SEO e Publicidade Digital.",
          "Marketing de Email e Automação.",
          "E-commerce e Análise de Dados."
        ]
      }
    ]
  },
  {
    id: "estrategia",
    title: "Estratégia e Operações",
    description: "Otimize a execução e desenhe estratégias de crescimento sustentável.",
    image: "https://picsum.photos/seed/strategy-pillar/800/600",
    ucs: [
      {
        id: "est-1",
        title: "Gestão de Operações I",
        price: 450,
        objectivos: [
          "Identificar os desafios que se colocam hoje à gestão das operações.",
          "Aprender e aplicar conhecimentos sobre sistemas de produção, valor e indicadores.",
          "Compreender os elementos principais sobre as compras/procurement."
        ],
        conteudos: [
          "Conceito de Valor e Indicadores de Desempenho.",
          "Planeamento da Produção e das necessidades de materiais.",
          "Cadeia de Abastecimento: Origem, evolução e visão estratégica.",
          "Planeamento logístico e Os 7 desperdícios."
        ]
      },
      {
        id: "est-2",
        title: "Gestão de Operações II",
        price: 450,
        objectivos: [
          "Compreender os conceitos e benefícios da Gestão de Projetos.",
          "Abordagem à metodologia do Project Management Institute (PMI).",
          "Compreender a estrutura e saber interpretar as exigências da ISO 9001: 2015."
        ],
        conteudos: [
          "Gestão de Projetos nas Organizações.",
          "Gestão da Produção: Ambientes e Tipologias de processos.",
          "Gestão da Qualidade e auditoria."
        ]
      },
      {
        id: "est-3",
        title: "Gestão Empreendedora",
        price: 450,
        objectivos: [
          "Compreender os princípios fundamentais do design centrado no utilizador.",
          "Explicar UX Research e a aplicação de dados na tomada de decisões de design.",
          "Incorporar princípios de acessibilidade digital no processo de design."
        ],
        conteudos: [
          "Fundamentos do Product Design Digital.",
          "UX Research e contato com os end users.",
          "Do protótipo ao código.",
          "Design Systems e Acessibilidade Digital."
        ]
      },
      {
        id: "est-4",
        title: "Formulação de Estratégias",
        price: 450,
        objectivos: [
          "Compreensão do impacto da geopolítica nas decisões de gestão.",
          "Conhecer e compreender as decisões estratégicas que visam o crescimento.",
          "Capacidade para formular estratégias empresariais."
        ],
        conteudos: [
          "Geopolítica: tendências e riscos globais.",
          "Quadro Estratégico e opções estratégicas.",
          "Estratégia de Integração vertical e internacionalização.",
          "Estratégia de diversificação."
        ]
      },
      {
        id: "est-5",
        title: "Pensamento e Análise Estratégica",
        price: 450,
        objectivos: [
          "Apreender o conceito de estratégia e de pensamento estratégico.",
          "Compreender e saber aplicar os conhecimentos de diagnóstico estratégico.",
          "Desenvolver a capacidade para elaborar diagnósticos estratégicos."
        ],
        conteudos: [
          "Visão e Missão e Proposta de Valor Estratégico.",
          "Análise Estratégica: SWOT, PEST(EL), PORTER 5F.",
          "Estratégias para Sustentação de Vantagens Competitivas.",
          "Os três horizontes do crescimento (McK)."
        ]
      },
      {
        id: "est-6",
        title: "Execução da Estratégia",
        price: 450,
        objectivos: [
          "Compreensão do impacto da geopolítica nas decisões de gestão.",
          "Conhecer e compreender as decisões estratégicas que visam o crescimento.",
          "Analisar estratégias de sucesso e de insucesso adotadas pelas empresas."
        ],
        conteudos: [
          "Geopolítica: tendências e riscos globais.",
          "Quadro Estratégico e opções estratégicas.",
          "Estratégia de Integração vertical e internacionalização.",
          "Estratégia de diversificação."
        ]
      }
    ]
  },
  {
    id: "pessoas",
    title: "Pessoas",
    description: "Desenvolva a liderança humana e a cultura organizacional de alta performance.",
    image: "https://picsum.photos/seed/people-pillar/800/600",
    ucs: [
      {
        id: "pes-1",
        title: "Liderança",
        price: 450,
        objectivos: [
          "Compreender os diferentes estilos de liderança.",
          "Reconhecer as atividades de um líder e como as equilibrar.",
          "Comunicar decisões difíceis em diálogos desafiantes."
        ],
        conteudos: [
          "O Processo de Liderança e Estilos de Liderança.",
          "Autoconhecimento e Comunicação na Liderança.",
          "Liderança de uma equipa e Fases de desenvolvimento.",
          "5 falhas das equipas."
        ]
      },
      {
        id: "pes-2",
        title: "Transformação Através de Pessoas",
        price: 450,
        objectivos: [
          "Entender e Aplicar Empatia Corporativa.",
          "Analisar a Energia Organizacional.",
          "Promover Igualdade e Inclusão no ambiente de trabalho."
        ],
        conteudos: [
          "Empatia Corporativa: Do Engagement à Paixão.",
          "Energia Organizacional: Dos Resultados ao Propósito.",
          "Organizações à Prova de Futuro.",
          "Organizações de Causas."
        ]
      },
      {
        id: "pes-3",
        title: "Gestão Estratégica do Talento",
        price: 450,
        objectivos: [
          "Listar os principais desafios e tendências globais na área do Talento.",
          "Reconhecer o alinhamento entre Negócio e Estratégia para a gestão do Talento.",
          "Enumerar os vetores críticos de sucesso para atrair e reter Talento."
        ],
        conteudos: [
          "Desafios e tendências c/ impacto na Gestão de Pessoas.",
          "Da intenção à ação: Traduzindo a Visão e Estratégia.",
          "Alinhamento da estratégia com o Sistema Pessoas.",
          "Princípios e práticas de atração, desenvolvimento e retenção."
        ]
      },
      {
        id: "pes-4",
        title: "Pessoa e Cultura: Abordagens Emergentes",
        price: 450,
        objectivos: [
          "Saber explicar e articular os conceitos de bem-estar e de segurança psicológica.",
          "Desenvolver e implementar estratégias para promover a segurança psicológica.",
          "Identificar e aplicar estratégias para promoção do bem-estar individual."
        ],
        conteudos: [
          "Contextos Psicologicamente Seguros.",
          "O Bem-estar: dimensões emocional, físico, profissional, social e financeiro.",
          "Desmistificação do estigma da saúde mental.",
          "Estratégias e ferramentas para promover o bem-estar."
        ]
      },
      {
        id: "pes-5",
        title: "Responsabilidade Social Corporativa",
        price: 450,
        objectivos: [
          "Conhecer o conceito, abrangência e impactos de uma estratégia de RSC.",
          "Identificar a interligação entre a RSC e a Estratégia de Gestão de Pessoas.",
          "Desenhar um plano de implementação da estratégia de RSC."
        ],
        conteudos: [
          "Corporate Social Responsability (CSR): Ética e Sustentabilidade.",
          "Tripé da Sustentabilidade (Triple Bottom Line): pessoas, ambiente, lucro.",
          "Impactos da estratégia de RSC na gestão de talento.",
          "Desenvolvimento de uma estratégia de RSC."
        ]
      },
      {
        id: "pes-6",
        title: "Desenhar e Gerir Soft Skills",
        price: 450,
        objectivos: [
          "Distinguir as diferentes Soft Skills.",
          "Perceber a associação ao desempenho.",
          "Codificar competências e desenhar indicadores de comportamento."
        ],
        conteudos: [
          "Identificar competências chave associadas a diferentes contextos.",
          "Enquadrar as competências nos diferentes frameworks.",
          "Lançar as bases para um modelo de competências.",
          "Instrumentos para aplicação da gestão de competências."
        ]
      },
      {
        id: "pes-7",
        title: "Storytelling",
        price: 450,
        objectivos: [
          "Compreender o papel do storytelling na liderança e na gestão da mudança.",
          "Desenvolver a capacidade de criar narrativas que ressoam com objetivos.",
          "Aplicar técnicas de storytelling em diferentes fases da mudança."
        ],
        conteudos: [
          "Introdução ao Storytelling nas Organizações.",
          "Storytelling para a Gestão da Mudança.",
          "Storytelling para Alinhar o Propósito e a Cultura.",
          "Storytelling em Crises e Conflitos.",
          "Storytelling para Visão e Estratégia."
        ]
      }
    ]
  }
];

export const CAPSTONE_DATA = {
  id: "projeto-global",
  title: "Projeto Global",
  price: 1200,
  description: "A UC Projeto Global tem como principal objetivo proporcionar aos formandos uma experiência integradora e aplicada que consolida os conhecimentos adquiridos ao longo do MBA.",
  objectivos: [
    "Diagnosticar problemas complexos e formular estratégias viáveis.",
    "Apresentar soluções fundamentadas e exequíveis.",
    "Promover a articulação entre áreas científicas como finanças, marketing, operações, inovação e liderança.",
    "Incentivar o pensamento crítico e a tomada de decisão informada.",
    "Desenvolver competências de comunicação, negociação e gestão de equipas."
  ],
  conteudos: [
    "Integração de Conhecimentos Multidisciplinares.",
    "Análise e resolução de problemas reais em contexto empresarial.",
    "Desenvolvimento de um Projeto Aplicado.",
    "Definição de objetivos, âmbito e cronograma do projeto.",
    "Recolha e análise de dados para suporte à tomada de decisão.",
    "Formulação de Soluções Estratégicas.",
    "Avaliação da viabilidade económica, operacional e organizacional."
  ]
};
