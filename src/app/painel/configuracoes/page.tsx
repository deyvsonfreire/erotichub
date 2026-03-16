'use client';

import { useState } from 'react';
import { Save, User, Bell, Lock, Shield, Trash2, LogOut } from 'lucide-react';

export default function ConfiguracoesPage() {
    const [isSaving, setIsSaving] = useState(false);
    const [activeTab, setActiveTab] = useState<'conta' | 'notificacoes' | 'seguranca'>('conta');

    const [accountData, setAccountData] = useState({
        email: 'brenda@email.com',
        phone: '81999999999',
        whatsapp: '81999999999',
    });

    const [notifications, setNotifications] = useState({
        newBooking: true,
        newReview: true,
        newQuestion: true,
        marketing: false,
    });

    const handleSave = async () => {
        setIsSaving(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSaving(false);
        alert('Configurações salvas!');
    };

    const tabs = [
        { id: 'conta', label: 'Conta', icon: User },
        { id: 'notificacoes', label: 'Notificações', icon: Bell },
        { id: 'seguranca', label: 'Segurança', icon: Lock },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Configurações</h1>
                    <p className="text-gray-600 mt-1">Gerencie sua conta e preferências</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-6 py-2 bg-[#E25352] hover:bg-[#C94544] disabled:bg-gray-300 text-white rounded-xl font-semibold transition-colors"
                >
                    {isSaving ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <Save className="w-4 h-4" />
                    )}
                    Salvar
                </button>
            </div>

            {/* Content */}
            <div className="grid md:grid-cols-4 gap-6">
                {/* Sidebar Tabs */}
                <div className="md:col-span-1">
                    <nav className="space-y-1">
                        {tabs.map(tab => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${activeTab === tab.id
                                            ? 'bg-[#E25352] text-white'
                                            : 'text-gray-700 hover:bg-gray-100'
                                        }`}
                                >
                                    <Icon className="w-5 h-5" />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* Tab Content */}
                <div className="md:col-span-3 bg-white rounded-2xl p-6 shadow-card">
                    {activeTab === 'conta' && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-semibold text-gray-900">Dados da Conta</h2>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                    <input
                                        type="email"
                                        value={accountData.email}
                                        onChange={(e) => setAccountData({ ...accountData, email: e.target.value })}
                                        className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                                    <input
                                        type="tel"
                                        value={accountData.phone}
                                        onChange={(e) => setAccountData({ ...accountData, phone: e.target.value })}
                                        className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp (para contato dos clientes)</label>
                                    <input
                                        type="tel"
                                        value={accountData.whatsapp}
                                        onChange={(e) => setAccountData({ ...accountData, whatsapp: e.target.value })}
                                        className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                    />
                                </div>
                            </div>

                            <hr className="border-gray-200" />

                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Verificação</h3>
                                <div className="flex items-center gap-4 p-4 bg-[#45A049]/10 rounded-xl">
                                    <Shield className="w-8 h-8 text-[#45A049]" />
                                    <div>
                                        <p className="font-medium text-gray-900">Perfil Verificado</p>
                                        <p className="text-sm text-gray-600">Seus documentos foram verificados e aprovados</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notificacoes' && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-semibold text-gray-900">Preferências de Notificação</h2>

                            <div className="space-y-4">
                                {[
                                    { key: 'newBooking', label: 'Novos agendamentos', desc: 'Receber quando um cliente solicitar agendamento' },
                                    { key: 'newReview', label: 'Novas avaliações', desc: 'Receber quando um cliente deixar uma avaliação' },
                                    { key: 'newQuestion', label: 'Novas perguntas', desc: 'Receber quando um cliente fizer uma pergunta' },
                                    { key: 'marketing', label: 'Novidades e promoções', desc: 'Receber dicas e promoções do Eros Hub' },
                                ].map(item => (
                                    <div key={item.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                        <div>
                                            <p className="font-medium text-gray-900">{item.label}</p>
                                            <p className="text-sm text-gray-500">{item.desc}</p>
                                        </div>
                                        <button
                                            onClick={() => setNotifications(prev => ({
                                                ...prev,
                                                [item.key]: !prev[item.key as keyof typeof notifications]
                                            }))}
                                            className={`relative w-12 h-6 rounded-full transition-colors ${notifications[item.key as keyof typeof notifications] ? 'bg-[#45A049]' : 'bg-gray-300'
                                                }`}
                                        >
                                            <span
                                                className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${notifications[item.key as keyof typeof notifications] ? 'left-7' : 'left-1'
                                                    }`}
                                            />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'seguranca' && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-semibold text-gray-900">Segurança</h2>

                            <div>
                                <h3 className="font-medium text-gray-900 mb-4">Alterar Senha</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Senha Atual</label>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Nova Senha</label>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Confirmar Nova Senha</label>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            <hr className="border-gray-200" />

                            <div>
                                <h3 className="font-medium text-gray-900 mb-4">Zona de Perigo</h3>
                                <div className="space-y-4">
                                    <button className="flex items-center gap-2 px-4 py-3 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 w-full transition-colors">
                                        <LogOut className="w-5 h-5" />
                                        Sair da conta
                                    </button>
                                    <button className="flex items-center gap-2 px-4 py-3 border border-[#E25352] rounded-xl text-[#E25352] hover:bg-red-50 w-full transition-colors">
                                        <Trash2 className="w-5 h-5" />
                                        Excluir minha conta
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
