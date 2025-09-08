import { ArrowRight, TrendingUp } from 'lucide-react';
import Link from 'next/link';

import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { NoticiaCard } from '@/components/noticia-card';

import { fetchNoticias } from './services/noticias';

export default async function Home() {
  const { noticiasDestaque, noticiasRecentes, categorias } = await fetchNoticias();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1" id="main-content">
        {/* Banner */}
        <section className="bg-gradient-to-r from-[#ed145c] to-[#c31252] py-16 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <header className="text-center">
              <h1 className="mb-6 text-4xl font-bold md:text-6xl" style={{ fontSize: 'clamp(2.25rem,5vw,4rem' }}>
                Fique por dentro das
                <span className="block text-yellow-300">principais notícias</span>
              </h1>
              <p className="mb-8 text-xl text-pink-100 md:text-2xl">Informação confíavel e atualizada para você</p>
              <Link
                href="/noticias"
                className="inline-flex items-center rounded-full bg-white px-8 py-3 font-semibold text-[#ed145c] transition-colors hover:bg-gray-50 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#ed145c]"
                aria-label="Ver todas as notícias"
              >
                Ver todas as notícias
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Link>
            </header>
          </div>
        </section>
        {/* Notícias em Destaque */}
        <section className="bg-gray-50 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-6 w-6 text-red-500" />
                <h2 className="text-3xl font-bold text-gray-900">Em Destaque</h2>
              </div>
              <Link href="/noticias" className="font-medium text-[#ed145c] hover:text-[#d91049]" aria-label="Ver mais">
                Ver mais
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {noticiasDestaque.map(noticia => (
                <NoticiaCard key={noticia.id} noticia={noticia} showPreview={true} size={'large'} />
              ))}
            </div>
          </div>
        </section>
        {/* Categorias */}
        <section className="py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-center text-3xl font-bold text-gray-900">Explore por Categoria</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {categorias.map(categoria => (
                <Link key={categoria.id} href={`/noticias/categoria/${categoria.slug}`} className="group">
                  <div className="rounded-lg border-2 border-transparent bg-white p-6 text-center shadow-md transition-shadow group-hover:border-[#ed145c]/20 hover:shadow-lg">
                    <h3 className="mb-2 text-xl font-semibold text-gray-900 group-hover:text-[#ed145c]">
                      {categoria.nome}
                    </h3>
                    <p className="text-sm text-gray-600">{categoria.descricao}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        {/* Notícias em Recentes */}
        <section className="bg-gray-50 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <h2 className="text-3xl font-bold text-gray-900">Mais recentes</h2>
              </div>
              <Link href="/noticias" className="font-medium text-[#ed145c] hover:text-[#d91049]" aria-label="Ver mais">
                Ver mais
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {noticiasRecentes.map(noticia => (
                <NoticiaCard key={noticia.id} noticia={noticia} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
