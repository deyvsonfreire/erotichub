'use client';

import { useState } from 'react';
import { Save, Eye, Shield } from 'lucide-react';

// Mock data do perfil
const initialProfile = {
    name: 'Brenda Marinho',
    age: 27,
    description: 'Acompanhante de luxo, discreta e sofisticada. Formada em administração, fluente em inglês e espanhol. Atendo executivos e cavalheiros exigentes que buscam uma experiência única e inesquecível.',
    city: 'Recife',
    neighborhood: 'Boa Viagem',
    whatsapp: '81999999999',
    priceHalfHour: 200,
    pricePerHour: 300,
    priceOvernight: 1500,
    characteristics: {
        height: '1.74m',
        weight: '65kg',
        ethnicity: 'Morena',
        hairColor: 'Castanho',
        eyeColor: 'Castanhos',
        silicone: true,
        tattoos: false,
    },
    services: ['Massagem', 'Acompanhante eventos', 'Jantar', 'Pernoite', 'Viagens'],
    restrictions: ['Sem preservativo', 'Beijo na boca', 'Filmagens'],
    paymentMethods: ['dinheiro', 'pix', 'credito'],
};

export default function EditarPerfilPage() {
    const [profile, setProfile] = useState(initialProfile);
    const [isSaving, setIsSaving] = useState(false);
    const [activeTab, setActiveTab] = useState<'basic' | 'characteristics' | 'services' | 'payment'>('basic');

    const handleSave = async () => {
        setIsSaving(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSaving(false);
        alert('Perfil salvo com sucesso!');
    };

    const tabs = [
        { id: 'basic', label: 'Informações Básicas' },
        { id: 'characteristics', label: 'Características' },
        { id: 'services', label: 'Serviços e Valores' },
        { id: 'payment', label: 'Pagamento' },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Editar Perfil</h1>
                    <p className="text-gray-600 mt-1">Mantenha seu perfil atualizado para atrair mais clientes</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors">
                        <Eye className="w-4 h-4" />
                        Pré-visualizar
                    </button>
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
            </div>

            {/* Verification Banner */}
            <div className="flex items-center gap-3 p-4 bg-[#45A049]/10 border border-[#45A049]/30 rounded-xl">
                <Shield className="w-5 h-5 text-[#45A049]" />
                <span className="text-sm text-gray-700">
                    <strong className="text-[#45A049]">Perfil Verificado</strong> — Seu perfil possui o selo de verificação ativo
                </span>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
                <nav className="flex gap-8 overflow-x-auto">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as typeof activeTab)}
                            className={`pb-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id
                                    ? 'border-[#E25352] text-[#E25352]'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
                {activeTab === 'basic' && (
                    <div className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Nome Artístico</label>
                                <input
                                    type="text"
                                    value={profile.name}
                                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                    className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Idade</label>
                                <input
                                    type="number"
                                    value={profile.age}
                                    onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
                                    className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Sobre Mim</label>
                            <textarea
                                value={profile.description}
                                onChange={(e) => setProfile({ ...profile, description: e.target.value })}
                                rows={5}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none resize-none"
                            />
                            <p className="text-sm text-gray-500 mt-1">{profile.description.length}/500 caracteres</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Cidade</label>
                                <input
                                    type="text"
                                    value={profile.city}
                                    onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                                    className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Bairro</label>
                                <input
                                    type="text"
                                    value={profile.neighborhood}
                                    onChange={(e) => setProfile({ ...profile, neighborhood: e.target.value })}
                                    className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp</label>
                            <input
                                type="tel"
                                value={profile.whatsapp}
                                onChange={(e) => setProfile({ ...profile, whatsapp: e.target.value })}
                                className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                placeholder="81999999999"
                            />
                        </div>
                    </div>
                )}

                {activeTab === 'characteristics' && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Altura</label>
                            <input
                                type="text"
                                value={profile.characteristics.height}
                                onChange={(e) => setProfile({ ...profile, characteristics: { ...profile.characteristics, height: e.target.value } })}
                                className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Peso</label>
                            <input
                                type="text"
                                value={profile.characteristics.weight}
                                onChange={(e) => setProfile({ ...profile, characteristics: { ...profile.characteristics, weight: e.target.value } })}
                                className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Etnia</label>
                            <select
                                value={profile.characteristics.ethnicity}
                                onChange={(e) => setProfile({ ...profile, characteristics: { ...profile.characteristics, ethnicity: e.target.value } })}
                                className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none appearance-none cursor-pointer bg-white"
                            >
                                <option value="Branca">Branca</option>
                                <option value="Morena">Morena</option>
                                <option value="Negra">Negra</option>
                                <option value="Oriental">Oriental</option>
                                <option value="Outra">Outra</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Cabelo</label>
                            <input
                                type="text"
                                value={profile.characteristics.hairColor}
                                onChange={(e) => setProfile({ ...profile, characteristics: { ...profile.characteristics, hairColor: e.target.value } })}
                                className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Olhos</label>
                            <input
                                type="text"
                                value={profile.characteristics.eyeColor}
                                onChange={(e) => setProfile({ ...profile, characteristics: { ...profile.characteristics, eyeColor: e.target.value } })}
                                className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Silicone</label>
                            <select
                                value={profile.characteristics.silicone ? 'sim' : 'nao'}
                                onChange={(e) => setProfile({ ...profile, characteristics: { ...profile.characteristics, silicone: e.target.value === 'sim' } })}
                                className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none appearance-none cursor-pointer bg-white"
                            >
                                <option value="sim">Sim</option>
                                <option value="nao">Não</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Tatuagens</label>
                            <select
                                value={profile.characteristics.tattoos ? 'sim' : 'nao'}
                                onChange={(e) => setProfile({ ...profile, characteristics: { ...profile.characteristics, tattoos: e.target.value === 'sim' } })}
                                className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none appearance-none cursor-pointer bg-white"
                            >
                                <option value="sim">Sim</option>
                                <option value="nao">Não</option>
                            </select>
                        </div>
                    </div>
                )}

                {activeTab === 'services' && (
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Valores</h3>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">30 minutos (R$)</label>
                                    <input
                                        type="number"
                                        value={profile.priceHalfHour}
                                        onChange={(e) => setProfile({ ...profile, priceHalfHour: parseInt(e.target.value) })}
                                        className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">1 hora (R$)</label>
                                    <input
                                        type="number"
                                        value={profile.pricePerHour}
                                        onChange={(e) => setProfile({ ...profile, pricePerHour: parseInt(e.target.value) })}
                                        className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Pernoite (R$)</label>
                                    <input
                                        type="number"
                                        value={profile.priceOvernight}
                                        onChange={(e) => setProfile({ ...profile, priceOvernight: parseInt(e.target.value) })}
                                        className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">O que faço</h3>
                            <div className="flex flex-wrap gap-2">
                                {profile.services.map((service, i) => (
                                    <span key={i} className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#45A049]/10 text-[#45A049] rounded-full text-sm">
                                        {service}
                                        <button className="text-[#45A049]/60 hover:text-[#45A049]">×</button>
                                    </span>
                                ))}
                                <button className="px-3 py-1.5 border-2 border-dashed border-gray-300 rounded-full text-sm text-gray-500 hover:border-[#45A049] hover:text-[#45A049] transition-colors">
                                    + Adicionar
                                </button>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">O que NÃO faço</h3>
                            <div className="flex flex-wrap gap-2">
                                {profile.restrictions.map((restriction, i) => (
                                    <span key={i} className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#E25352]/10 text-[#E25352] rounded-full text-sm">
                                        {restriction}
                                        <button className="text-[#E25352]/60 hover:text-[#E25352]">×</button>
                                    </span>
                                ))}
                                <button className="px-3 py-1.5 border-2 border-dashed border-gray-300 rounded-full text-sm text-gray-500 hover:border-[#E25352] hover:text-[#E25352] transition-colors">
                                    + Adicionar
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'payment' && (
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Formas de Pagamento Aceitas</h3>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {[
                                { id: 'dinheiro', label: 'Dinheiro' },
                                { id: 'pix', label: 'PIX' },
                                { id: 'credito', label: 'Cartão de Crédito' },
                                { id: 'debito', label: 'Cartão de Débito' },
                            ].map(method => (
                                <label key={method.id} className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:border-[#E25352] transition-colors">
                                    <input
                                        type="checkbox"
                                        checked={profile.paymentMethods.includes(method.id)}
                                        onChange={(e) => {
                                            if (e.target.checked) {
                                                setProfile({ ...profile, paymentMethods: [...profile.paymentMethods, method.id] });
                                            } else {
                                                setProfile({ ...profile, paymentMethods: profile.paymentMethods.filter(m => m !== method.id) });
                                            }
                                        }}
                                        className="w-5 h-5 rounded border-gray-300 text-[#E25352] focus:ring-[#E25352]"
                                    />
                                    <span className="text-gray-700">{method.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
