'use client';

import { useState } from 'react';
import {
    Check, X, Clock, Calendar, MessageCircle, User, Sparkles,
    AlertCircle
} from 'lucide-react';
import { formatDuration, formatPrice, SPECIALTY_LABELS, MassageSpecialty } from '@/types/profile';

type SessionStatus = 'pendente' | 'confirmada' | 'em_andamento' | 'finalizada' | 'cancelada' | 'no_show';

interface Session {
    id: string;
    clientName: string;
    clientPhone: string;
    serviceName: string;
    serviceCategory: MassageSpecialty;
    duration: number;
    price: number;
    date: string;
    time: string;
    status: SessionStatus;
    notes?: string;
    createdAt: string;
    isFirstTime: boolean;
}

// Mock data
const mockSessions: Session[] = [
    {
        id: '1',
        clientName: 'Victor M.',
        clientPhone: '+55 81 9****-1234',
        serviceName: 'Massagem Tântrica',
        serviceCategory: 'tantrica',
        duration: 90,
        price: 850,
        date: '2024-12-24',
        time: '14:00',
        status: 'confirmada',
        notes: 'Cliente regular, prefere ambiente com música ambiente',
        createdAt: '2024-12-22T10:00:00',
        isFirstTime: false,
    },
    {
        id: '2',
        clientName: 'André L.',
        clientPhone: '+55 81 9****-5678',
        serviceName: 'Kundalini Despertamento',
        serviceCategory: 'kundalini',
        duration: 60,
        price: 500,
        date: '2024-12-24',
        time: '16:30',
        status: 'pendente',
        createdAt: '2024-12-23T08:00:00',
        isFirstTime: true,
    },
    {
        id: '3',
        clientName: 'Ricardo B.',
        clientPhone: '+55 81 9****-9012',
        serviceName: 'Massagem Tântrica Premium',
        serviceCategory: 'tantrica',
        duration: 120,
        price: 1100,
        date: '2024-12-26',
        time: '10:00',
        status: 'pendente',
        notes: 'Primeira sessão, indicação do André',
        createdAt: '2024-12-23T11:30:00',
        isFirstTime: true,
    },
    {
        id: '4',
        clientName: 'Paulo F.',
        clientPhone: '+55 81 9****-3456',
        serviceName: 'Massagem Nuru',
        serviceCategory: 'nuru',
        duration: 90,
        price: 900,
        date: '2024-12-23',
        time: '18:00',
        status: 'finalizada',
        createdAt: '2024-12-20T14:00:00',
        isFirstTime: false,
    },
    {
        id: '5',
        clientName: 'Marcos S.',
        clientPhone: '+55 81 9****-7890',
        serviceName: 'Massagem Tântrica',
        serviceCategory: 'tantrica',
        duration: 60,
        price: 600,
        date: '2024-12-22',
        time: '11:00',
        status: 'no_show',
        createdAt: '2024-12-20T09:00:00',
        isFirstTime: true,
    },
];

const statusConfig: Record<SessionStatus, { label: string; color: string; bg: string }> = {
    pendente: { label: 'Pendente', color: 'text-[#D4AF37]', bg: 'bg-[#D4AF37]/10' },
    confirmada: { label: 'Confirmada', color: 'text-[#45A049]', bg: 'bg-[#45A049]/10' },
    em_andamento: { label: 'Em Andamento', color: 'text-blue-600', bg: 'bg-blue-100' },
    finalizada: { label: 'Finalizada', color: 'text-gray-600', bg: 'bg-gray-100' },
    cancelada: { label: 'Cancelada', color: 'text-red-600', bg: 'bg-red-100' },
    no_show: { label: 'No-show', color: 'text-orange-600', bg: 'bg-orange-100' },
};

