'use client';

import Link from 'next/link';
import { Heart, Clock, Calendar, Star, ArrowRight, Bell } from 'lucide-react';
import StatsCard from '@/components/dashboard/StatsCard';

// Mock data
const recentFavorites = [
    { id: '1', name: 'Brenda Marinho', city: 'Recife', online: true, slug: 'brenda-marinho' },
    { id: '2', name: 'Amanda Ferrari', city: 'Recife', online: false, slug: 'amanda-ferrari' },
    { id: '3', name: 'Julia Santana', city: 'Olinda', online: true, slug: 'julia-santana' },
];

const recentHistory = [
    { id: '1', name: 'Brenda Marinho', city: 'Recife', visitedAt: '2024-12-23', slug: 'brenda-marinho' },
    { id: '2', name: 'Carla Mendes', city: 'Recife', visitedAt: '2024-12-22', slug: 'carla-mendes' },
    { id: '3', name: 'Fernanda Lima', city: 'Recife', visitedAt: '2024-12-21', slug: 'fernanda-lima' },
];

const pendingBooking = {
    id: '1',
    profileName: 'Brenda Marinho',
    date: '2024-12-26',
    time: '20:00',
    status: 'confirmado',
};

export default function ClienteDashboard() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-1">Bem-vindo à sua área de cliente</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatsCard
                    title="Favoritas"
                    value="12"
                    icon={Heart}
                    iconColor="text-[#E25352]"
                    iconBg="bg-[#E25352]/10"
                />
                <StatsCard
                    title="Visitados"
                    value="47"
                    icon={Clock}
                    iconColor="text-[#4A2C6A]"
                    iconBg="bg-[#4A2C6A]/10"
                />
                <StatsCard
                    title="Agendamentos"
                    value="3"
                    icon={Calendar}
                    iconColor="text-[#45A049]"
                    iconBg="bg-[#45A049]/10"
                />
                <StatsCard
                    title="Avaliações"
                    value="8"
                    icon={Star}
                    iconColor="text-[#D4AF37]"
                    iconBg="bg-[#D4AF37]/10"
                />
            </div>

            {/* Main Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Favorites */}
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-gray-900">Favoritas</h2>
                        <Link href="/cliente/favoritos" className="text-sm text-[#E25352] hover:underline flex items-center gap-1">
                            Ver todas <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="space-y-3">
                        {recentFavorites.map((fav) => (
                            <Link
                                key={fav.id}
                                href={`/perfil/${fav.slug}`}
                                className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                            >
                                <div>
                                    <p className="font-medium text-gray-900">{fav.name}</p>
                                    <p className="text-sm text-gray-500">{fav.city}</p>
                                </div>
                                {fav.online && (
                                    <span className="flex items-center gap-1 text-xs text-[#45A049] bg-[#45A049]/10 px-2 py-1 rounded-full">
                                        <span className="w-2 h-2 bg-[#45A049] rounded-full animate-pulse" />
                                        Online
                                    </span>
                                )}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* History */}
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-gray-900">Histórico</h2>
                        <Link href="/cliente/historico" className="text-sm text-[#E25352] hover:underline flex items-center gap-1">
                            Ver tudo <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="space-y-3">
                        {recentHistory.map((item) => (
                            <Link
                                key={item.id}
                                href={`/perfil/${item.slug}`}
                                className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                            >
                                <div>
                                    <p className="font-medium text-gray-900">{item.name}</p>
                                    <p className="text-sm text-gray-500">{item.city}</p>
                                </div>
                                <span className="text-xs text-gray-400">
                                    {new Date(item.visitedAt).toLocaleDateString('pt-BR')}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Next Booking */}
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-gray-900">Próximo Agendamento</h2>
                    </div>

                    {pendingBooking ? (
                        <div className="p-4 bg-[#45A049]/10 rounded-xl border border-[#45A049]/30">
                            <div className="flex items-center gap-2 mb-3">
                                <Calendar className="w-5 h-5 text-[#45A049]" />
                                <span className="text-xs text-[#45A049] uppercase font-semibold">
                                    {pendingBooking.status}
                                </span>
                            </div>
                            <p className="font-semibold text-gray-900 mb-1">{pendingBooking.profileName}</p>
                            <p className="text-gray-600">
                                {new Date(pendingBooking.date).toLocaleDateString('pt-BR', {
                                    weekday: 'long',
                                    day: 'numeric',
                                    month: 'long'
                                })}
                            </p>
                            <p className="text-gray-600">às {pendingBooking.time}</p>

                            <Link
                                href="/cliente/agendamentos"
                                className="mt-4 block text-center py-2 border border-[#45A049] text-[#45A049] rounded-lg text-sm font-medium hover:bg-[#45A049]/10 transition-colors"
                            >
                                Ver detalhes
                            </Link>
                        </div>
                    ) : (
                        <div className="text-center py-8 text-gray-500">
                            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                            <p>Nenhum agendamento pendente</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
                <div className="flex items-center gap-2 mb-4">
                    <Bell className="w-5 h-5 text-[#E25352]" />
                    <h2 className="text-lg font-semibold text-gray-900">Alertas</h2>
                </div>

                <div className="p-4 bg-[#E25352]/10 rounded-xl">
                    <p className="text-gray-900">
                        <span className="font-semibold">Julia Santana</span> está online agora!
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                        Uma das suas favoritas acabou de ficar disponível.
                    </p>
                    <Link
                        href="/perfil/julia-santana"
                        className="inline-block mt-3 text-sm text-[#E25352] font-medium hover:underline"
                    >
                        Ver perfil →
                    </Link>
                </div>
            </div>
        </div>
    );
}
