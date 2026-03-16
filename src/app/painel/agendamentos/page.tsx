'use client';

import { useState } from 'react';
import { Check, X, Clock, Calendar, MessageCircle, User } from 'lucide-react';

type BookingStatus = 'pendente' | 'confirmado' | 'recusado' | 'finalizado';

// Mock data
const mockBookings = [
    {
        id: '1',
        clientName: 'Cliente Anônimo',
        date: '2024-12-24',
        time: '15:00',
        duration: '1 hora',
        status: 'pendente' as BookingStatus,
        message: 'Olá, gostaria de agendar um encontro para o dia 24. Estou hospedado no hotel X.',
        createdAt: '2024-12-23T10:00:00',
    },
    {
        id: '2',
        clientName: 'Cliente Verificado',
        date: '2024-12-26',
        time: '20:00',
        duration: '2 horas',
        status: 'pendente' as BookingStatus,
        message: 'Disponível para o jantar de Natal?',
        createdAt: '2024-12-22T15:30:00',
    },
    {
        id: '3',
        clientName: 'Cliente Premium',
        date: '2024-12-20',
        time: '19:00',
        duration: 'Pernoite',
        status: 'confirmado' as BookingStatus,
        message: 'Confirmado conforme combinamos.',
        createdAt: '2024-12-19T08:00:00',
    },
    {
        id: '4',
        clientName: 'Cliente Anônimo',
        date: '2024-12-15',
        time: '14:00',
        duration: '1 hora',
        status: 'finalizado' as BookingStatus,
        message: 'Encontro realizado.',
        createdAt: '2024-12-14T12:00:00',
    },
];

const statusConfig = {
    pendente: { label: 'Pendente', color: 'bg-[#D4AF37] text-white' },
    confirmado: { label: 'Confirmado', color: 'bg-[#45A049] text-white' },
    recusado: { label: 'Recusado', color: 'bg-[#E25352] text-white' },
    finalizado: { label: 'Finalizado', color: 'bg-gray-500 text-white' },
};

export default function AgendamentosPage() {
    const [bookings, setBookings] = useState(mockBookings);
    const [filter, setFilter] = useState<BookingStatus | 'todos'>('todos');

    const filteredBookings = filter === 'todos'
        ? bookings
        : bookings.filter(b => b.status === filter);

    const pendingCount = bookings.filter(b => b.status === 'pendente').length;

    const handleConfirm = (id: string) => {
        setBookings(prev => prev.map(b =>
            b.id === id ? { ...b, status: 'confirmado' as BookingStatus } : b
        ));
    };

    const handleReject = (id: string) => {
        setBookings(prev => prev.map(b =>
            b.id === id ? { ...b, status: 'recusado' as BookingStatus } : b
        ));
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Solicitações de Agendamento</h1>
                <p className="text-gray-600 mt-1">Gerencie suas solicitações de encontro</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-card">
                    <p className="text-sm text-gray-500">Pendentes</p>
                    <p className="text-2xl font-bold text-[#D4AF37]">{pendingCount}</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-card">
                    <p className="text-sm text-gray-500">Confirmados</p>
                    <p className="text-2xl font-bold text-[#45A049]">
                        {bookings.filter(b => b.status === 'confirmado').length}
                    </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-card">
                    <p className="text-sm text-gray-500">Finalizados</p>
                    <p className="text-2xl font-bold text-gray-600">
                        {bookings.filter(b => b.status === 'finalizado').length}
                    </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-card">
                    <p className="text-sm text-gray-500">Total do Mês</p>
                    <p className="text-2xl font-bold text-gray-900">{bookings.length}</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-2">
                {(['todos', 'pendente', 'confirmado', 'finalizado', 'recusado'] as const).map(status => (
                    <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === status
                                ? 'bg-[#E25352] text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {status === 'todos' ? 'Todos' : statusConfig[status].label}
                        {status === 'pendente' && pendingCount > 0 && (
                            <span className="ml-2 px-1.5 py-0.5 bg-white/20 rounded-full text-xs">
                                {pendingCount}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Bookings List */}
            <div className="space-y-4">
                {filteredBookings.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-2xl shadow-card">
                        <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">Nenhuma solicitação encontrada</p>
                    </div>
                ) : (
                    filteredBookings.map((booking) => (
                        <div key={booking.id} className="bg-white rounded-2xl p-6 shadow-card">
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                                {/* Info */}
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                                            <User className="w-5 h-5 text-gray-500" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">{booking.clientName}</p>
                                            <p className="text-sm text-gray-500">
                                                Solicitado em {new Date(booking.createdAt).toLocaleDateString('pt-BR')}
                                            </p>
                                        </div>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig[booking.status].color}`}>
                                            {statusConfig[booking.status].label}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            {new Date(booking.date).toLocaleDateString('pt-BR')}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            {booking.time}
                                        </span>
                                        <span className="font-medium text-gray-900">{booking.duration}</span>
                                    </div>

                                    {booking.message && (
                                        <div className="p-3 bg-gray-50 rounded-lg">
                                            <p className="text-sm text-gray-700">&ldquo;{booking.message}&rdquo;</p>
                                        </div>
                                    )}
                                </div>

                                {/* Actions */}
                                {booking.status === 'pendente' && (
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleReject(booking.id)}
                                            className="flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                                        >
                                            <X className="w-4 h-4" />
                                            Recusar
                                        </button>
                                        <button
                                            onClick={() => handleConfirm(booking.id)}
                                            className="flex items-center gap-2 px-4 py-2 bg-[#45A049] hover:bg-[#3A8A3E] text-white rounded-xl font-medium transition-colors"
                                        >
                                            <Check className="w-4 h-4" />
                                            Confirmar
                                        </button>
                                    </div>
                                )}

                                {booking.status === 'confirmado' && (
                                    <a
                                        href={`https://wa.me/5581999999999?text=Olá! Sobre nosso agendamento em ${new Date(booking.date).toLocaleDateString('pt-BR')}...`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 bg-[#25D366] hover:bg-[#20B858] text-white rounded-xl font-medium transition-colors"
                                    >
                                        <MessageCircle className="w-4 h-4" />
                                        WhatsApp
                                    </a>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
