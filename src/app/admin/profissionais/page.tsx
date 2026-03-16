'use client';

import { useState } from 'react';
import { Search, Eye, Shield, Ban, Check } from 'lucide-react';

type ProfileStatus = 'ativo' | 'pendente' | 'bloqueado' | 'verificado';

const mockProfiles = [
    { id: '1', name: 'Brenda Marinho', email: 'brenda@email.com', city: 'Recife', plan: 'Prata', status: 'ativo' as ProfileStatus, verified: true, createdAt: '2024-11-15' },
    { id: '2', name: 'Amanda Ferrari', email: 'amanda@email.com', city: 'Recife', plan: 'Bronze', status: 'ativo' as ProfileStatus, verified: true, createdAt: '2024-11-20' },
    { id: '3', name: 'Julia Santana', email: 'julia@email.com', city: 'Olinda', plan: 'Ouro', status: 'ativo' as ProfileStatus, verified: true, createdAt: '2024-10-08' },
    { id: '4', name: 'Carla Mendes', email: 'carla@email.com', city: 'Recife', plan: 'Free', status: 'pendente' as ProfileStatus, verified: false, createdAt: '2024-12-22' },
    { id: '5', name: 'Fernanda Lima', email: 'fernanda@email.com', city: 'Recife', plan: 'Prata', status: 'bloqueado' as ProfileStatus, verified: true, createdAt: '2024-09-10' },
];

const statusConfig = {
    ativo: { label: 'Ativo', color: 'bg-[#45A049]/10 text-[#45A049]' },
    pendente: { label: 'Pendente', color: 'bg-[#D4AF37]/10 text-[#D4AF37]' },
    bloqueado: { label: 'Bloqueado', color: 'bg-[#E25352]/10 text-[#E25352]' },
    verificado: { label: 'Verificado', color: 'bg-[#4A2C6A]/10 text-[#4A2C6A]' },
};

const planColors: Record<string, string> = {
    Free: 'text-gray-500',
    Bronze: 'text-amber-600',
    Prata: 'text-slate-500',
    Ouro: 'text-[#D4AF37]',
    Diamante: 'text-[#4A2C6A]',
};

export default function AdminProfissionaisPage() {
    const [profiles] = useState(mockProfiles);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<ProfileStatus | 'todos'>('todos');

    const filteredProfiles = profiles.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.email.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === 'todos' || p.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Profissionais</h1>
                    <p className="text-gray-600 mt-1">{profiles.length} cadastradas na plataforma</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Buscar por nome ou email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full h-12 pl-12 pr-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                    />
                </div>
                <div className="flex gap-2">
                    {(['todos', 'ativo', 'pendente', 'bloqueado'] as const).map(status => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${statusFilter === status
                                    ? 'bg-[#E25352] text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {status === 'todos' ? 'Todos' : statusConfig[status].label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Profissional</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Cidade</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Plano</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Cadastro</th>
                                <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredProfiles.map((profile) => (
                                <tr key={profile.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <p className="font-medium text-gray-900">{profile.name}</p>
                                                {profile.verified && (
                                                    <Shield className="w-4 h-4 text-[#45A049]" />
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-500">{profile.email}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-700">{profile.city}</td>
                                    <td className="px-6 py-4">
                                        <span className={`font-semibold ${planColors[profile.plan]}`}>
                                            {profile.plan}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig[profile.status].color}`}>
                                            {statusConfig[profile.status].label}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500 text-sm">
                                        {new Date(profile.createdAt).toLocaleDateString('pt-BR')}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 text-gray-400 hover:text-[#4A2C6A] transition-colors" title="Ver perfil">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            {!profile.verified && (
                                                <button className="p-2 text-gray-400 hover:text-[#45A049] transition-colors" title="Verificar">
                                                    <Check className="w-4 h-4" />
                                                </button>
                                            )}
                                            {profile.status !== 'bloqueado' ? (
                                                <button className="p-2 text-gray-400 hover:text-[#E25352] transition-colors" title="Bloquear">
                                                    <Ban className="w-4 h-4" />
                                                </button>
                                            ) : (
                                                <button className="p-2 text-gray-400 hover:text-[#45A049] transition-colors" title="Desbloquear">
                                                    <Check className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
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
