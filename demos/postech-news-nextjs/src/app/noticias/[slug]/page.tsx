import { ArrowLeft, Clock, Share2, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { NoticiaCard } from '@/components/noticia-card';
import { Button } from '@/components/ui/button';
import { getNoticiaPorSlug, noticias } from '@/data/noticias';
import { formatDate } from '@/lib/utils';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function NoticiaPage({ params }: PageProps) {
  const { slug } = await params;

  const noticia = getNoticiaPorSlug(slug);

  if (!noticia) {
    notFound();
  }

  const noticiasRelacionadas = noticias
    .filter(n => n.categoria === noticia.categoria && n.id !== noticia.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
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
      {/* Contéudo Principal */}

      <article className="overflow-hidden rounded-lg bg-white shadow-lg">
        <div className="relative h-64 md:h-96">
          <Image src={noticia.imagemUrl} alt={noticia.titulo} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 800px"
              priority
              placeholder='blur'
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q==" />

          <div className="absolute top-4 left-4">
            <span className="rounded-full bg-[#ed145c] px-3 py-1 text-sm font-medium text-white">
              {noticia.categoria}
            </span>
          </div>
        </div>

        {/* Conteudo */}

        <div className="p-6 md:p-8">
          <h1 className="mb-4 text-3xl leading-tight font-bold text-gray-900 md:text-4xl">{noticia.titulo}</h1>
          <p className="mb-6 text-xl leading-relaxed text-gray-600">{noticia.resumo}</p>
          <div className="mb-6 flex flex-wrap items-center gap-3 border-b border-gray-200 pb-6">
            <div className="flex items-center space-x-2 text-gray-500">
              <User className="h-5 w-5" />
              <span className="font-medium">{noticia.autor}</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-500">
              <Clock className="h-5 w-5" />
              <span>{formatDate(noticia.dataPublicacao)}</span>
            </div>
            <Button variant="outline" size="sm" className="ml-auto">
              <Share2 className="mr-2 h-4 w-4" />
              Compartilhar
            </Button>
          </div>
          <div className="prose prose-lg max-w-none">
            <p className="leading-relaxed whitespace-pre-line text-gray-700">{noticia.conteudo}</p>
            <p className="mt-6 leading-relaxed text-gray-700">
              Esta é uma notícia completa sobre {noticia.titulo.toLowerCase()}. O desenvolvimento desta história tem
              impacto significativo no cenário atual, representando uma mudança importante no setor de{' '}
              {noticia.categoria.toLowerCase()}.
            </p>

            <p className="mt-4 leading-relaxed text-gray-700">
              Especialistas da área comentam que este acontecimento pode gerar desdobramentos nos próximos meses,
              influenciando diretamente as políticas e estratégias relacionadas ao tema.
            </p>

            <p className="mt-4 leading-relaxed text-gray-700">
              A redação do Pós Tech News continuará acompanhando os desenvolvimentos desta história e trará atualizações
              conforme novas informações forem disponibilizadas.
            </p>
          </div>
        </div>
      </article>
      {noticiasRelacionadas.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Notícias Relacionadas</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {noticiasRelacionadas.map(n => (
              <NoticiaCard key={n.id} noticia={n} size="small" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
