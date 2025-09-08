import { decodificarFiltro } from '@/lib/utils';

export interface Noticia {
  id: string;
  titulo: string;
  resumo: string;
  conteudo: string;
  autor: string;
  dataPublicacao: string;
  categoria: string;
  imagemUrl: string;
  slug: string;
  destaque: boolean;
}

export interface Categoria {
  id: string;
  nome: string;
  slug: string;
  descricao: string;
}

export const categorias: Categoria[] = [
  {
    id: '1',
    nome: 'Tecnologia',
    slug: 'tecnologia',
    descricao: 'Últimas novidades do mundo da tecnologia',
  },
  {
    id: '2',
    nome: 'Política',
    slug: 'politica',
    descricao: 'Análises e notícias do cenário político',
  },
  {
    id: '3',
    nome: 'Esporte',
    slug: 'esporte',
    descricao: 'Cobertura completa do mundo esportivo',
  },
  {
    id: '4',
    nome: 'Economia',
    slug: 'economia',
    descricao: 'Mercado financeiro e economia nacional',
  },
];

export const noticias: Noticia[] = [
  {
    id: '1',
    titulo: 'IA Revoluciona o Mercado de Trabalho em 2025',
    resumo:
      'Novas tecnologias de inteligência artificial transformam setores tradicionais e criam novas oportunidades.',
    conteudo: 'A inteligência artificial continua a revolucionar diversos setores da economia...',
    autor: 'Ana Silva',
    dataPublicacao: '2025-01-15',
    categoria: 'Tecnologia',
    imagemUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    slug: 'ia-revoluciona-mercado-trabalho-2025',
    destaque: true,
  },
  {
    id: '2',
    titulo: 'Bolsa de Valores Atinge Novo Recorde Histórico',
    resumo: 'Ibovespa supera marca dos 140 mil pontos impulsionado por setor tecnológico.',
    conteudo: 'A bolsa de valores brasileira atingiu hoje um novo recorde histórico...',
    autor: 'Marina Costa',
    dataPublicacao: '2025-01-12',
    categoria: 'Economia',
    imagemUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    slug: 'bolsa-valores-recorde-historico',
    destaque: false,
  },
  {
    id: '3',
    titulo: 'Copa do Mundo 2026: Preparativos Aceleram',
    resumo: 'Estádios brasileiros passam por reformas para receber jogos da próxima Copa.',
    conteudo: 'Os preparativos para a Copa do Mundo de 2026 estão em ritmo acelerado...',
    autor: 'Pedro Lima',
    dataPublicacao: '2025-01-13',
    categoria: 'Esporte',
    imagemUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    slug: 'copa-mundo-2026-preparativos',
    destaque: false,
  },
  {
    id: '4',
    titulo: 'Brasil Anuncia Novo Plano de Sustentabilidade',
    resumo: 'Governo federal apresenta estratégias para redução de emissões até 2030.',
    conteudo: 'O governo brasileiro anunciou hoje um ambicioso plano de sustentabilidade...',
    autor: 'Carlos Santos',
    dataPublicacao: '2025-01-14',
    categoria: 'Política',
    imagemUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80',
    slug: 'brasil-plano-sustentabilidade-2030',
    destaque: false,
  },
  {
    id: '5',
    titulo: 'Startup Brasileira Capta R$ 100 Milhões',
    resumo: 'Empresa de fintech recebe investimento recorde para expansão internacional.',
    conteudo: 'A startup brasileira de tecnologia financeira conseguiu captar...',
    autor: 'João Oliveira',
    dataPublicacao: '2025-01-11',
    categoria: 'Tecnologia',
    imagemUrl: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80',
    slug: 'startup-brasileira-capta-100-milhoes',
    destaque: false,
  },
  {
    id: '6',
    titulo: 'Reforma Tributária: Mudanças Para 2025',
    resumo: 'Novas regras fiscais entram em vigor e prometem simplificar sistema tributário.',
    conteudo: 'A reforma tributária que entra em vigor este ano promete...',
    autor: 'Fernanda Ribeiro',
    dataPublicacao: '2025-01-10',
    categoria: 'Política',
    imagemUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    slug: 'reforma-tributaria-mudancas-2025',
    destaque: true,
  },
];

