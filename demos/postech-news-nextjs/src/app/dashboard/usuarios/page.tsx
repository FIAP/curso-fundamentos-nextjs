import { TrendingUp,UserCheck, Users, UserX } from 'lucide-react';

export default function UsuariosPage() {
  const usuariosStats = {
    total: 12480,
    ativos: 8934,
    inativos: 3546,
    novosUltimaSemana: 234,
    crescimento: 15.2,
  };

  const usuariosRecentes = [
    { id: 1, nome: 'João Silva', email: 'joao@email.com', status: 'ativo', cadastro: '2024-01-15' },
    { id: 2, nome: 'Maria Santos', email: 'maria@email.com', status: 'ativo', cadastro: '2024-01-15' },
    { id: 3, nome: 'Pedro Costa', email: 'pedro@email.com', status: 'inativo', cadastro: '2024-01-14' },
    { id: 4, nome: 'Ana Oliveira', email: 'ana@email.com', status: 'ativo', cadastro: '2024-01-14' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Gestão de Usuários</h1>
        <p className="text-gray-600">Acompanhe e gerencie os usuários da plataforma</p>
      </div>

      {/* Stats Cards */}
      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total de Usuários</p>
              <p className="text-3xl font-bold text-gray-900">{usuariosStats.total.toLocaleString()}</p>
            </div>
            <div className="rounded-lg bg-blue-100 p-3">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Usuários Ativos</p>
              <p className="text-3xl font-bold text-green-600">{usuariosStats.ativos.toLocaleString()}</p>
            </div>
            <div className="rounded-lg bg-green-100 p-3">
              <UserCheck className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Usuários Inativos</p>
              <p className="text-3xl font-bold text-gray-500">{usuariosStats.inativos.toLocaleString()}</p>
            </div>
            <div className="rounded-lg bg-gray-100 p-3">
              <UserX className="h-6 w-6 text-gray-500" />
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Crescimento</p>
              <p className="text-3xl font-bold text-[#ed145c]">+{usuariosStats.crescimento}%</p>
            </div>
            <div className="rounded-lg bg-pink-100 p-3">
              <TrendingUp className="h-6 w-6 text-[#ed145c]" />
            </div>
          </div>
        </div>
      </div>

      {/* Usuários Recentes */}
      <div className="overflow-hidden rounded-lg border bg-white shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">Novos Usuários</h2>
          <p className="text-sm text-gray-600">Últimos cadastros na plataforma</p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                  Usuário
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                  Cadastro
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {usuariosRecentes.map(usuario => (
                <tr key={usuario.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ed145c]">
                          <span className="text-sm font-medium text-white">
                            {usuario.nome
                              .split(' ')
                              .map(n => n[0])
                              .join('')}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{usuario.nome}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{usuario.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                        usuario.status === 'ativo' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {usuario.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                    {new Date(usuario.cadastro).toLocaleDateString('pt-BR')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
