export interface DashboardStats {
  visualizacoesHoje: number;
  crescimentoVisualizacoes: number;
  usuariosAtivos: number;
  crescimentoUsuarios: number;
  noticiasPublicadas: number;
  novasNoticias: number;
  taxaEngajamento: number;
  crescimentoEngajamento: number;
  horarioPico: string;
  categoriaMaisVista: string;
  percentualCategoria: number;
  tempoMedio: string;
}

export interface AnalyticsData {
  periodo: string;
  visualizacoes: number;
  usuarios: number;
}

export interface NoticiaPopular {
  id: string;
  titulo: string;
  visualizacoes: number;
  categoria: string;
  autor: string;
  dataPublicacao: string;
}

export interface AtividadeRecente {
  id: string;
  tipo: 'publicacao' | 'comentario' | 'usuario' | 'curtida';
  descricao: string;
  usuario: string;
  timestamp: string;
}

export function getDashboardStats(): DashboardStats {
  return {
    visualizacoesHoje: 45682,
    crescimentoVisualizacoes: 12.5,
    usuariosAtivos: 8934,
    crescimentoUsuarios: 8.2,
    noticiasPublicadas: 1247,
    novasNoticias: 23,
    taxaEngajamento: 73.4,
    crescimentoEngajamento: 5.1,
    horarioPico: '14:30',
    categoriaMaisVista: 'Tecnologia',
    percentualCategoria: 42,
    tempoMedio: '4:32',
  };
}

export function getAnalyticsData(): AnalyticsData[] {
  return [
    { periodo: '00:00', visualizacoes: 1200, usuarios: 320 },
    { periodo: '02:00', visualizacoes: 800, usuarios: 180 },
    { periodo: '04:00', visualizacoes: 600, usuarios: 120 },
    { periodo: '06:00', visualizacoes: 1800, usuarios: 450 },
    { periodo: '08:00', visualizacoes: 3200, usuarios: 780 },
    { periodo: '10:00', visualizacoes: 4100, usuarios: 920 },
    { periodo: '12:00', visualizacoes: 5200, usuarios: 1200 },
    { periodo: '14:00', visualizacoes: 6800, usuarios: 1450 },
    { periodo: '16:00', visualizacoes: 5900, usuarios: 1280 },
    { periodo: '18:00', visualizacoes: 7200, usuarios: 1600 },
    { periodo: '20:00', visualizacoes: 6400, usuarios: 1380 },
    { periodo: '22:00', visualizacoes: 4200, usuarios: 890 },
  ];
}

export function getNoticiasPopulares(): NoticiaPopular[] {
  return [
    {
      id: '1',
      titulo: 'Nova tecnologia de IA revoluciona diagnósticos médicos',
      visualizacoes: 15420,
      categoria: 'Tecnologia',
      autor: 'Dr. Carlos Silva',
      dataPublicacao: '2024-01-15',
    },
    {
      id: '2',
      titulo: 'Reforma tributária: principais mudanças aprovadas',
      visualizacoes: 12890,
      categoria: 'Política',
      autor: 'Ana Oliveira',
      dataPublicacao: '2024-01-14',
    },
    {
      id: '3',
      titulo: 'Copa do Mundo 2026: Brasil garante vaga antecipada',
      visualizacoes: 11670,
      categoria: 'Esporte',
      autor: 'João Santos',
      dataPublicacao: '2024-01-13',
    },
    {
      id: '4',
      titulo: 'Mercado de criptomoedas atinge novo patamar',
      visualizacoes: 9340,
      categoria: 'Economia',
      autor: 'Maria Costa',
      dataPublicacao: '2024-01-12',
    },
    {
      id: '5',
      titulo: 'Descoberta científica pode revolucionar energia limpa',
      visualizacoes: 8760,
      categoria: 'Tecnologia',
      autor: 'Prof. Roberto Lima',
      dataPublicacao: '2024-01-11',
    },
  ];
}

export function getAtividadesRecentes(): AtividadeRecente[] {
  return [
    {
      id: '1',
      tipo: 'publicacao',
      descricao: "Nova notícia publicada: 'Avanços na medicina personalizada'",
      usuario: 'Dr. Fernando Alves',
      timestamp: '2024-01-15T14:30:00Z',
    },
    {
      id: '2',
      tipo: 'comentario',
      descricao: 'Novo comentário na notícia sobre tecnologia 5G',
      usuario: 'TechLover2024',
      timestamp: '2024-01-15T14:25:00Z',
    },
    {
      id: '3',
      tipo: 'usuario',
      descricao: 'Novo usuário cadastrado: premium_reader_01',
      usuario: 'Sistema',
      timestamp: '2024-01-15T14:20:00Z',
    },
    {
      id: '4',
      tipo: 'curtida',
      descricao: 'Notícia sobre sustentabilidade recebeu 100 curtidas',
      usuario: 'Sistema',
      timestamp: '2024-01-15T14:15:00Z',
    },
    {
      id: '5',
      tipo: 'publicacao',
      descricao: "Artigo atualizado: 'Tendências do mercado financeiro'",
      usuario: 'Maria Costa',
      timestamp: '2024-01-15T14:10:00Z',
    },
    {
      id: '6',
      tipo: 'comentario',
      descricao: 'Discussão iniciada sobre política energética',
      usuario: 'EcoActivist',
      timestamp: '2024-01-15T14:05:00Z',
    },
  ];
}
