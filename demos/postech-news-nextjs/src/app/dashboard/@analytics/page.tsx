'use client';

import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import { getAnalyticsData } from '@/data/dashboard';

export default function AnalyticsSlot() {
  const data = getAnalyticsData();

  return (
    <div className="space-y-6">
      {/* Gráfico de Visualizações */}
      <div className="rounded-lg border bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Visualizações por Horário</h2>
          <div className="flex items-center space-x-2">
            <div className="h-3 w-3 rounded-full bg-[#ed145c]"></div>
            <span className="text-sm text-gray-600">Hoje</span>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="periodo" />
              <YAxis />
              <Tooltip
                formatter={(value: number | string, name: string) => [
                  typeof value === 'number' ? value.toLocaleString() : value,
                  name === 'visualizacoes' ? 'Visualizações' : 'Usuários',
                ]}
              />
              <Bar dataKey="visualizacoes" fill="#ed145c" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gráfico de Usuários Ativos */}
      <div className="rounded-lg border bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Usuários Ativos</h2>
          <div className="flex items-center space-x-2">
            <div className="h-3 w-3 rounded-full bg-blue-500"></div>
            <span className="text-sm text-gray-600">Online agora</span>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="periodo" />
              <YAxis />
              <Tooltip
                formatter={(value: number | string) => [
                  typeof value === 'number' ? value.toLocaleString() : value,
                  'Usuários Ativos',
                ]}
              />
              <Line
                type="monotone"
                dataKey="usuarios"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
