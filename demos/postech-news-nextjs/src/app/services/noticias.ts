import { Categoria, Noticia } from '@/data/noticias';

interface ApiResponse {
  success: boolean;
  data: {
    noticias: Noticia[];
    noticiasDestaque: Noticia[];
    noticiasRecentes: Noticia[];
    categorias: Categoria[];
  };
}

export async function fetchNoticias(): Promise<ApiResponse['data']> {
  try {
    const response = await fetch('http://localhost:3000/api/noticias', {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('Erro ao buscar notícias');
    }

    const result: ApiResponse = await response.json();

    if (!result.success) {
      throw new Error('Erro na resposta da API');
    }

    return result.data;
  } catch (error) {
    console.error('Erro ao buscar notícias:', error);
    const { categorias, getNoticiasDestaque, noticias } = await import('@/data/noticias');

    return {
      noticias,
      noticiasDestaque: getNoticiasDestaque(),
      noticiasRecentes: noticias.slice(0, 6),
      categorias,
    };
  }
}
