import { Activity, FileText, Heart, MessageCircle, UserPlus } from 'lucide-react';

import { getAtividadesRecentes } from '@/data/dashboard';

function formatarTempo(timestamp: string) {
  const agora = new Date();
  const data = new Date(timestamp);
  const diferenca = Math.floor((agora.getTime() - data.getTime()) / (1000 * 60)); // diferença em minutos

  if (diferenca < 1) return 'Agora mesmo';
  if (diferenca < 60) return `${diferenca}min atrás`;
  if (diferenca < 1440) return `${Math.floor(diferenca / 60)}h atrás`;
  return `${Math.floor(diferenca / 1440)}d atrás`;
}

function getIconePorTipo(tipo: string) {
  switch (tipo) {
    case 'publicacao':
      return <FileText className="h-4 w-4 text-blue-600" />;
    case 'comentario':
      return <MessageCircle className="h-4 w-4 text-green-600" />;
    case 'usuario':
      return <UserPlus className="h-4 w-4 text-purple-600" />;
    case 'curtida':
      return <Heart className="h-4 w-4 text-red-600" />;
    default:
      return <Activity className="h-4 w-4 text-gray-600" />;
  }
}

function getCorPorTipo(tipo: string) {
  switch (tipo) {
    case 'publicacao':
      return 'bg-blue-100';
    case 'comentario':
      return 'bg-green-100';
    case 'usuario':
      return 'bg-purple-100';
    case 'curtida':
      return 'bg-red-100';
    default:
      return 'bg-gray-100';
  }
}

export default function ActivitySlot() {
  const atividades = getAtividadesRecentes();

  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center text-lg font-semibold text-gray-900">
          <Activity className="mr-2 h-5 w-5 text-[#ed145c]" />
          Atividade Recente
        </h2>
        <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" title="Atividade em tempo real"></div>
      </div>

      <div className="space-y-3">
        {atividades.map(atividade => (
          <div
            key={atividade.id}
            className="flex items-start space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-50"
          >
            <div className={`rounded-lg p-2 ${getCorPorTipo(atividade.tipo)}`}>{getIconePorTipo(atividade.tipo)}</div>

            <div className="min-w-0 flex-1">
              <p className="mb-1 text-sm text-gray-900">{atividade.descricao}</p>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <span className="font-medium">{atividade.usuario}</span>
                <span>{formatarTempo(atividade.timestamp)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 border-t pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Últimas 24h:</span>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="mr-1 h-2 w-2 rounded-full bg-blue-500"></div>
              <span className="text-xs text-gray-600">156 ações</span>
            </div>
            <div className="flex items-center">
              <div className="mr-1 h-2 w-2 rounded-full bg-green-500"></div>
              <span className="text-xs text-gray-600">+12% atividade</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