export default function SessoesPage() {
    const [sessions, setSessions] = useState<Session[]>(mockSessions);
    const [filter, setFilter] = useState<SessionStatus | 'todos' | 'hoje'>('todos');

    const today = new Date().toISOString().split('T')[0];

    const filteredSessions = sessions.filter(s => {
        if (filter === 'todos') return true;
        if (filter === 'hoje') return s.date === today;
        return s.status === filter;
    });

    const todaySessions = sessions.filter(s => s.date === today);
    const pendingCount = sessions.filter(s => s.status === 'pendente').length;
    const todayRevenue = todaySessions.filter(s => s.status === 'confirmada' || s.status === 'finalizada')
        .reduce((a, b) => a + b.price, 0);

    const handleConfirm = (id: string) => {
        setSessions(prev => prev.map(s =>
            s.id === id ? { ...s, status: 'confirmada' as SessionStatus } : s
        ));
    };

    const handleCancel = (id: string) => {
        setSessions(prev => prev.map(s =>
            s.id === id ? { ...s, status: 'cancelada' as SessionStatus } : s
        ));
    };

    const handleFinalize = (id: string) => {
        setSessions(prev => prev.map(s =>
            s.id === id ? { ...s, status: 'finalizada' as SessionStatus } : s
        ));
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <Sparkles className="w-7 h-7 text-[#4A2C6A]" />
                    Sessões Agendadas
                </h1>
                <p className="text-gray-600 mt-1">Gerencie suas sessões de massagem e terapias</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500">Sessões Hoje</p>
                    <p className="text-2xl font-bold text-[#4A2C6A]">{todaySessions.length}</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500">Pendentes</p>
                    <p className="text-2xl font-bold text-[#D4AF37]">{pendingCount}</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500">Receita Hoje</p>
                    <p className="text-2xl font-bold text-[#45A049]">{formatPrice(todayRevenue)}</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500">Total do Mês</p>
                    <p className="text-2xl font-bold text-gray-900">
                        {formatPrice(sessions.filter(s => s.status === 'finalizada').reduce((a, b) => a + b.price, 0))}
                    </p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-2">
                {(['todos', 'hoje', 'pendente', 'confirmada', 'finalizada'] as const).map(status => (
                    <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === status
                                ? 'bg-[#4A2C6A] text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {status === 'todos' ? 'Todas' : status === 'hoje' ? 'Hoje' : statusConfig[status].label}
                        {status === 'pendente' && pendingCount > 0 && (
                            <span className="ml-2 px-1.5 py-0.5 bg-white/20 rounded-full text-xs">
                                {pendingCount}
                            </span>
                        )}
                        {status === 'hoje' && todaySessions.length > 0 && (
                            <span className="ml-2 px-1.5 py-0.5 bg-white/20 rounded-full text-xs">
                                {todaySessions.length}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Sessions List */}
            <div className="space-y-4">
                {filteredSessions.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
                        <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">Nenhuma sessão encontrada</p>
                    </div>
                ) : (
                    filteredSessions.map((session) => (
                        <div
                            key={session.id}
                            className={`bg-white rounded-2xl p-6 shadow-sm border transition-all ${session.status === 'pendente' ? 'border-[#D4AF37]/30' : 'border-gray-100'
                                }`}
                        >
                            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                                {/* Main Info */}
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 rounded-full bg-[#4A2C6A]/10 flex items-center justify-center">
                                            <User className="w-5 h-5 text-[#4A2C6A]" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2">
                                                <p className="font-semibold text-gray-900">{session.clientName}</p>
                                                {session.isFirstTime && (
                                                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                                                        Primeira vez
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-500">{session.clientPhone}</p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusConfig[session.status].bg} ${statusConfig[session.status].color}`}>
                                            {statusConfig[session.status].label}
                                        </span>
                                    </div>

                                    {/* Service Info */}
                                    <div className="bg-[#4A2C6A]/5 rounded-xl p-4 mb-3">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <h3 className="font-semibold text-gray-900">{session.serviceName}</h3>
                                                <p className="text-sm text-[#4A2C6A]">{SPECIALTY_LABELS[session.serviceCategory]}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-lg text-[#4A2C6A]">{formatPrice(session.price)}</p>
                                                <p className="text-sm text-gray-500">{formatDuration(session.duration)}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Date/Time */}
                                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            {new Date(session.date + 'T12:00:00').toLocaleDateString('pt-BR', {
                                                weekday: 'short',
                                                day: 'numeric',
                                                month: 'short'
                                            })}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            {session.time} - {
                                                (() => {
                                                    const [h, m] = session.time.split(':').map(Number);
                                                    const endMinutes = h * 60 + m + session.duration;
                                                    const endH = Math.floor(endMinutes / 60);
                                                    const endM = endMinutes % 60;
                                                    return `${endH.toString().padStart(2, '0')}:${endM.toString().padStart(2, '0')}`;
                                                })()
                                            }
                                        </span>
                                    </div>

                                    {/* Notes */}
                                    {session.notes && (
                                        <div className="p-3 bg-gray-50 rounded-lg flex items-start gap-2">
                                            <AlertCircle className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                                            <p className="text-sm text-gray-600">{session.notes}</p>
                                        </div>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="flex lg:flex-col gap-2">
                                    {session.status === 'pendente' && (
                                        <>
                                            <button
                                                onClick={() => handleConfirm(session.id)}
                                                className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-[#45A049] hover:bg-[#3A8A3E] text-white rounded-xl font-medium transition-colors"
                                            >
                                                <Check className="w-4 h-4" />
                                                Confirmar
                                            </button>
                                            <button
                                                onClick={() => handleCancel(session.id)}
                                                className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                                            >
                                                <X className="w-4 h-4" />
                                                Recusar
                                            </button>
                                        </>
                                    )}

                                    {session.status === 'confirmada' && (
                                        <>
                                            <a
                                                href={`https://wa.me/55${session.clientPhone.replace(/\D/g, '')}?text=Olá! Confirmando nossa sessão de ${session.serviceName} para ${new Date(session.date + 'T12:00:00').toLocaleDateString('pt-BR')} às ${session.time}. Até lá! 🙏`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-[#25D366] hover:bg-[#20B858] text-white rounded-xl font-medium transition-colors"
                                            >
                                                <MessageCircle className="w-4 h-4" />
                                                WhatsApp
                                            </a>
                                            <button
                                                onClick={() => handleFinalize(session.id)}
                                                className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-[#4A2C6A] hover:bg-[#3A1C5A] text-white rounded-xl font-medium transition-colors"
                                            >
                                                <Check className="w-4 h-4" />
                                                Finalizar
                                            </button>
                                        </>
                                    )}

                                    {session.status === 'finalizada' && (
                                        <div className="text-center text-sm text-gray-500 py-2">
                                            ✓ Sessão concluída
                                        </div>
                                    )}

                                    {session.status === 'no_show' && (
                                        <div className="text-center text-sm text-orange-600 py-2">
                                            Cliente não compareceu
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Legend */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500 mb-3">Legenda de Status</p>
                <div className="flex flex-wrap gap-3">
                    {Object.entries(statusConfig).map(([key, config]) => (
                        <span key={key} className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs ${config.bg} ${config.color}`}>
                            {config.label}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
