'use client';

import { Check, Crown, Zap, Shield, ImageIcon, TrendingUp } from 'lucide-react';

const plans = [
    {
        id: 'free',
        name: 'Free',
        price: 0,
        features: [
            '6 fotos',
            'Perfil básico',
            'Contato via WhatsApp',
        ],
        notIncluded: [
            'Sem destaque',
            'Sem analytics',
            'Taxa 10%',
        ],
        color: 'gray',
    },
    {
        id: 'bronze',
        name: 'Bronze',
        price: 99,
        features: [
            '12 fotos',
            'Selo verificado',
            'Analytics básico',
            'Taxa 8%',
        ],
        notIncluded: [
            'Sem destaque regional',
        ],
        color: 'bronze',
    },
    {
        id: 'prata',
        name: 'Prata',
        price: 199,
        popular: true,
        current: true,
        features: [
            '18 fotos + 3 vídeos',
            'Selo verificado',
            'Destaque regional',
            'Analytics avançado',
            'Taxa 6%',
        ],
        notIncluded: [],
        color: 'silver',
    },
    {
        id: 'ouro',
        name: 'Ouro',
        price: 349,
        features: [
            '24 fotos + 6 vídeos',
            'Selo premium ⭐',
            'Destaque nacional',
            'Analytics completo',
            'Suporte prioritário',
            'Taxa 4%',
        ],
        notIncluded: [],
        color: 'gold',
    },
    {
        id: 'diamante',
        name: 'Diamante',
        price: 499,
        features: [
            'Fotos e vídeos ilimitados',
            'Selo VIP 💎',
            'Maior destaque',
            'Analytics em tempo real',
            'Gerente de conta',
            'Taxa 0%',
        ],
        notIncluded: [],
        color: 'diamond',
    },
];

const colorStyles: Record<string, { bg: string; border: string; text: string }> = {
    gray: { bg: 'bg-gray-100', border: 'border-gray-200', text: 'text-gray-600' },
    bronze: { bg: 'bg-amber-100', border: 'border-amber-300', text: 'text-amber-700' },
    silver: { bg: 'bg-slate-100', border: 'border-[#E25352]', text: 'text-slate-600' },
    gold: { bg: 'bg-yellow-50', border: 'border-[#D4AF37]', text: 'text-[#D4AF37]' },
    diamond: { bg: 'bg-purple-50', border: 'border-[#4A2C6A]', text: 'text-[#4A2C6A]' },
};

export default function PlanoPage() {
    const currentPlan = plans.find(p => p.current);

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Meu Plano</h1>
                <p className="text-gray-600 mt-1">Gerencie sua assinatura e faça upgrade</p>
            </div>

            {/* Current Plan */}
            <div className="bg-gradient-to-br from-[#4A2C6A] to-[#E25352] rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Crown className="w-6 h-6" />
                            <span className="text-lg font-semibold">Plano {currentPlan?.name}</span>
                        </div>
                        <p className="text-white/80">
                            R$ {currentPlan?.price}/mês • Renovação em 15 dias
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-white/60">Status</p>
                        <p className="font-semibold text-[#45A049]">● Ativo</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/20">
                    <div>
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-1">
                            <ImageIcon className="w-4 h-4" /> Fotos
                        </div>
                        <p className="font-semibold">12 / 18</p>
                    </div>
                    <div>
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-1">
                            <Shield className="w-4 h-4" /> Verificação
                        </div>
                        <p className="font-semibold">✓ Ativa</p>
                    </div>
                    <div>
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-1">
                            <Zap className="w-4 h-4" /> Destaque
                        </div>
                        <p className="font-semibold">Regional</p>
                    </div>
                    <div>
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-1">
                            <TrendingUp className="w-4 h-4" /> Taxa
                        </div>
                        <p className="font-semibold">6%</p>
                    </div>
                </div>
            </div>

            {/* Plans Grid */}
            <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Escolha seu plano</h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                    {plans.map((plan) => {
                        const styles = colorStyles[plan.color];

                        return (
                            <div
                                key={plan.id}
                                className={`relative rounded-2xl border-2 p-6 transition-all ${plan.current
                                        ? `${styles.border} shadow-lg`
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                {plan.popular && (
                                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#E25352] text-white text-xs font-semibold rounded-full">
                                        Mais Popular
                                    </span>
                                )}

                                {plan.current && (
                                    <span className="absolute -top-3 right-4 px-3 py-1 bg-[#45A049] text-white text-xs font-semibold rounded-full">
                                        Atual
                                    </span>
                                )}

                                <div className="text-center mb-4">
                                    <h3 className={`text-lg font-bold ${styles.text}`}>{plan.name}</h3>
                                    <div className="mt-2">
                                        <span className="text-3xl font-bold text-gray-900">
                                            {plan.price === 0 ? 'Grátis' : `R$${plan.price}`}
                                        </span>
                                        {plan.price > 0 && (
                                            <span className="text-gray-500">/mês</span>
                                        )}
                                    </div>
                                </div>

                                <ul className="space-y-2 mb-6">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                            <Check className="w-4 h-4 text-[#45A049] flex-shrink-0 mt-0.5" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    disabled={plan.current}
                                    className={`w-full py-2.5 rounded-xl font-semibold transition-colors ${plan.current
                                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                            : plan.id === 'ouro' || plan.id === 'diamante'
                                                ? 'bg-[#D4AF37] hover:bg-[#C4A030] text-white'
                                                : 'bg-[#E25352] hover:bg-[#C94544] text-white'
                                        }`}
                                >
                                    {plan.current ? 'Plano Atual' : 'Escolher'}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Formas de Pagamento</h2>
                <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-xl">
                        <span className="text-2xl">💳</span>
                        <span className="text-gray-700">Cartão de Crédito</span>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-xl">
                        <span className="text-2xl">📱</span>
                        <span className="text-gray-700">PIX</span>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-xl">
                        <span className="text-2xl">🏦</span>
                        <span className="text-gray-700">Boleto</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
