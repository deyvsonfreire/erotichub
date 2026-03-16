'use client';

import { Users, UserCheck, DollarSign, TrendingUp, Eye, MessageCircle, Star, Crown } from 'lucide-react';
import StatsCard from '@/components/dashboard/StatsCard';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar
} from 'recharts';

// Mock data
const revenueData = [
    { month: 'Jul', mrr: 45000 },
    { month: 'Ago', mrr: 52000 },
    { month: 'Set', mrr: 58000 },
    { month: 'Out', mrr: 71000 },
    { month: 'Nov', mrr: 85000 },
    { month: 'Dez', mrr: 98000 },
];

const plansData = [
    { name: 'Free', value: 450 },
    { name: 'Bronze', value: 120 },
    { name: 'Prata', value: 85 },
    { name: 'Ouro', value: 42 },
    { name: 'Diamante', value: 18 },
];

const recentActivities = [
    { id: 1, type: 'new_profile', message: 'Nova profissional cadastrada', time: 'há 5 min' },
    { id: 2, type: 'verification', message: 'Verificação pendente', time: 'há 15 min' },
    { id: 3, type: 'report', message: 'Nova denúncia recebida', time: 'há 30 min' },
    { id: 4, type: 'upgrade', message: 'Upgrade para plano Ouro', time: 'há 1 hora' },
    { id: 5, type: 'review', message: 'Nova avaliação moderada', time: 'há 2 horas' },
];

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Administrativo</h1>
                <p className="text-gray-600 mt-1">Visão geral da plataforma</p>
            </div>

            {/* Top Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                <StatsCard
                    title="Total Profissionais"
                    value="715"
                    change={12}
                    icon={UserCheck}
                    iconColor="text-[#E25352]"
                    iconBg="bg-[#E25352]/10"
                />
                <StatsCard
                    title="Usuários Ativos"
                    value="4.2k"
                    change={8}
                    icon={Users}
                    iconColor="text-[#4A2C6A]"
                    iconBg="bg-[#4A2C6A]/10"
                />
                <StatsCard
                    title="MRR"
                    value="R$ 98k"
                    change={15}
                    icon={DollarSign}
                    iconColor="text-[#45A049]"
                    iconBg="bg-[#45A049]/10"
                />
                <StatsCard
                    title="Avaliações Hoje"
                    value="47"
                    change={-3}
                    icon={Star}
                    iconColor="text-[#D4AF37]"
                    iconBg="bg-[#D4AF37]/10"
                />
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* MRR Chart */}
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">Evolução MRR</h2>
                        <span className="text-sm text-gray-500">Últimos 6 meses</span>
                    </div>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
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
                                dataKey="mrr"
                                stroke="#45A049"
                                strokeWidth={3}
                                dot={{ fill: '#45A049', strokeWidth: 2 }}
                                name="MRR (R$)"
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Plans Distribution */}
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">Distribuição por Plano</h2>
                        <Crown className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={plansData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis type="number" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                            <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} stroke="#9CA3AF" width={70} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#1A1A1B',
                                    border: 'none',
                                    borderRadius: '8px',
                                    color: '#fff'
                                }}
                            />
                            <Bar dataKey="value" fill="#4A2C6A" radius={[0, 4, 4, 0]} name="Profissionais" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Quick Stats */}
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Hoje</h2>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <div className="flex items-center gap-3">
                                <Eye className="w-5 h-5 text-[#4A2C6A]" />
                                <span className="text-gray-700">Visualizações</span>
                            </div>
                            <span className="font-semibold text-gray-900">24.5k</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <div className="flex items-center gap-3">
                                <MessageCircle className="w-5 h-5 text-[#45A049]" />
                                <span className="text-gray-700">Cliques WhatsApp</span>
                            </div>
                            <span className="font-semibold text-gray-900">1.2k</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <div className="flex items-center gap-3">
                                <UserCheck className="w-5 h-5 text-[#E25352]" />
                                <span className="text-gray-700">Novos cadastros</span>
                            </div>
                            <span className="font-semibold text-gray-900">18</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <div className="flex items-center gap-3">
                                <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
                                <span className="text-gray-700">Taxa conversão</span>
                            </div>
                            <span className="font-semibold text-[#45A049]">4.8%</span>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-card">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Atividade Recente</h2>
                    <div className="space-y-4">
                        {recentActivities.map((activity) => (
                            <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className={`w-2 h-2 rounded-full ${activity.type === 'report' ? 'bg-[#E25352]' :
                                            activity.type === 'verification' ? 'bg-[#D4AF37]' :
                                                activity.type === 'upgrade' ? 'bg-[#45A049]' :
                                                    'bg-[#4A2C6A]'
                                        }`} />
                                    <span className="text-gray-700">{activity.message}</span>
                                </div>
                                <span className="text-sm text-gray-400">{activity.time}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Alerts */}
            <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center text-white font-bold">
                            3
                        </div>
                        <span className="font-semibold text-gray-900">Verificações Pendentes</span>
                    </div>
                    <p className="text-sm text-gray-600">Documentos aguardando análise</p>
                </div>
                <div className="p-4 bg-[#E25352]/10 border border-[#E25352]/30 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#E25352] flex items-center justify-center text-white font-bold">
                            2
                        </div>
                        <span className="font-semibold text-gray-900">Denúncias Abertas</span>
                    </div>
                    <p className="text-sm text-gray-600">Perfis denunciados para análise</p>
                </div>
                <div className="p-4 bg-[#45A049]/10 border border-[#45A049]/30 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#45A049] flex items-center justify-center text-white font-bold">
                            5
                        </div>
                        <span className="font-semibold text-gray-900">Novos Cadastros</span>
                    </div>
                    <p className="text-sm text-gray-600">Aguardando primeira verificação</p>
                </div>
            </div>
        </div>
    );
}
