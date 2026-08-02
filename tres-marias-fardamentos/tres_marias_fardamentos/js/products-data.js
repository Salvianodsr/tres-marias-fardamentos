const PRODUCTS = [
  // Linha Operacional
  {
    id: "op-1",
    name: "Macacão Operacional Refletivo",
    category: "operacional",
    sectorBadge: "Operacional / Indústria",
    price: 149.90,
    minLot: 15,
    image: "assets/linha-operacional.jpg",
    description: "Peça resistente com fitas refletivas de alta visibilidade para segurança total durante a jornada de trabalho.",
    colors: [
      { name: "Azul Marinho",       hex: "#0b1b38", image: "assets/linha-operacional.jpg" },
      { name: "Cinza Grafite",      hex: "#334155", image: "assets/linha-operacional.jpg" },
      { name: "Preto Operacional",  hex: "#1e293b", image: "assets/linha-operacional.jpg" }
    ],
    sizes: ["P", "M", "G", "GG", "EXG"]
  },
  {
    id: "op-2",
    name: "Conjunto Brim com Fita Refletiva",
    category: "operacional",
    sectorBadge: "Construção / Manutenção",
    price: 139.90,
    minLot: 20,
    image: "assets/linha-operacional.jpg",
    description: "Jaqueta + Calça desenvolvidos para suportar o uso intenso com máxima durabilidade.",
    colors: [
      { name: "Azul Marinho",         hex: "#0b1b38", image: "assets/linha-operacional.jpg" },
      { name: "Cinza Industrial",     hex: "#475569", image: "assets/linha-operacional.jpg" },
      { name: "Verde Operacional",    hex: "#065f46", image: "assets/linha-operacional.jpg" }
    ],
    sizes: ["P", "M", "G", "GG", "EXG"]
  },
  {
    id: "op-3",
    name: "Boné Árabe com Proteção Solar Nucal",
    category: "operacional",
    sectorBadge: "Campo / Obras Externas",
    price: 34.90,
    minLot: 30,
    image: "assets/hero.jpg",
    description: "Proteção indispensável para trabalhadores expostos ao sol intenso com saia nucal integrada.",
    colors: [
      { name: "Azul Marinho", hex: "#0b1b38", image: "assets/hero.jpg" },
      { name: "Cinza Grafite", hex: "#334155", image: "assets/hero.jpg" },
      { name: "Caqui / Bege", hex: "#78716c", image: "assets/hero.jpg" }
    ],
    sizes: ["Tamanho Único", "P", "M", "G", "GG"]
  },

  // Linha Saúde
  {
    id: "sa-1",
    name: "Jaleco Profissional Feminino",
    category: "saude",
    sectorBadge: "Saúde / Laboratório",
    price: 119.90,
    minLot: 10,
    image: "assets/linha-saude.jpg",
    description: "Elegância e acabamento impecável para médicas, dentistas e profissionais de saúde.",
    colors: [
      { name: "Azul Marinho",      hex: "#0b1b38", image: "assets/linha-saude.jpg" },
      { name: "Branco Hospitalar", hex: "#f0f4f8", image: "assets/linha-saude.jpg" },
      { name: "Verde Saúde",       hex: "#0f766e", image: "assets/linha-saude.jpg" }
    ],
    sizes: ["P", "M", "G", "GG", "EXG"]
  },
  {
    id: "sa-2",
    name: "Jaleco Profissional Masculino",
    category: "saude",
    sectorBadge: "Saúde / Clínicas",
    price: 119.90,
    minLot: 10,
    image: "assets/linha-saude.jpg",
    description: "Design moderno que transmite seriedade, conforto e autoridade médica.",
    colors: [
      { name: "Azul Marinho",      hex: "#0b1b38", image: "assets/linha-saude.jpg" },
      { name: "Branco Hospitalar", hex: "#f0f4f8", image: "assets/linha-saude.jpg" },
      { name: "Cinza Clínico",     hex: "#475569", image: "assets/linha-saude.jpg" }
    ],
    sizes: ["P", "M", "G", "GG", "EXG"]
  },
  {
    id: "sa-3",
    name: "Scrub Médico Privativo",
    category: "saude",
    sectorBadge: "Hospitalar / Cirúrgico",
    price: 99.90,
    minLot: 15,
    image: "assets/linha-saude.jpg",
    description: "Liberdade de movimento e máxima higiene para plantões e atendimento diário.",
    colors: [
      { name: "Azul Marinho",      hex: "#0b1b38", image: "assets/linha-saude.jpg" },
      { name: "Verde Cirúrgico",   hex: "#0f766e", image: "assets/linha-saude.jpg" },
      { name: "Vinho Corporativo", hex: "#881337", image: "assets/linha-saude.jpg" }
    ],
    sizes: ["P", "M", "G", "GG", "EXG"]
  },

  // Linha Administrativa
  {
    id: "ad-1",
    name: "Camisa Social Corporativa Executiva",
    category: "administrativo",
    sectorBadge: "Administrativo / Financeiro",
    price: 109.90,
    minLot: 15,
    image: "assets/linha-administrativa.jpg",
    description: "Uniformes que transmitem credibilidade e elegância para o ambiente corporativo.",
    colors: [
      { name: "Azul Marinho",     hex: "#0b1b38", image: "assets/linha-administrativa.jpg" },
      { name: "Branco Executivo", hex: "#f0f4f8", image: "assets/linha-administrativa.jpg" },
      { name: "Preto Nobre",      hex: "#18181b", image: "assets/linha-administrativa.jpg" }
    ],
    sizes: ["P", "M", "G", "GG", "EXG"]
  },
  {
    id: "ad-2",
    name: "Camiseta Polo Empresarial Padronizada",
    category: "administrativo",
    sectorBadge: "Comercial / Atendimento",
    price: 69.90,
    minLot: 20,
    image: "assets/linha-administrativa.jpg",
    description: "União perfeita entre conforto casual e imagem profissional para toda a equipe.",
    colors: [
      { name: "Azul Marinho",       hex: "#0b1b38", image: "assets/linha-administrativa.jpg" },
      { name: "Preto Corporativo",  hex: "#18181b", image: "assets/linha-administrativa.jpg" },
      { name: "Cinza Chumbo",       hex: "#334155", image: "assets/linha-administrativa.jpg" }
    ],
    sizes: ["P", "M", "G", "GG", "EXG"]
  },

  // Serviços Gerais
  {
    id: "sg-1",
    name: "Uniforme Serviços Gerais / Manutenção",
    category: "servicos",
    sectorBadge: "Serviços Gerais / Logística",
    price: 89.90,
    minLot: 20,
    image: "assets/servicos-gerais.jpg",
    description: "Conjunto leve e resistente para equipes de limpeza, copa, portaria e logística.",
    colors: [
      { name: "Cinza & Azul",       hex: "#475569", image: "assets/servicos-gerais.jpg" },
      { name: "Azul Marinho Total", hex: "#0b1b38", image: "assets/servicos-gerais.jpg" },
      { name: "Preto Serviços",     hex: "#18181b", image: "assets/servicos-gerais.jpg" }
    ],
    sizes: ["P", "M", "G", "GG", "EXG"]
  },
  {
    id: "sg-2",
    name: "Camiseta Manga Curta / Longa Padronizada",
    category: "camisetas",
    sectorBadge: "Todos os Setores",
    price: 39.90,
    minLot: 30,
    image: "assets/servicos-gerais.jpg",
    description: "Camisetas em Algodão ou Poliéster para eventos, promoções ou fardamento diário.",
    colors: [
      { name: "Azul Marinho",  hex: "#0b1b38", image: "assets/servicos-gerais.jpg" },
      { name: "Cinza Mescla",  hex: "#64748b", image: "assets/servicos-gerais.jpg" },
      { name: "Preto Básico",  hex: "#18181b", image: "assets/servicos-gerais.jpg" }
    ],
    sizes: ["P", "M", "G", "GG", "EXG"]
  }
];