/** Apenas para demo */
export const anosDisponiveis = Array.from(new Set(noticias.map(noticia => noticia.dataPublicacao.split('-')[0]))).sort(
  (a, b) => parseInt(b) - parseInt(a)
);

/** Apenas para demo */
export const estatisticasPorAno = anosDisponiveis.map(ano => {
  const noticiasDoAno = noticias.filter(noticia => noticia.dataPublicacao.startsWith(ano));

  const mesesComNoticias = Array.from(new Set(noticiasDoAno.map(noticia => noticia.dataPublicacao.split('-')[1])));

  return {
    ano,
    total: noticiasDoAno.length,
    meses: mesesComNoticias.length,
    ultimaNoticia: noticiasDoAno.sort(
      (a, b) => new Date(b.dataPublicacao).getTime() - new Date(a.dataPublicacao).getTime()
    )[0],
  };
});

/** Apenas para demo */
export const mesesAtivos = Array.from(
  noticias.reduce((acc, noticia) => {
    const [ano, mes] = noticia.dataPublicacao.split('-');
    const chave = `${ano}-${mes}`;
    acc.set(chave, (acc.get(chave) || 0) + 1);
    return acc;
  }, new Map())
)
  .sort(([, a], [, b]) => b - a)
  .slice(0, 6)
  .map(([periodo, count]) => {
    const [ano, mes] = periodo.split('-');
    const meses = [
      'Janeiro',
      'Fevereiro',
      'Março',
      'Abril',
      'Maio',
      'Junho',
      'Julho',
      'Agosto',
      'Setembro',
      'Outubro',
      'Novembro',
      'Dezembro',
    ];
    return {
      ano,
      mes,
      mesNome: meses[parseInt(mes) - 1],
      count,
      url: `/arquivo/${ano}/${mes}`,
    };
  });

export const filtrarNoticias = (noticias: Noticia[], dia: string, mes: string, ano: string) => {
  let noticiasFiltradas = [...noticias];

  noticiasFiltradas = noticiasFiltradas.filter(noticia => {
    const anoNoticia = noticia.dataPublicacao.split('-')[0];
    return anoNoticia === ano;
  });

  if (mes) {
    noticiasFiltradas = noticiasFiltradas.filter(noticia => {
      const mesNoticia = noticia.dataPublicacao.split('-')[1];
      return mesNoticia === mes.padStart(2, '0');
    });
  }

  if (dia) {
    noticiasFiltradas = noticiasFiltradas.filter(noticia => {
      const diaNoticia = noticia.dataPublicacao.split('-')[2];
      return diaNoticia === dia.padStart(2, '0');
    });
  }

  return noticiasFiltradas.sort((a, b) => new Date(b.dataPublicacao).getTime() - new Date(a.dataPublicacao).getTime());
};

export function getNoticiaPorSlug(slug: string): Noticia | undefined {
  return noticias.find(noticia => noticia.slug === slug);
}

