'use client';

import { useState } from 'react';
import { AlertTriangle, Eye, Ban, Check, Clock, MessageCircle } from 'lucide-react';

type ReportStatus = 'aberto' | 'analisando' | 'resolvido';

const mockReports = [
    {
        id: '1',
        reportedProfile: 'Perfil Suspeito 1',
        reportedBy: 'Cliente Anônimo',
        reason: 'Fotos falsas',
        description: 'As fotos do perfil parecem ser de outra pessoa. Quando fiz o contato, a pessoa era completamente diferente.',
        createdAt: '2024-12-23T10:00:00',
        status: 'aberto' as ReportStatus,
    },
    {
        id: '2',
        reportedProfile: 'Perfil Suspeito 2',
        reportedBy: 'Cliente Verificado',
        reason: 'Golpe',
        description: 'Pediu PIX antecipado e sumiu. Não compareceu ao encontro combinado.',
        createdAt: '2024-12-22T15:30:00',
        status: 'aberto' as ReportStatus,
    },
    {
        id: '3',
        reportedProfile: 'Maria Silva',
        reportedBy: 'Cliente Anônimo',
        reason: 'Comportamento inadequado',
        description: 'Atendimento muito ruim, foi grosseira durante o encontro.',
        createdAt: '2024-12-20T12:00:00',
        status: 'analisando' as ReportStatus,
    },
];

const statusConfig = {
    aberto: { label: 'Aberto', color: 'bg-[#E25352]/10 text-[#E25352]' },
    analisando: { label: 'Em Análise', color: 'bg-[#D4AF37]/10 text-[#D4AF37]' },
    resolvido: { label: 'Resolvido', color: 'bg-[#45A049]/10 text-[#45A049]' },
};

export default function AdminDenunciasPage() {
    const [reports, setReports] = useState(mockReports);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const selected = reports.find(r => r.id === selectedId);

    const updateStatus = (id: string, status: ReportStatus) => {
        setReports(prev => prev.map(r =>
            r.id === id ? { ...r, status } : r
        ));
    };

    const resolveAndBlock = (id: string) => {
        setReports(prev => prev.filter(r => r.id !== id));
        setSelectedId(null);
        alert('Denúncia resolvida e perfil bloqueado!');
    };

    const resolveAndDismiss = (id: string) => {
        setReports(prev => prev.filter(r => r.id !== id));
        setSelectedId(null);
        alert('Denúncia encerrada sem ação.');
    };

    const openReports = reports.filter(r => r.status === 'aberto').length;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Denúncias</h1>
                <p className="text-gray-600 mt-1">{openReports} denúncias abertas</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#E25352]/10 border border-[#E25352]/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-[#E25352]">{openReports}</p>
                    <p className="text-sm text-gray-600">Abertas</p>
                </div>
                <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-[#D4AF37]">
                        {reports.filter(r => r.status === 'analisando').length}
                    </p>
                    <p className="text-sm text-gray-600">Em Análise</p>
                </div>
                <div className="bg-[#45A049]/10 border border-[#45A049]/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-[#45A049]">23</p>
                    <p className="text-sm text-gray-600">Resolvidas (mês)</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                {/* List */}
                <div className="space-y-4">
                    {reports.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-2xl shadow-card">
                            <Check className="w-12 h-12 text-[#45A049] mx-auto mb-4" />
                            <p className="text-gray-600">Nenhuma denúncia pendente!</p>
                        </div>
                    ) : (
                        reports.map((report) => (
                            <button
                                key={report.id}
                                onClick={() => setSelectedId(report.id)}
                                className={`w-full text-left bg-white rounded-2xl p-4 shadow-card transition-all ${selectedId === report.id ? 'ring-2 ring-[#E25352]' : 'hover:shadow-md'
                                    }`}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <AlertTriangle className={`w-5 h-5 ${report.status === 'aberto' ? 'text-[#E25352]' : 'text-[#D4AF37]'
                                            }`} />
                                        <span className="font-semibold text-gray-900">{report.reportedProfile}</span>
                                    </div>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig[report.status].color}`}>
                                        {statusConfig[report.status].label}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">Motivo: {report.reason}</p>
                                <p className="text-xs text-gray-400 flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {new Date(report.createdAt).toLocaleDateString('pt-BR')}
                                </p>
                            </button>
                        ))
                    )}
                </div>

                {/* Detail View */}
                <div className="bg-white rounded-2xl p-6 shadow-card sticky top-6">
                    {selected ? (
                        <>
                            <div className="flex items-center gap-2 mb-4">
                                <AlertTriangle className="w-6 h-6 text-[#E25352]" />
                                <h2 className="text-lg font-semibold text-gray-900">Detalhes da Denúncia</h2>
                            </div>

                            <div className="space-y-4 mb-6">
                                <div>
                                    <p className="text-sm text-gray-500">Perfil Denunciado</p>
                                    <p className="font-semibold text-gray-900">{selected.reportedProfile}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Denunciado por</p>
                                    <p className="font-medium text-gray-700">{selected.reportedBy}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Motivo</p>
                                    <p className="font-medium text-[#E25352]">{selected.reason}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Descrição</p>
                                    <p className="text-gray-700 bg-gray-50 p-3 rounded-xl">{selected.description}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Data</p>
                                    <p className="text-gray-700">
                                        {new Date(selected.createdAt).toLocaleString('pt-BR')}
                                    </p>
                                </div>
                            </div>

                            {selected.status !== 'resolvido' && (
                                <div className="space-y-3">
                                    {selected.status === 'aberto' && (
                                        <button
                                            onClick={() => updateStatus(selected.id, 'analisando')}
                                            className="w-full flex items-center justify-center gap-2 py-3 bg-[#D4AF37] hover:bg-[#C4A030] text-white rounded-xl font-medium transition-colors"
                                        >
                                            <Eye className="w-5 h-5" />
                                            Iniciar Análise
                                        </button>
                                    )}
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => resolveAndDismiss(selected.id)}
                                            className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                                        >
                                            <Check className="w-5 h-5" />
                                            Encerrar
                                        </button>
                                        <button
                                            onClick={() => resolveAndBlock(selected.id)}
                                            className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-medium transition-colors"
                                        >
                                            <Ban className="w-5 h-5" />
                                            Bloquear Perfil
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center py-12">
                            <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500">Selecione uma denúncia para ver detalhes</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
