import { Archive, Calendar, FolderOpen, TrendingUp } from 'lucide-react';
import Link from 'next/link';

import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { anosDisponiveis, estatisticasPorAno, mesesAtivos, noticias } from '@/data/noticias';

export default function ArquivoIndexPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-gray-50" role="main">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center space-x-2 text-sm text-gray-500" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2">
              <li>
                <Link href="/" className="transition-colors hover:text-[#ed145c]">
                  Início
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <span className="text-gray-900" aria-current="page">
                  Arquivo
                </span>
              </li>
            </ol>
          </nav>

          <header className="mb-8">
            <div className="mb-4 flex items-center space-x-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#ed145c]" aria-hidden="true">
                <Archive className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Arquivo de Notícias</h1>
                <p className="text-gray-600">Explore nossa coleção completa de notícias organizadas por data</p>
              </div>
            </div>
          </header>

          <section className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-4" aria-labelledby="statistics-heading">
            <h2 id="statistics-heading" className="sr-only">
              Estatísticas do arquivo
            </h2>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100" aria-hidden="true">
                  <Archive className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900" aria-label={`${noticias.length} notícias no total`}>
                    {noticias.length}
                  </div>
                  <div className="text-sm text-gray-600">Total de Notícias</div>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100" aria-hidden="true">
                  <Calendar className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <div
                    className="text-2xl font-bold text-gray-900"
                    aria-label={`${anosDisponiveis.length} anos disponíveis`}
                  >
                    {anosDisponiveis.length}
                  </div>
                  <div className="text-sm text-gray-600">Anos Disponíveis</div>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100" aria-hidden="true">
                  <TrendingUp className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900" aria-label={`${mesesAtivos.length} meses ativos`}>
                    {mesesAtivos.length}
                  </div>
                  <div className="text-sm text-gray-600">Meses Ativos</div>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100" aria-hidden="true">
                  <FolderOpen className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <div
                    className="text-2xl font-bold text-gray-900"
                    aria-label={`Ano mais recente: ${anosDisponiveis[0] || 'Não disponível'}`}
                  >
                    {anosDisponiveis[0] || 'N/A'}
                  </div>
                  <div className="text-sm text-gray-600">Ano Mais Recente</div>
                </div>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <section className="rounded-lg bg-white p-6 shadow-sm" aria-labelledby="explore-by-year-heading">
              <h2 id="explore-by-year-heading" className="mb-6 text-xl font-semibold text-gray-900">
                Explorar por Ano
              </h2>
              <nav aria-label="Navegação por anos">
                <ul className="space-y-4">
                  {estatisticasPorAno.map(estatistica => (
                    <li key={estatistica.ano}>
                      <Link
                        href={`/arquivo/${estatistica.ano}`}
                        className="group block rounded-lg border border-gray-200 p-4 transition-all hover:border-[#ed145c] hover:shadow-md"
                        aria-label={`Explorar ano ${estatistica.ano} - ${estatistica.total} notícias em ${estatistica.meses} meses`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-lg font-semibold text-gray-900 group-hover:text-[#ed145c]">
                              {estatistica.ano}
                            </div>
                            <div className="text-sm text-gray-600">
                              {estatistica.total} notícia(s) • {estatistica.meses} mês(es)
                            </div>
                            {estatistica.ultimaNoticia && (
                              <div
                                className="mt-1 text-xs text-gray-500"
                                aria-label={`Última notícia: ${estatistica.ultimaNoticia.titulo}`}
                              >
                                Última: {estatistica.ultimaNoticia.titulo.substring(0, 50)}
                                ...
                              </div>
                            )}
                          </div>
                          <div className="text-2xl font-bold text-[#ed145c]" aria-hidden="true">
                            {estatistica.total}
                          </div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </section>

            <section className="rounded-lg bg-white p-6 shadow-sm" aria-labelledby="active-periods-heading">
              <h2 id="active-periods-heading" className="mb-6 text-xl font-semibold text-gray-900">
                Períodos Mais Ativos
              </h2>
              <nav aria-label="Períodos com mais publicações">
                <ol className="space-y-3">
                  {mesesAtivos.map((periodo, index) => (
                    <li key={`${periodo.ano}-${periodo.mes}`}>
                      <Link
                        href={periodo.url}
                        className="group flex items-center justify-between rounded-lg border border-gray-200 p-3 transition-all hover:border-[#ed145c] hover:shadow-md"
                        aria-label={`${index + 1}º lugar: ${periodo.mesNome} ${periodo.ano} com ${periodo.count} notícias`}
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ed145c] text-sm font-bold text-white"
                            aria-hidden="true"
                          >
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900 group-hover:text-[#ed145c]">
                              {periodo.mesNome} {periodo.ano}
                            </div>
                            <div className="text-sm text-gray-600">{periodo.count} notícia(s) publicada(s)</div>
                          </div>
                        </div>
                        <div className="text-lg font-bold text-[#ed145c]" aria-hidden="true">
                          {periodo.count}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </nav>
            </section>
          </div>
          <nav className="mt-8 flex items-center justify-center space-x-4" aria-label="Ações principais">
            <Link
              href="/noticias"
              className="inline-flex items-center rounded-lg bg-[#ed145c] px-6 py-3 text-white transition-colors hover:bg-[#c31252]"
              aria-label="Ver todas as notícias recentes"
            >
              Ver Notícias Recentes
            </Link>
            <Link
              href="/busca"
              className="inline-flex items-center rounded-lg border border-[#ed145c] px-6 py-3 text-[#ed145c] transition-colors hover:bg-[#ed145c] hover:text-white"
              aria-label="Acessar ferramenta de busca avançada"
            >
              Busca Avançada
            </Link>
          </nav>
        </div>
      </main>
      <Footer />
    </div>
  );
}
