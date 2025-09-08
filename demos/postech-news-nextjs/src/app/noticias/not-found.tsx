import { Home, Search } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="mx-auto max-w-md px-4 text-center">
        {/* Ilustração 404 */}

        <div className="mb-8">
          <div className="mb-6 inline-flex h-24 w-24 items-center justify-center rounded-full bg-[#fde2e9]">
            <Search className="h-12 w-12 text-[#ed145c]" />
          </div>

          <h1 className="mb-2 text-6xl font-bold text-gray-900">404</h1>

          <h2 className="mb-4 text-2xl font-semibold text-gray-700">Notícia não encontrada</h2>
        </div>

        {/* Mensagem */}

        <p className="mb-8 leading-relaxed text-gray-600">
          A notícia que você está procurando pode ter sido removida, teve seu nome alterado ou está temporariamente
          indisponível.
        </p>

        {/* Ações */}

        <div className="space-y-4">
          <Link href="/noticias">
            <Button className="w-full">
              <Search className="mr-2 h-4 w-4" />
              Ver todas as notícias
            </Button>
          </Link>

          <Link href="/">
            <Button variant="outline" className="w-full">
              <Home className="mr-2 h-4 w-4" />
              Voltar ao início
            </Button>
          </Link>
        </div>

        {/* Links úteis */}

        <div className="mt-8 border-t border-gray-200 pt-8">
          <p className="mb-4 text-sm text-gray-500">Você também pode:</p>

          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link href="/noticias/categoria/tecnologia" className="text-[#ed145c] hover:underline">
              Tecnologia
            </Link>

            <Link href="/noticias/categoria/politica" className="text-[#ed145c] hover:underline">
              Política
            </Link>

            <Link href="/noticias/categoria/esporte" className="text-[#ed145c] hover:underline">
              Esporte
            </Link>

            <Link href="/noticias/categoria/economia" className="text-[#ed145c] hover:underline">
              Economia
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
