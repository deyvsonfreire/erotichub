'use client';

import { useState } from 'react';
import { Crown, Edit, Plus, Save } from 'lucide-react';

const initialPlans = [
    { id: '1', name: 'Free', price: 0, photos: 6, videos: 0, highlight: 'Nenhum', fee: 10, active: true },
    { id: '2', name: 'Bronze', price: 99, photos: 12, videos: 0, highlight: 'Básico', fee: 8, active: true },
    { id: '3', name: 'Prata', price: 199, photos: 18, videos: 3, highlight: 'Regional', fee: 6, active: true },
    { id: '4', name: 'Ouro', price: 349, photos: 24, videos: 6, highlight: 'Nacional', fee: 4, active: true },
    { id: '5', name: 'Diamante', price: 499, photos: 999, videos: 999, highlight: 'Máximo', fee: 0, active: true },
];

export default function AdminPlanosPage() {
    const [plans, setPlans] = useState(initialPlans);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editData, setEditData] = useState<typeof initialPlans[0] | null>(null);

    const startEdit = (plan: typeof initialPlans[0]) => {
        setEditingId(plan.id);
        setEditData({ ...plan });
    };

    const saveEdit = () => {
        if (editData) {
            setPlans(prev => prev.map(p => p.id === editData.id ? editData : p));
        }
        setEditingId(null);
        setEditData(null);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditData(null);
    };

    const toggleActive = (id: string) => {
        setPlans(prev => prev.map(p =>
            p.id === id ? { ...p, active: !p.active } : p
        ));
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Gerenciar Planos</h1>
                    <p className="text-gray-600 mt-1">Configure os planos de assinatura</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-medium transition-colors">
                    <Plus className="w-4 h-4" />
                    Novo Plano
                </button>
            </div>

            {/* Plans Table */}
            <div className="bg-white rounded-2xl shadow-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Plano</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Preço</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Fotos</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Vídeos</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Destaque</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Taxa</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                                <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {plans.map((plan) => (
                                <tr key={plan.id} className={!plan.active ? 'opacity-50' : ''}>
                                    {editingId === plan.id && editData ? (
                                        <>
                                            <td className="px-6 py-4">
                                                <input
                                                    type="text"
                                                    value={editData.name}
                                                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                                                    className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#E25352] outline-none"
                                                />
                                            </td>
                                            <td className="px-6 py-4">
                                                <input
                                                    type="number"
                                                    value={editData.price}
                                                    onChange={(e) => setEditData({ ...editData, price: parseInt(e.target.value) })}
                                                    className="w-20 h-10 px-3 rounded-lg border border-gray-200 focus:border-[#E25352] outline-none"
                                                />
                                            </td>
                                            <td className="px-6 py-4">
                                                <input
                                                    type="number"
                                                    value={editData.photos}
                                                    onChange={(e) => setEditData({ ...editData, photos: parseInt(e.target.value) })}
                                                    className="w-16 h-10 px-3 rounded-lg border border-gray-200 focus:border-[#E25352] outline-none"
                                                />
                                            </td>
                                            <td className="px-6 py-4">
                                                <input
                                                    type="number"
                                                    value={editData.videos}
                                                    onChange={(e) => setEditData({ ...editData, videos: parseInt(e.target.value) })}
                                                    className="w-16 h-10 px-3 rounded-lg border border-gray-200 focus:border-[#E25352] outline-none"
                                                />
                                            </td>
                                            <td className="px-6 py-4">
                                                <input
                                                    type="text"
                                                    value={editData.highlight}
                                                    onChange={(e) => setEditData({ ...editData, highlight: e.target.value })}
                                                    className="w-24 h-10 px-3 rounded-lg border border-gray-200 focus:border-[#E25352] outline-none"
                                                />
                                            </td>
                                            <td className="px-6 py-4">
                                                <input
                                                    type="number"
                                                    value={editData.fee}
                                                    onChange={(e) => setEditData({ ...editData, fee: parseInt(e.target.value) })}
                                                    className="w-16 h-10 px-3 rounded-lg border border-gray-200 focus:border-[#E25352] outline-none"
                                                />
                                            </td>
                                            <td className="px-6 py-4">-</td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <button onClick={cancelEdit} className="p-2 text-gray-400 hover:text-gray-600">
                                                        ✕
                                                    </button>
                                                    <button onClick={saveEdit} className="p-2 text-[#45A049] hover:text-[#3A8A3E]">
                                                        <Save className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </>
                                    ) : (
                                        <>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <Crown className={`w-5 h-5 ${plan.name === 'Diamante' ? 'text-[#4A2C6A]' :
                                                            plan.name === 'Ouro' ? 'text-[#D4AF37]' :
                                                                plan.name === 'Prata' ? 'text-slate-500' :
                                                                    plan.name === 'Bronze' ? 'text-amber-600' :
                                                                        'text-gray-400'
                                                        }`} />
                                                    <span className="font-semibold text-gray-900">{plan.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-semibold text-gray-900">
                                                {plan.price === 0 ? 'Grátis' : `R$ ${plan.price}`}
                                            </td>
                                            <td className="px-6 py-4 text-gray-700">
                                                {plan.photos === 999 ? '∞' : plan.photos}
                                            </td>
                                            <td className="px-6 py-4 text-gray-700">
                                                {plan.videos === 999 ? '∞' : plan.videos}
                                            </td>
                                            <td className="px-6 py-4 text-gray-700">{plan.highlight}</td>
                                            <td className="px-6 py-4 text-gray-700">{plan.fee}%</td>
                                            <td className="px-6 py-4">
                                                <button
                                                    onClick={() => toggleActive(plan.id)}
                                                    className={`px-2 py-1 rounded-full text-xs font-medium ${plan.active
                                                            ? 'bg-[#45A049]/10 text-[#45A049]'
                                                            : 'bg-gray-100 text-gray-500'
                                                        }`}
                                                >
                                                    {plan.active ? 'Ativo' : 'Inativo'}
                                                </button>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={() => startEdit(plan)}
                                                        className="p-2 text-gray-400 hover:text-[#4A2C6A] transition-colors"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
