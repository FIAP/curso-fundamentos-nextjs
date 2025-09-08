import { Eye, TrendingUp } from 'lucide-react';
import Link from 'next/link';

import { getNoticiasPopulares } from '@/data/dashboard';

export default function TrendingSlot() {
  const noticiasPopulares = getNoticiasPopulares();

  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center text-lg font-semibold text-gray-900">
          <TrendingUp className="mr-2 h-5 w-5 text-[#ed145c]" />
          Notícias em Alta
        </h2>
        <Link href="/dashboard/trending" className="text-sm text-[#ed145c] hover:underline">
          Ver todas
        </Link>
      </div>

      <div className="space-y-4">
        {noticiasPopulares.map((noticia, index) => (
          <div
            key={noticia.id}
            className="flex items-start space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-50"
          >
            <div className="flex-shrink-0">
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ${
                  index === 0
                    ? 'bg-yellow-500'
                    : index === 1
                      ? 'bg-gray-400'
                      : index === 2
                        ? 'bg-amber-600'
                        : 'bg-gray-300'
                }`}
              >
                {index + 1}
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <Link href={`/noticias/${noticia.id}`} className="block">
                <h3 className="mb-1 line-clamp-2 text-sm font-medium text-gray-900 hover:text-[#ed145c]">
                  {noticia.titulo}
                </h3>
              </Link>

              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <span className="rounded-full bg-gray-100 px-2 py-1">{noticia.categoria}</span>
                <span>{noticia.autor}</span>
              </div>

              <div className="mt-2 flex items-center text-xs text-gray-600">
                <Eye className="mr-1 h-3 w-3" />
                <span>{noticia.visualizacoes.toLocaleString()} visualizações</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 border-t pt-4">
        <div className="text-center text-sm text-gray-600">
          <p>
            Total de visualizações:{' '}
            <span className="font-semibold text-[#ed145c]">
              {noticiasPopulares.reduce((acc, noticia) => acc + noticia.visualizacoes, 0).toLocaleString()}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
