'use client';

import { DollarSign, TrendingUp, ArrowUpRight, Download, Users, Crown } from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';

const revenueData = [
    { month: 'Jul', mrr: 45000, taxa: 2700 },
    { month: 'Ago', mrr: 52000, taxa: 3120 },
    { month: 'Set', mrr: 58000, taxa: 3480 },
    { month: 'Out', mrr: 71000, taxa: 4260 },
    { month: 'Nov', mrr: 85000, taxa: 5100 },
    { month: 'Dez', mrr: 98000, taxa: 5880 },
];

const plansRevenue = [
    { name: 'Free', value: 0, users: 450, color: '#9CA3AF' },
    { name: 'Bronze', value: 11880, users: 120, color: '#D97706' },
    { name: 'Prata', value: 16915, users: 85, color: '#64748B' },
    { name: 'Ouro', value: 14658, users: 42, color: '#D4AF37' },
    { name: 'Diamante', value: 8982, users: 18, color: '#4A2C6A' },
];

const transactions = [
    { id: '1', type: 'assinatura', profile: 'Brenda Marinho', amount: 199, plan: 'Prata', date: '2024-12-23' },
    { id: '2', type: 'assinatura', profile: 'Julia Santana', amount: 349, plan: 'Ouro', date: '2024-12-23' },
    { id: '3', type: 'taxa', profile: 'Amanda Ferrari', amount: 18, desc: '6% de R$300', date: '2024-12-22' },
    { id: '4', type: 'assinatura', profile: 'Carla Mendes', amount: 99, plan: 'Bronze', date: '2024-12-22' },
    { id: '5', type: 'upgrade', profile: 'Fernanda Lima', amount: 150, desc: 'Prata → Ouro', date: '2024-12-21' },
];

export default function AdminFinanceiroPage() {
    const totalMRR = 98000;
    const totalTaxas = 5880;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Financeiro</h1>
                    <p className="text-gray-600 mt-1">Receita e transações da plataforma</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors">
                    <Download className="w-4 h-4" />
                    Exportar Relatório
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-[#45A049] to-[#2D7A32] rounded-2xl p-6 text-white">
                    <div className="flex items-center gap-3 mb-2">
                        <DollarSign className="w-6 h-6" />
                        <span className="text-white/80">MRR</span>
                    </div>
                    <p className="text-3xl font-bold">R$ {totalMRR.toLocaleString()}</p>
                    <div className="flex items-center gap-1 mt-2 text-sm text-white/80">
                        <ArrowUpRight className="w-4 h-4" />
                        +15% vs mês anterior
                    </div>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center gap-3 mb-2">
                        <TrendingUp className="w-6 h-6 text-[#4A2C6A]" />
                        <span className="text-gray-500">Taxas</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">R$ {totalTaxas.toLocaleString()}</p>
                    <p className="text-sm text-gray-500 mt-2">6% média</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center gap-3 mb-2">
                        <Users className="w-6 h-6 text-[#E25352]" />
                        <span className="text-gray-500">Assinantes</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">265</p>
                    <p className="text-sm text-gray-500 mt-2">Planos pagos</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center gap-3 mb-2">
                        <Crown className="w-6 h-6 text-[#D4AF37]" />
                        <span className="text-gray-500">Ticket Médio</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">R$ 198</p>
                    <p className="text-sm text-gray-500 mt-2">Por assinante</p>
                </div>
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Evolução MRR</h2>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={revenueData}>
                            <defs>
                                <linearGradient id="colorMrr" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#45A049" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#45A049" stopOpacity={0} />
                                </linearGradient>
                            </defs>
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
                            <Area type="monotone" dataKey="mrr" stroke="#45A049" strokeWidth={2} fill="url(#colorMrr)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Receita por Plano</h2>
                    <div className="flex items-center gap-6">
                        <ResponsiveContainer width="50%" height={200}>
                            <PieChart>
                                <Pie
                                    data={plansRevenue.filter(p => p.value > 0)}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={80}
                                    dataKey="value"
                                >
                                    {plansRevenue.filter(p => p.value > 0).map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex-1 space-y-2">
                            {plansRevenue.filter(p => p.value > 0).map((plan) => (
                                <div key={plan.name} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: plan.color }} />
                                        <span className="text-sm text-gray-700">{plan.name}</span>
                                    </div>
                                    <span className="text-sm font-semibold text-gray-900">
                                        R$ {plan.value.toLocaleString()}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Transactions */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Últimas Transações</h2>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="text-left pb-3 text-sm font-semibold text-gray-600">Profissional</th>
                                <th className="text-left pb-3 text-sm font-semibold text-gray-600">Tipo</th>
                                <th className="text-left pb-3 text-sm font-semibold text-gray-600">Detalhes</th>
                                <th className="text-left pb-3 text-sm font-semibold text-gray-600">Data</th>
                                <th className="text-right pb-3 text-sm font-semibold text-gray-600">Valor</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {transactions.map((t) => (
                                <tr key={t.id}>
                                    <td className="py-3 font-medium text-gray-900">{t.profile}</td>
                                    <td className="py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${t.type === 'assinatura' ? 'bg-[#45A049]/10 text-[#45A049]' :
                                                t.type === 'taxa' ? 'bg-[#4A2C6A]/10 text-[#4A2C6A]' :
                                                    'bg-[#D4AF37]/10 text-[#D4AF37]'
                                            }`}>
                                            {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
                                        </span>
                                    </td>
                                    <td className="py-3 text-gray-600">{t.plan || t.desc}</td>
                                    <td className="py-3 text-gray-500">{new Date(t.date).toLocaleDateString('pt-BR')}</td>
                                    <td className="py-3 text-right font-semibold text-[#45A049]">+R$ {t.amount}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
