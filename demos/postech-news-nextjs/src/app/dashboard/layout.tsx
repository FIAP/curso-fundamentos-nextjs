import { BarChart3, Users } from 'lucide-react';
import Link from 'next/link';

export default function DashboardLayout({
  children,
  analytics,
  trending,
  activity,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  trending: React.ReactNode;
  activity: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header do Dashboard */}
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-2xl font-bold text-[#ed145c]">
                Pós Tech News
              </Link>
              <span className="text-gray-400">|</span>
              <span className="font-medium text-gray-600">Dashboard Admin</span>
            </div>
            <nav className="flex items-center space-x-6">
              <Link href="/dashboard" className="flex items-center text-gray-600 hover:text-[#ed145c]">
                <BarChart3 className="mr-2 h-4 w-4" />
                Visão Geral
              </Link>
              <Link href="/dashboard/usuarios" className="flex items-center text-gray-600 hover:text-[#ed145c]">
                <Users className="mr-2 h-4 w-4" />
                Usuários
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Página Principal */}
        <div className="mb-8">{children}</div>

        {/* Grid de Rotas Paralelas */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Analytics Slot */}
          <div className="lg:col-span-2">{analytics}</div>

          {/* Sidebar com Trending e Activity */}
          <div className="space-y-6">
            {trending}
            {activity}
          </div>
        </div>
      </main>
    </div>
  );
}
