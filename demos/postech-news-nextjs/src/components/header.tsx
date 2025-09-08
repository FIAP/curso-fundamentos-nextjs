'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { categorias } from '@/data/noticias';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Skip to main content link for screen readers */}
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-br-md bg-[#ed145c] px-4 py-2 text-white focus:not-sr-only focus:absolute focus:top-0 focus:left-0"
      >
        Pular para o conteúdo principal
      </a>

      <header role="banner" className="sticky top-0 z-50 border-b bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center space-x-2 rounded-md focus:ring-2 focus:ring-[#ed145c] focus:ring-offset-2 focus:outline-none"
              aria-label="Pós Tech News - Página inicial"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ed145c]" aria-hidden="true">
                <span className="text-sm font-bold text-white">N</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Pós Tech News</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center space-x-8 md:flex" aria-label="Navegação principal" role="navigation">
              <Link
                href="/noticias"
                className="rounded-md px-2 py-1 font-medium transition-colors focus:ring-2 focus:ring-[#ed145c] focus:ring-offset-2 focus:outline-none"
              >
                Todas as Notícias
              </Link>
              {categorias.map(categoria => (
                <Link
                  key={categoria.id}
                  href={`/noticias/categoria/${categoria.slug}`}
                  className="rounded-md px-2 py-1 font-medium transition-colors focus:ring-2 focus:ring-[#ed145c] focus:ring-offset-2 focus:outline-none"
                >
                  {categoria.nome}
                </Link>
              ))}
              <Link href="/arquivo" className="font-medium text-gray-700 transition-colors hover:text-[#ed145c]">
                Arquivo
              </Link>
              <Link href="/busca" className="font-medium text-gray-700 transition-colors hover:text-[#ed145c]">
                Busca
              </Link>
            </nav>
            <nav>
              <Link
                href="/dashboard"
                className="rounded-md px-2 py-1 font-medium transition-colors focus:ring-2 focus:ring-[#ed145c] focus:ring-offset-2 focus:outline-none"
              >
                Dashboard
              </Link>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
                aria-label={isMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
                className="focus:ring-2 focus:ring-[#ed145c] focus:ring-offset-2"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="h-6 w-6" aria-hidden="true" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav id="mobile-menu" className="border-t py-4 md:hidden" aria-label="Navegação mobile" role="navigation">
              <div className="flex flex-col space-y-4">
                <Link
                  href="/noticias"
                  className="rounded-md px-2 py-1 font-medium focus:ring-2 focus:ring-[#ed145c] focus:ring-offset-2 focus:outline-none"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Todas as Notícias
                </Link>
                {categorias.map(categoria => (
                  <Link
                    key={categoria.id}
                    href={`/noticias/categoria/${categoria.slug}`}
                    className="rounded-md px-2 py-1 font-medium focus:ring-2 focus:ring-[#ed145c] focus:ring-offset-2 focus:outline-none"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {categoria.nome}
                  </Link>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
