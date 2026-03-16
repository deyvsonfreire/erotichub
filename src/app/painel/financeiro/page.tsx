'use client';

import { DollarSign, TrendingUp, ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { useState } from 'react';
import {
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area
} from 'recharts';

// Mock data
const revenueData = [
    { month: 'Jul', receita: 4500, taxa: 270 },
    { month: 'Ago', receita: 5200, taxa: 312 },
    { month: 'Set', receita: 4800, taxa: 288 },
    { month: 'Out', receita: 6100, taxa: 366 },
    { month: 'Nov', receita: 7300, taxa: 438 },
    { month: 'Dez', receita: 8500, taxa: 510 },
];

const transactions = [
    { id: '1', type: 'receita', description: 'Agendamento via Hub', amount: 300, date: '2024-12-22' },
    { id: '2', type: 'taxa', description: 'Taxa Eros Hub (6%)', amount: -18, date: '2024-12-22' },
    { id: '3', type: 'receita', description: 'Agendamento via Hub', amount: 500, date: '2024-12-20' },
    { id: '4', type: 'taxa', description: 'Taxa Eros Hub (6%)', amount: -30, date: '2024-12-20' },
    { id: '5', type: 'plano', description: 'Assinatura Plano Prata', amount: -199, date: '2024-12-01' },
];

export default function FinanceiroPage() {
    const [period, setPeriod] = useState('6m');

    const totalReceita = revenueData.reduce((acc, d) => acc + d.receita, 0);
    const totalTaxa = revenueData.reduce((acc, d) => acc + d.taxa, 0);
    const saldoLiquido = totalReceita - totalTaxa;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Financeiro</h1>
                    <p className="text-gray-600 mt-1">Acompanhe seus ganhos e taxas</p>
                </div>
                <div className="flex gap-2">
                    <select
                        value={period}
                        onChange={(e) => setPeriod(e.target.value)}
                        className="h-10 px-4 rounded-xl border border-gray-200 text-sm focus:border-[#E25352] outline-none"
                    >
                        <option value="1m">Último mês</option>
                        <option value="3m">Últimos 3 meses</option>
                        <option value="6m">Últimos 6 meses</option>
                        <option value="1y">Último ano</option>
                    </select>
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors">
                        <Download className="w-4 h-4" />
                        Exportar
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-[#45A049]/10 flex items-center justify-center">
                            <TrendingUp className="w-6 h-6 text-[#45A049]" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Receita Total</p>
                            <p className="text-2xl font-bold text-gray-900">
                                R$ {totalReceita.toLocaleString('pt-BR')}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-[#45A049]">
                        <ArrowUpRight className="w-4 h-4" />
                        +16% vs período anterior
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-[#E25352]/10 flex items-center justify-center">
                            <ArrowDownRight className="w-6 h-6 text-[#E25352]" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Taxas Pagas</p>
                            <p className="text-2xl font-bold text-gray-900">
                                R$ {totalTaxa.toLocaleString('pt-BR')}
                            </p>
                        </div>
                    </div>
                    <div className="text-sm text-gray-500">
                        Taxa média: 6% (Plano Prata)
                    </div>
                </div>

                <div className="bg-gradient-to-br from-[#4A2C6A] to-[#E25352] rounded-2xl p-6 text-white">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                            <DollarSign className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <p className="text-sm text-white/70">Saldo Líquido</p>
                            <p className="text-2xl font-bold">
                                R$ {saldoLiquido.toLocaleString('pt-BR')}
                            </p>
                        </div>
                    </div>
                    <div className="text-sm text-white/70">
                        Após taxas descontadas
                    </div>
                </div>
            </div>

            {/* Chart */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Evolução Mensal</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={revenueData}>
                        <defs>
                            <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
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
                        <Area
                            type="monotone"
                            dataKey="receita"
                            stroke="#45A049"
                            strokeWidth={2}
                            fill="url(#colorReceita)"
                            name="Receita"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Transactions */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-gray-900">Últimas Transações</h2>
                    <button className="text-sm text-[#E25352] hover:underline">
                        Ver todas
                    </button>
                </div>

                <div className="divide-y divide-gray-100">
                    {transactions.map((t) => (
                        <div key={t.id} className="flex items-center justify-between py-4">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${t.type === 'receita'
                                    ? 'bg-[#45A049]/10'
                                    : t.type === 'taxa'
                                        ? 'bg-[#E25352]/10'
                                        : 'bg-[#4A2C6A]/10'
                                    }`}>
                                    {t.type === 'receita' ? (
                                        <ArrowUpRight className="w-5 h-5 text-[#45A049]" />
                                    ) : (
                                        <ArrowDownRight className={`w-5 h-5 ${t.type === 'taxa' ? 'text-[#E25352]' : 'text-[#4A2C6A]'
                                            }`} />
                                    )}
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">{t.description}</p>
                                    <p className="text-sm text-gray-500">
                                        {new Date(t.date).toLocaleDateString('pt-BR')}
                                    </p>
                                </div>
                            </div>
                            <span className={`font-semibold ${t.amount > 0 ? 'text-[#45A049]' : 'text-gray-900'
                                }`}>
                                {t.amount > 0 ? '+' : ''}R$ {Math.abs(t.amount)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
