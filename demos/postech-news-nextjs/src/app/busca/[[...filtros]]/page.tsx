import { Calendar, Clock, Filter, Search, Tag, User, X } from 'lucide-react';
import Link from 'next/link';

import { NoticiaCard } from '@/components/noticia-card';
import { aplicarFiltrosInteligentes, categorias, noticias } from '@/data/noticias';

interface BuscaPageProps {
  params: Promise<{
    filtros?: string[];
  }>;
}

export default async function BuscaPage({ params }: BuscaPageProps) {
  const { filtros } = await params;
  const { noticias: noticiasFiltradas, filtros: filtrosAplicados } = aplicarFiltrosInteligentes(filtros || []);

  const temFiltros = filtros && filtros.length > 0;
  const totalNoticias = noticias.length;

  const sugestoesBusca = [
    { termo: 'tecnologia', tipo: 'Categoria', url: '/busca/tecnologia' },
    { termo: '2025', tipo: 'Ano', url: '/busca/2025' },
    { termo: 'Ana Silva', tipo: 'Autor', url: '/busca/ana-silva' },
    { termo: 'IA', tipo: 'Palavra-chave', url: '/busca/ia' },
    { termo: 'economia', tipo: 'Categoria', url: '/busca/economia' },
    { termo: 'política', tipo: 'Categoria', url: '/busca/politica' },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center space-x-2 text-sm text-gray-500" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2">
          <li>
            <Link href="/" className="transition-colors hover:text-[#ed145c]">
              Início
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            {temFiltros ? (
              <Link href="/busca" className="transition-colors hover:text-[#ed145c]">
                Busca
              </Link>
            ) : (
              <span className="text-gray-900" aria-current="page">
                Busca
              </span>
            )}
          </li>
          {temFiltros && (
            <>
              <li aria-hidden="true">/</li>
              <li>
                <span className="text-gray-900" aria-current="page">
                  {filtros!.join(' + ')}
                </span>
              </li>
            </>
          )}
        </ol>
      </nav>

      {/* Header da página */}
      <header className="mb-8">
        <div className="mb-4 flex items-center space-x-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#ed145c]" aria-hidden="true">
            <Search className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {temFiltros ? 'Resultados da Busca' : 'Busca Avançada'}
            </h1>
            <p className="text-gray-600" role="status" aria-live="polite">
              {temFiltros
                ? `${noticiasFiltradas.length} resultado(s) encontrado(s)`
                : 'Encontre notícias usando termos específicos, categorias, autores ou datas'}
            </p>
          </div>
        </div>
      </header>

      {/* Filtros aplicados */}
      {temFiltros && filtrosAplicados.length > 0 && (
        <section className="mb-8" aria-labelledby="applied-filters-heading">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="applied-filters-heading" className="text-lg font-semibold text-gray-900">
              Filtros Aplicados:
            </h2>
            <Link
              href="/busca"
              className="inline-flex items-center text-sm text-gray-600 transition-colors hover:text-[#ed145c]"
              aria-label="Remover todos os filtros aplicados"
            >
              <X className="mr-1 h-4 w-4" aria-hidden="true" />
              Limpar todos os filtros
            </Link>
          </div>
          <div className="flex flex-wrap gap-2" role="list" aria-label="Lista de filtros ativos">
            {filtrosAplicados.map((filtro, index) => {
              const IconComponent =
                filtro.tipo === 'Categoria'
                  ? Tag
                  : filtro.tipo === 'Autor'
                    ? User
                    : filtro.tipo === 'Ano' || filtro.tipo === 'Período'
                      ? Calendar
                      : Search;

              return (
                <div
                  key={index}
                  className="flex items-center space-x-2 rounded-full bg-[#ed145c] px-4 py-2 text-sm text-white"
                  role="listitem"
                  aria-label={`Filtro ativo: ${filtro.tipo} ${filtro.valor} com ${filtro.count} resultados`}
                >
                  <IconComponent className="h-4 w-4" aria-hidden="true" />
                  <span className="font-medium">{filtro.tipo}:</span>
                  <span>{filtro.valor}</span>
                  <span
                    className="rounded-full bg-white/20 px-2 py-1 text-xs"
                    aria-label={`${filtro.count} resultados`}
                  >
                    {filtro.count}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Estatísticas da busca */}
      {temFiltros && (
        <section className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-4" aria-labelledby="search-stats-heading">
          <h2 id="search-stats-heading" className="sr-only">
            Estatísticas da busca
          </h2>

          <div className="rounded-lg bg-white p-4 shadow-sm">
            <div className="flex items-center space-x-2">
              <Search className="h-5 w-5 text-blue-600" aria-hidden="true" />
              <div>
                <div
                  className="text-lg font-bold text-gray-900"
                  aria-label={`${noticiasFiltradas.length} notícias encontradas`}
                >
                  {noticiasFiltradas.length}
                </div>
                <div className="text-sm text-gray-600">Encontradas</div>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-white p-4 shadow-sm">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-green-600" aria-hidden="true" />
              <div>
                <div
                  className="text-lg font-bold text-gray-900"
                  aria-label={`${filtrosAplicados.length} filtros ativos`}
                >
                  {filtrosAplicados.length}
                </div>
                <div className="text-sm text-gray-600">Filtros Ativos</div>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-white p-4 shadow-sm">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-purple-600" aria-hidden="true" />
              <div>
                <div
                  className="text-lg font-bold text-gray-900"
                  aria-label={`${Math.round((noticiasFiltradas.length / totalNoticias) * 100)}% do total de notícias`}
                >
                  {Math.round((noticiasFiltradas.length / totalNoticias) * 100)}%
                </div>
                <div className="text-sm text-gray-600">do Total</div>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-white p-4 shadow-sm">
            <div className="flex items-center space-x-2">
              <Tag className="h-5 w-5 text-orange-600" aria-hidden="true" />
              <div>
                <div className="text-lg font-bold text-gray-900" aria-label={`${totalNoticias} notícias no total`}>
                  {totalNoticias}
                </div>
                <div className="text-sm text-gray-600">Total</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Resultados */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Lista de notícias */}
        <section className="lg:col-span-3" aria-labelledby="search-results-heading">
          {noticiasFiltradas.length > 0 ? (
            <div className="space-y-6">
              <h2 id="search-results-heading" className="text-xl font-semibold text-gray-900">
                {temFiltros ? 'Resultados' : 'Todas as Notícias'} ({noticiasFiltradas.length})
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2" role="list">
                {noticiasFiltradas.map(noticia => (
                  <div key={noticia.id} role="listitem">
                    <NoticiaCard noticia={noticia} />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-16 text-center" aria-labelledby="no-results-heading">
              <Search className="mx-auto mb-4 h-16 w-16 text-gray-300" aria-hidden="true" />
              <h2 id="no-results-heading" className="mb-2 text-xl font-medium text-gray-900">
                Nenhum resultado encontrado
              </h2>
              <p className="mb-6 text-gray-600">
                Tente ajustar seus termos de busca ou{' '}
                <Link href="/busca" className="text-[#ed145c] hover:underline">
                  visualizar todas as notícias
                </Link>
              </p>
            </div>
          )}
        </section>

        {/* Sidebar com sugestões */}
        <aside className="lg:col-span-1" aria-labelledby="search-suggestions-heading">
          <div className="sticky top-8 rounded-lg bg-white p-6 shadow-sm">
            <h3 id="search-suggestions-heading" className="mb-4 text-lg font-semibold text-gray-900">
              {temFiltros ? 'Refinar Busca' : 'Sugestões de Busca'}
            </h3>

            {/* Sugestões populares */}
            <section className="space-y-3" aria-labelledby="popular-terms-heading">
              <h4 id="popular-terms-heading" className="text-sm font-medium text-gray-700">
                Termos Populares:
              </h4>
              <nav aria-label="Sugestões de termos de busca">
                <ul className="space-y-3">
                  {sugestoesBusca.map((sugestao, index) => (
                    <li key={index}>
                      <Link
                        href={sugestao.url}
                        className="group block rounded-lg border border-gray-200 p-3 transition-all hover:border-[#ed145c] hover:shadow-sm"
                        aria-label={`Buscar por ${sugestao.termo} na categoria ${sugestao.tipo}`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-gray-900 group-hover:text-[#ed145c]">{sugestao.termo}</div>
                            <div className="text-xs text-gray-600">{sugestao.tipo}</div>
                          </div>
                          <Search className="h-4 w-4 text-gray-400 group-hover:text-[#ed145c]" aria-hidden="true" />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </section>

            {/* Categorias disponíveis */}
            <section className="mt-6 border-t border-gray-200 pt-6" aria-labelledby="categories-heading">
              <h4 id="categories-heading" className="mb-3 text-sm font-medium text-gray-700">
                Por Categoria:
              </h4>
              <nav aria-label="Busca por categorias">
                <ul className="space-y-2">
                  {categorias.map(categoria => {
                    const noticiasCategoria = noticias.filter(
                      n => n.categoria.toLowerCase() === categoria.nome.toLowerCase()
                    ).length;
                    return (
                      <li key={categoria.id}>
                        <Link
                          href={`/busca/${categoria.slug}`}
                          className="group flex items-center justify-between rounded p-2 transition-colors hover:bg-gray-50"
                          aria-label={`Buscar na categoria ${categoria.nome} - ${noticiasCategoria} notícias disponíveis`}
                        >
                          <span className="text-sm text-gray-700 group-hover:text-[#ed145c]">{categoria.nome}</span>
                          <span
                            className="rounded-full bg-gray-100 px-2 py-1 text-xs"
                            aria-label={`${noticiasCategoria} notícias`}
                          >
                            {noticiasCategoria}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </section>
          </div>
        </aside>
      </div>
    </>
  );
}
