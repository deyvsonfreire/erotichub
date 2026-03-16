import Link from 'next/link';
import {
    Check, Star, Shield, TrendingUp, MessageCircle,
    Camera, BarChart3, Zap, ArrowRight, Sparkles
} from 'lucide-react';

export default function AnunciePage() {
    const plans = [
        {
            name: 'Grátis',
            price: 0,
            description: 'Comece agora mesmo',
            features: [
                '6 fotos no perfil',
                'Listagem básica',
                'Contato via WhatsApp',
                'Estatísticas básicas',
            ],
            cta: 'Começar Grátis',
            popular: false,
        },
        {
            name: 'Bronze',
            price: 99,
            description: 'Mais visibilidade',
            features: [
                '12 fotos no perfil',
                'Destaque na cidade',
                'Badge Verificada',
                'Analytics básico',
                'Suporte prioritário',
            ],
            cta: 'Escolher Bronze',
            popular: false,
        },
        {
            name: 'Prata',
            price: 199,
            description: 'Ideal para profissionais',
            features: [
                '18 fotos + 3 vídeos',
                'Destaque regional',
                'Badge Premium',
                'Analytics avançado',
                'Selo de verificação',
                'Módulo de conteúdo digital',
                'Resposta prioritária',
            ],
            cta: 'Escolher Prata',
            popular: true,
        },
        {
            name: 'Ouro',
            price: 349,
            description: 'Máxima exposição',
            features: [
                '24 fotos + 5 vídeos',
                'Destaque nacional',
                'Topo dos resultados',
                'Dashboard completo',
                'Selo VIP Gold',
                'Conteúdo digital + assinaturas',
                '0% taxa de referência',
                'Gerente de conta',
            ],
            cta: 'Escolher Ouro',
            popular: false,
        },
    ];

    const benefits = [
        {
            icon: Star,
            title: 'Reviews Verificados',
            description: 'Sistema exclusivo de avaliações autênticas que aumenta sua credibilidade',
        },
        {
            icon: Shield,
            title: 'Perfil Verificado',
            description: 'Badge de verificação que transmite confiança para seus clientes',
        },
        {
            icon: TrendingUp,
            title: 'Mais Visibilidade',
            description: 'Nosso algoritmo prioriza perfis completos e bem avaliados',
        },
        {
            icon: BarChart3,
            title: 'Analytics Detalhado',
            description: 'Acompanhe visualizações, cliques e conversões do seu perfil',
        },
        {
            icon: Camera,
            title: 'Galeria Premium',
            description: 'Até 24 fotos e 5 vídeos para mostrar seu melhor',
        },
        {
            icon: MessageCircle,
            title: 'WhatsApp Direto',
            description: 'Clientes entram em contato diretamente sem intermediários',
        },
        {
            icon: Sparkles,
            title: 'Conteúdo Digital',
            description: 'Ative assinaturas mensais e publique conteúdos exclusivos para fãs',
        },
    ];

    return (
        <div className="min-h-screen bg-[#F8F9FA]">
            {/* Hero */}
            <section className="bg-gradient-to-br from-[#4A2C6A] to-[#E25352] py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-white text-sm font-medium mb-6">
                        <Sparkles className="w-4 h-4" />
                        O diretório que mais cresce no Nordeste
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Anuncie no Eros Hub e<br />
                        <span className="text-[#F5D76E]">Receba Mais Clientes</span>
                    </h1>
                    <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8">
                        Milhares de clientes buscam acompanhantes qualificadas todos os dias.
                        Faça parte do único diretório com reviews verificados.
                    </p>
                    <Link
                        href="#planos"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#E25352] rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                    >
                        Ver Planos
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Por que anunciar no Eros Hub?
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Somos o único diretório com sistema de reviews verificados,
                            garantindo mais credibilidade e confiança para seu perfil.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {benefits.map((benefit, index) => (
                            <div
                                key={index}
                                className="p-6 bg-white rounded-2xl shadow-card card-hover"
                            >
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#4A2C6A] to-[#E25352] flex items-center justify-center mb-4">
                                    <benefit.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    {benefit.title}
                                </h3>
                                <p className="text-gray-600">
                                    {benefit.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Plans */}
            <section id="planos" className="py-16 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Escolha seu Plano
                        </h2>
                        <p className="text-lg text-gray-600">
                            Comece grátis e faça upgrade quando quiser
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {plans.map((plan, index) => (
                            <div
                                key={index}
                                className={`relative p-6 rounded-2xl ${plan.popular
                                        ? 'bg-gradient-to-br from-[#4A2C6A] to-[#E25352] text-white'
                                        : 'bg-gray-50 text-gray-900'
                                    }`}
                            >
                                {plan.popular && (
                                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#D4AF37] text-[#1A1A1B] text-sm font-semibold rounded-full">
                                        Mais Popular
                                    </span>
                                )}

                                <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                                <p className={`text-sm mb-4 ${plan.popular ? 'text-white/80' : 'text-gray-500'}`}>
                                    {plan.description}
                                </p>

                                <div className="mb-6">
                                    <span className="text-4xl font-bold">
                                        {plan.price === 0 ? 'R$ 0' : `R$ ${plan.price}`}
                                    </span>
                                    <span className={`text-sm ${plan.popular ? 'text-white/60' : 'text-gray-500'}`}>
                                        /mês
                                    </span>
                                </div>

                                <ul className="space-y-3 mb-6">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <Check className={`w-5 h-5 flex-shrink-0 ${plan.popular ? 'text-[#F5D76E]' : 'text-[#45A049]'}`} />
                                            <span className={`text-sm ${plan.popular ? 'text-white/90' : 'text-gray-700'}`}>
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    className={`w-full py-3 rounded-xl font-semibold transition-colors ${plan.popular
                                            ? 'bg-white text-[#E25352] hover:bg-gray-100'
                                            : 'bg-[#E25352] text-white hover:bg-[#C94544]'
                                        }`}
                                >
                                    {plan.cta}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 md:py-24 bg-[#1A1A1B]">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <Zap className="w-16 h-16 text-[#D4AF37] mx-auto mb-6" />
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Pronta para começar?
                    </h2>
                    <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                        Crie seu perfil em menos de 5 minutos. Comece grátis e veja seu número de clientes crescer.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <button className="px-10 py-4 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-semibold transition-colors shadow-coral text-lg">
                            Criar Meu Perfil Grátis
                        </button>
                        <Link href="/painel/conteudo-digital" className="px-10 py-4 border border-white/30 hover:border-white text-white rounded-xl font-semibold transition-colors text-lg">
                            Gerenciar Conteúdo Digital
                        </Link>
                    </div>
                    <p className="text-gray-500 text-sm mt-4">
                        Sem cartão de crédito • Cancele quando quiser
                    </p>
                </div>
            </section>
        </div>
    );
}