export function getNoticiasPorCategoria(categoria: string): Noticia[] {
  function normalize(str: string): string {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  return noticias.filter(noticia => normalize(noticia.categoria) === normalize(categoria));
}

export function getNoticiasDestaque(): Noticia[] {
  return noticias.filter(noticia => noticia.destaque);
}

export function getCategoriaPorSlug(slug: string): Categoria | undefined {
  return categorias.find(categoria => categoria.slug === slug);
}

export function aplicarFiltrosInteligentes(termosOriginais: string[]) {
  let noticiasFiltradas = [...noticias];
  const filtrosAplicados: Array<{
    tipo: string;
    valor: string;
    count: number;
  }> = [];

  if (!termosOriginais || termosOriginais.length === 0) {
    return {
      noticias: noticiasFiltradas.sort(
        (a, b) => new Date(b.dataPublicacao).getTime() - new Date(a.dataPublicacao).getTime()
      ),
      filtros: filtrosAplicados,
    };
  }

  const termos = termosOriginais.map(decodificarFiltro);

  termos.forEach(termo => {
    const termoLower = termo.toLowerCase();
    let filtroAplicado = false;

    const categoria = categorias.find(
      cat => cat.slug.toLowerCase() === termoLower || cat.nome.toLowerCase() === termoLower
    );

    if (categoria && !filtroAplicado) {
      const before = noticiasFiltradas.length;
      noticiasFiltradas = noticiasFiltradas.filter(
        noticia => noticia.categoria.toLowerCase() === categoria.nome.toLowerCase()
      );
      if (noticiasFiltradas.length !== before) {
        filtrosAplicados.push({
          tipo: 'Categoria',
          valor: categoria.nome,
          count: noticiasFiltradas.length,
        });
        filtroAplicado = true;
      }
    }

    if (!filtroAplicado && /^\d{4}$/.test(termo)) {
      const before = noticiasFiltradas.length;
      noticiasFiltradas = noticiasFiltradas.filter(noticia => noticia.dataPublicacao.startsWith(termo));
      if (noticiasFiltradas.length !== before) {
        filtrosAplicados.push({
          tipo: 'Ano',
          valor: termo,
          count: noticiasFiltradas.length,
        });
        filtroAplicado = true;
      }
    }

    if (!filtroAplicado && /^\d{4}-\d{2}$/.test(termo)) {
      const before = noticiasFiltradas.length;
      noticiasFiltradas = noticiasFiltradas.filter(noticia => noticia.dataPublicacao.startsWith(termo));
      if (noticiasFiltradas.length !== before) {
        const [ano, mes] = termo.split('-');
        const meses = [
          'Janeiro',
          'Fevereiro',
          'Março',
          'Abril',
          'Maio',
          'Junho',
          'Julho',
          'Agosto',
          'Setembro',
          'Outubro',
          'Novembro',
          'Dezembro',
        ];
        filtrosAplicados.push({
          tipo: 'Período',
          valor: `${meses[parseInt(mes) - 1]} ${ano}`,
          count: noticiasFiltradas.length,
        });
        filtroAplicado = true;
      }
    }

    const autores = Array.from(new Set(noticias.map(n => n.autor)));
    const autorEncontrado = autores.find(
      autor => autor.toLowerCase().includes(termoLower) || autor.toLowerCase().replace(/\s+/g, '-') === termoLower
    );

    if (autorEncontrado && !filtroAplicado) {
      const before = noticiasFiltradas.length;
      noticiasFiltradas = noticiasFiltradas.filter(
        noticia => noticia.autor.toLowerCase() === autorEncontrado.toLowerCase()
      );
      if (noticiasFiltradas.length !== before) {
        filtrosAplicados.push({
          tipo: 'Autor',
          valor: autorEncontrado,
          count: noticiasFiltradas.length,
        });
        filtroAplicado = true;
      }
    }

    if (!filtroAplicado) {
      const before = noticiasFiltradas.length;
      noticiasFiltradas = noticiasFiltradas.filter(
        noticia =>
          noticia.titulo.toLowerCase().includes(termoLower) ||
          noticia.resumo.toLowerCase().includes(termoLower) ||
          noticia.conteudo.toLowerCase().includes(termoLower)
      );
      if (noticiasFiltradas.length !== before) {
        filtrosAplicados.push({
          tipo: 'Palavra-chave',
          valor: termo,
          count: noticiasFiltradas.length,
        });
      }
    }
  });

  noticiasFiltradas.sort((a, b) => new Date(b.dataPublicacao).getTime() - new Date(a.dataPublicacao).getTime());

  return { noticias: noticiasFiltradas, filtros: filtrosAplicados };
}
