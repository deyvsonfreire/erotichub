'use client';

import { useState } from 'react';
import { Calendar, Clock, MapPin, MessageCircle, Star, X } from 'lucide-react';

type BookingStatus = 'pendente' | 'confirmado' | 'finalizado' | 'cancelado';

const mockBookings = [
    {
        id: '1',
        profileName: 'Brenda Marinho',
        profileSlug: 'brenda-marinho',
        date: '2024-12-26',
        time: '20:00',
        duration: '2 horas',
        status: 'confirmado' as BookingStatus,
        location: 'Hotel XYZ',
        price: 600,
        message: 'Encontro confirmado. Até lá!',
    },
    {
        id: '2',
        profileName: 'Amanda Ferrari',
        profileSlug: 'amanda-ferrari',
        date: '2024-12-28',
        time: '15:00',
        duration: '1 hora',
        status: 'pendente' as BookingStatus,
        location: 'A definir',
        price: 250,
        message: 'Aguardando confirmação...',
    },
    {
        id: '3',
        profileName: 'Julia Santana',
        profileSlug: 'julia-santana',
        date: '2024-12-15',
        time: '19:00',
        duration: 'Pernoite',
        status: 'finalizado' as BookingStatus,
        location: 'Hotel ABC',
        price: 1500,
        message: 'Encontro realizado com sucesso.',
        canReview: true,
    },
];

const statusConfig = {
    pendente: { label: 'Aguardando', color: 'bg-[#D4AF37] text-white' },
    confirmado: { label: 'Confirmado', color: 'bg-[#45A049] text-white' },
    finalizado: { label: 'Finalizado', color: 'bg-gray-500 text-white' },
    cancelado: { label: 'Cancelado', color: 'bg-[#E25352] text-white' },
};

export default function ClienteAgendamentosPage() {
    const [bookings, setBookings] = useState(mockBookings);
    const [filter, setFilter] = useState<BookingStatus | 'todos'>('todos');

    const filteredBookings = filter === 'todos'
        ? bookings
        : bookings.filter(b => b.status === filter);

    const cancelBooking = (id: string) => {
        setBookings(prev => prev.map(b =>
            b.id === id ? { ...b, status: 'cancelado' as BookingStatus } : b
        ));
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Meus Agendamentos</h1>
                <p className="text-gray-600 mt-1">Gerencie seus encontros</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-card">
                    <p className="text-sm text-gray-500">Pendentes</p>
                    <p className="text-2xl font-bold text-[#D4AF37]">
                        {bookings.filter(b => b.status === 'pendente').length}
                    </p>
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
                    <p className="text-sm text-gray-500">Total</p>
                    <p className="text-2xl font-bold text-gray-900">{bookings.length}</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-2">
                {(['todos', 'pendente', 'confirmado', 'finalizado'] as const).map(status => (
                    <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === status
                                ? 'bg-[#E25352] text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {status === 'todos' ? 'Todos' : statusConfig[status].label}
                    </button>
                ))}
            </div>

            {/* Bookings List */}
            <div className="space-y-4">
                {filteredBookings.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-2xl shadow-card">
                        <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">Nenhum agendamento encontrado</p>
                    </div>
                ) : (
                    filteredBookings.map((booking) => (
                        <div key={booking.id} className="bg-white rounded-2xl p-6 shadow-card">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-3">
                                        <h3 className="font-semibold text-gray-900 text-lg">{booking.profileName}</h3>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig[booking.status].color}`}>
                                            {statusConfig[booking.status].label}
                                        </span>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-3 text-sm text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-gray-400" />
                                            {new Date(booking.date).toLocaleDateString('pt-BR', {
                                                weekday: 'long',
                                                day: 'numeric',
                                                month: 'long'
                                            })}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-gray-400" />
                                            {booking.time} • {booking.duration}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-gray-400" />
                                            {booking.location}
                                        </div>
                                        <div className="font-semibold text-gray-900">
                                            R$ {booking.price}
                                        </div>
                                    </div>

                                    {booking.message && (
                                        <p className="mt-3 text-sm text-gray-500 italic">&ldquo;{booking.message}&rdquo;</p>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="flex flex-wrap gap-2">
                                    {booking.status === 'confirmado' && (
                                        <>
                                            <a
                                                href={`https://wa.me/5581999999999`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 px-4 py-2 bg-[#25D366] hover:bg-[#20B858] text-white rounded-lg text-sm font-medium transition-colors"
                                            >
                                                <MessageCircle className="w-4 h-4" />
                                                WhatsApp
                                            </a>
                                            <button
                                                onClick={() => cancelBooking(booking.id)}
                                                className="flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm hover:bg-gray-50 transition-colors"
                                            >
                                                <X className="w-4 h-4" />
                                                Cancelar
                                            </button>
                                        </>
                                    )}

                                    {booking.status === 'pendente' && (
                                        <button
                                            onClick={() => cancelBooking(booking.id)}
                                            className="flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm hover:bg-gray-50 transition-colors"
                                        >
                                            <X className="w-4 h-4" />
                                            Cancelar
                                        </button>
                                    )}

                                    {booking.status === 'finalizado' && (booking as { canReview?: boolean }).canReview && (
                                        <button className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37] hover:bg-[#C4A030] text-white rounded-lg text-sm font-medium transition-colors">
                                            <Star className="w-4 h-4" />
                                            Avaliar
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
