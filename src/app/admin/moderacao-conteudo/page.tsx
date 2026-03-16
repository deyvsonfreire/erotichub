'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { getAllDigitalPosts } from '@/data/mockProfiles';
import { DigitalPost } from '@/types/profile';

interface ModerationItem extends DigitalPost {
    status: 'pendente' | 'aprovado' | 'removido';
}

interface AuditEntry {
    id: string;
    postId: string;
    action: ModerationItem['status'];
    createdAt: string;
}

export default function ModeracaoConteudoPage() {
    const [items, setItems] = useState<ModerationItem[]>(() =>
        getAllDigitalPosts().map(post => ({
            ...post,
            status: post.tag === 'nudez_explicita' || post.tag === 'fetichista' ? 'pendente' : 'aprovado'
        }))
    );
    const [auditEntries, setAuditEntries] = useState<AuditEntry[]>([]);
    const [statusFilter, setStatusFilter] = useState<'todos' | ModerationItem['status']>('todos');
    const [search, setSearch] = useState('');

    function updateStatus(postId: string, status: ModerationItem['status']) {
        setItems(prev => prev.map(item => item.id === postId ? { ...item, status } : item));
        setAuditEntries(prev => [
            {
                id: `${postId}-${Date.now()}`,
                postId,
                action: status,
                createdAt: new Date().toISOString(),
            },
            ...prev,
        ]);
    }

    const filteredItems = items.filter(item => {
        const matchesStatus = statusFilter === 'todos' || item.status === statusFilter;
        const searchLower = search.toLowerCase();
        const matchesSearch = !search
            || item.title.toLowerCase().includes(searchLower)
            || item.profileSlug.toLowerCase().includes(searchLower)
            || item.tag.toLowerCase().includes(searchLower);
        return matchesStatus && matchesSearch;
    });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Moderação de Conteúdo Digital</h1>
                <p className="text-gray-600 mt-1">
                    Fila inicial para revisão de posts com classificação e risco.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-card">
                    <p className="text-sm text-gray-500">Pendentes</p>
                    <p className="text-2xl font-bold text-[#D4AF37]">
                        {items.filter(item => item.status === 'pendente').length}
                    </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-card">
                    <p className="text-sm text-gray-500">Aprovados</p>
                    <p className="text-2xl font-bold text-[#45A049]">
                        {items.filter(item => item.status === 'aprovado').length}
                    </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-card">
                    <p className="text-sm text-gray-500">Removidos</p>
                    <p className="text-2xl font-bold text-[#E25352]">
                        {items.filter(item => item.status === 'removido').length}
                    </p>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-card flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar por título, slug ou tag"
                    className="w-full md:max-w-sm h-10 px-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4A2C6A] focus:border-[#4A2C6A]"
                />
                <div className="flex flex-wrap gap-2">
                    {(['todos', 'pendente', 'aprovado', 'removido'] as const).map(status => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${statusFilter === status
                                ? 'bg-[#4A2C6A] text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {status === 'todos' ? 'Todos' : status}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-card divide-y divide-gray-100">
                {filteredItems.map(item => (
                    <div key={item.id} className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm font-semibold text-gray-900">{item.title}</span>
                                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                                    {item.tag}
                                </span>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${item.status === 'pendente' ? 'bg-[#D4AF37]/10 text-[#8B6B00]' : item.status === 'aprovado' ? 'bg-[#45A049]/10 text-[#45A049]' : 'bg-[#E25352]/10 text-[#E25352]'}`}>
                                    {item.status}
                                </span>
                            </div>
                            <p className="text-xs text-gray-500">
                                Post {item.mediaType} • {new Date(item.publishedAt).toLocaleDateString('pt-BR')}
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() => updateStatus(item.id, 'aprovado')}
                                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#45A049]/10 text-[#45A049] text-xs font-medium hover:bg-[#45A049]/20 transition-colors"
                            >
                                <CheckCircle className="w-4 h-4" />
                                Aprovar
                            </button>
                            <button
                                onClick={() => updateStatus(item.id, 'removido')}
                                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#E25352]/10 text-[#E25352] text-xs font-medium hover:bg-[#E25352]/20 transition-colors"
                            >
                                <XCircle className="w-4 h-4" />
                                Remover
                            </button>
                            <button
                                onClick={() => updateStatus(item.id, 'pendente')}
                                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-gray-100 text-gray-600 text-xs font-medium hover:bg-gray-200 transition-colors"
                            >
                                <AlertTriangle className="w-4 h-4" />
                                Pendente
                            </button>
                        </div>
                    </div>
                ))}
                {filteredItems.length === 0 && (
                    <div className="p-8 text-sm text-gray-500">
                        Nenhum item encontrado para os filtros selecionados.
                    </div>
                )}
            </div>

            <div className="bg-white rounded-2xl shadow-card p-5">
                <h2 className="text-base font-semibold text-gray-900 mb-3">Trilha de auditoria</h2>
                <div className="space-y-2">
                    {auditEntries.length === 0 && (
                        <p className="text-sm text-gray-500">Nenhuma ação registrada nesta sessão.</p>
                    )}
                    {auditEntries.map(entry => (
                        <div key={entry.id} className="text-xs text-gray-600 border border-gray-100 rounded-lg px-3 py-2">
                            Post {entry.postId} marcado como <span className="font-semibold">{entry.action}</span> em{' '}
                            {new Date(entry.createdAt).toLocaleString('pt-BR')}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
