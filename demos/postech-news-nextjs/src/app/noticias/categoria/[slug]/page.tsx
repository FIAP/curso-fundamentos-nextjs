import { ArrowLeft, Folder } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { NoticiaCard } from '@/components/noticia-card';
import { getCategoriaPorSlug, getNoticiasPorCategoria } from '@/data/noticias';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoriaPage({ params }: PageProps) {
  const { slug } = await params;
  const categoria = getCategoriaPorSlug(slug);
  const noticias = getNoticiasPorCategoria(slug);

  if (!categoria) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Navegação */}
      <div className="mb-6">
        <Link
          href="/noticias"
          className="inline-flex items-center text-[#ed145c] transition-colors hover:text-[#d91049]"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar para notícias
        </Link>
      </div>

      {/* Cabeçalho da Categoria */}
      <header className="mb-8 rounded-lg bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center space-x-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#fde2e9]" aria-hidden="true">
            <Folder className="h-6 w-6 text-[#ed145c]" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900" style={{ fontSize: '1.875rem' }}>
              {categoria.nome}
            </h1>
            <p className="text-gray-600">{categoria.descricao}</p>
          </div>
        </div>

        <div className="text-sm text-gray-500">
          {noticias.length} {noticias.length === 1 ? 'notícia encontrada' : 'notícias encontradas'}
        </div>
      </header>

      {/* Lista de Notícias */}
      {noticias.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {noticias.map(noticia => (
            <NoticiaCard key={noticia.id} noticia={noticia} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <Folder className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="mb-2 text-xl font-semibold text-gray-900">Nenhuma notícia encontrada</h3>
          <p className="mx-auto max-w-md text-gray-500">
            Não há notícias disponíveis na categoria &quot;{categoria.nome}
            &quot; no momento. Volte em breve para conferir novas atualizações.
          </p>
        </div>
      )}
    </div>
  );
}
