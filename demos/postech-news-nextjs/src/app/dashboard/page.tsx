import { Eye, FileText, TrendingUp,Users } from 'lucide-react';

import { getDashboardStats } from '@/data/dashboard';

export default function DashboardPage() {
  const stats = getDashboardStats();

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Visão geral do portal de notícias</p>
      </div>

      {/* Cards de Estatísticas */}
      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Visualizações Hoje</p>
              <p className="text-3xl font-bold text-gray-900">{stats.visualizacoesHoje.toLocaleString()}</p>
            </div>
            <div className="rounded-lg bg-blue-100 p-3">
              <Eye className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <p className="mt-2 text-sm text-green-600">+{stats.crescimentoVisualizacoes}% desde ontem</p>
        </div>

        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Usuários Ativos</p>
              <p className="text-3xl font-bold text-gray-900">{stats.usuariosAtivos.toLocaleString()}</p>
            </div>
            <div className="rounded-lg bg-green-100 p-3">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <p className="mt-2 text-sm text-green-600">+{stats.crescimentoUsuarios}% esta semana</p>
        </div>

        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Notícias Publicadas</p>
              <p className="text-3xl font-bold text-gray-900">{stats.noticiasPublicadas}</p>
            </div>
            <div className="rounded-lg bg-purple-100 p-3">
              <FileText className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <p className="mt-2 text-sm text-green-600">+{stats.novasNoticias} esta semana</p>
        </div>

        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Taxa de Engajamento</p>
              <p className="text-3xl font-bold text-gray-900">{stats.taxaEngajamento}%</p>
            </div>
            <div className="rounded-lg bg-yellow-100 p-3">
              <TrendingUp className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
          <p className="mt-2 text-sm text-green-600">+{stats.crescimentoEngajamento}% este mês</p>
        </div>
      </div>

      {/* Resumo Rápido */}
      <div className="rounded-lg border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Resumo do Dia</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div>
            <h3 className="mb-2 font-medium text-gray-700">Horário de Pico</h3>
            <p className="text-2xl font-bold text-[#ed145c]">{stats.horarioPico}</p>
            <p className="text-sm text-gray-600">Maior tráfego do dia</p>
          </div>
          <div>
            <h3 className="mb-2 font-medium text-gray-700">Categoria Mais Vista</h3>
            <p className="text-2xl font-bold text-[#ed145c]">{stats.categoriaMaisVista}</p>
            <p className="text-sm text-gray-600">{stats.percentualCategoria}% do tráfego</p>
          </div>
          <div>
            <h3 className="mb-2 font-medium text-gray-700">Tempo Médio</h3>
            <p className="text-2xl font-bold text-[#ed145c]">{stats.tempoMedio}</p>
            <p className="text-sm text-gray-600">Por sessão</p>
          </div>
        </div>
      </div>
    </div>
  );
}
