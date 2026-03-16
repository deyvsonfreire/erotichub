'use client';

import Link from 'next/link';
import { Eye, MessageCircle, Heart, Star } from 'lucide-react';
import StatsCard from '@/components/dashboard/StatsCard';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar
} from 'recharts';

// Mock data
const viewsData = [
    { name: 'Seg', views: 120 },
    { name: 'Ter', views: 180 },
    { name: 'Qua', views: 150 },
    { name: 'Qui', views: 220 },
    { name: 'Sex', views: 280 },
    { name: 'Sáb', views: 350 },
    { name: 'Dom', views: 200 },
];

const clicksData = [
    { name: 'WhatsApp', value: 45 },
    { name: 'Favoritar', value: 28 },
    { name: 'Compartilhar', value: 12 },
];

const recentReviews = [
    { id: 1, rating: 5, title: 'Experiência incrível', author: 'Cliente Verificado', date: 'há 2 dias' },
    { id: 2, rating: 4, title: 'Muito boa', author: 'Cliente Verificado', date: 'há 5 dias' },
    { id: 3, rating: 5, title: 'Recomendo muito!', author: 'Cliente Verificado', date: 'há 1 semana' },
];

export default function PainelDashboard() {
    return (
        <div className="space-y-8">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-1">Visão geral do seu perfil nos últimos 7 dias</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                <StatsCard
                    title="Visualizações"
                    value="1.480"
                    change={12}
                    icon={Eye}
                    iconColor="text-[#4A2C6A]"
                    iconBg="bg-[#4A2C6A]/10"
                />
                <StatsCard
                    title="Cliques WhatsApp"
                    value="87"
                    change={8}
                    icon={MessageCircle}
                    iconColor="text-[#45A049]"
                    iconBg="bg-[#45A049]/10"
                />
                <StatsCard
                    title="Favoritos"
                    value="234"
                    change={-3}
                    icon={Heart}
                    iconColor="text-[#E25352]"
                    iconBg="bg-[#E25352]/10"
                />
                <StatsCard
                    title="Nota Média"
                    value="4.8"
                    change={2}
                    icon={Star}
                    iconColor="text-[#D4AF37]"
                    iconBg="bg-[#D4AF37]/10"
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Views Chart */}
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">Visualizações</h2>
                        <span className="text-sm text-gray-500">Últimos 7 dias</span>
                    </div>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={viewsData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                            <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#1A1A1B',
                                    border: 'none',
                                    borderRadius: '8px',
                                    color: '#fff'
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="views"
                                stroke="#E25352"
                                strokeWidth={3}
                                dot={{ fill: '#E25352', strokeWidth: 2 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Clicks Chart */}
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">Cliques por Ação</h2>
                        <span className="text-sm text-gray-500">Últimos 7 dias</span>
                    </div>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={clicksData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis type="number" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                            <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} stroke="#9CA3AF" width={80} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#1A1A1B',
                                    border: 'none',
                                    borderRadius: '8px',
                                    color: '#fff'
                                }}
                            />
                            <Bar dataKey="value" fill="#4A2C6A" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Reviews */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">Avaliações Recentes</h2>
                        <Link href="/painel/avaliacoes" className="text-sm text-[#E25352] hover:underline">
                            Ver todas
                        </Link>
                    </div>
                    <div className="space-y-4">
                        {recentReviews.map((review) => (
                            <div key={review.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < review.rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-300'
                                                }`}
                                        />
                                    ))}
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-gray-900">{review.title}</p>
                                    <p className="text-sm text-gray-500">{review.author} • {review.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Status do Perfil</h2>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-[#45A049]/10 rounded-xl">
                            <span className="text-sm font-medium text-gray-700">Status</span>
                            <span className="flex items-center gap-2 text-sm font-semibold text-[#45A049]">
                                <span className="w-2 h-2 bg-[#45A049] rounded-full animate-pulse" />
                                Online
                            </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <span className="text-sm font-medium text-gray-700">Plano</span>
                            <span className="text-sm font-semibold text-[#4A2C6A]">Prata</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <span className="text-sm font-medium text-gray-700">Verificação</span>
                            <span className="text-sm font-semibold text-[#45A049]">✓ Verificada</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <span className="text-sm font-medium text-gray-700">Fotos</span>
                            <span className="text-sm font-semibold text-gray-900">12 / 18</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <span className="text-sm font-medium text-gray-700">Renovação</span>
                            <span className="text-sm font-semibold text-gray-900">15 dias</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
