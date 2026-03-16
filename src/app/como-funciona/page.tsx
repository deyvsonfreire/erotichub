import Link from 'next/link';
import {
    Search, UserPlus, Shield, Star, MessageCircle,
    CheckCircle, ArrowRight, Smartphone, CreditCard, BarChart3
} from 'lucide-react';

export default function ComoFuncionaPage() {
    const stepsClients = [
        {
            icon: Search,
            title: 'Busque',
            description: 'Use filtros para encontrar acompanhantes por cidade, preço, características e serviços.'
        },
        {
            icon: Star,
            title: 'Avalie',
            description: 'Veja reviews verificados de outros clientes para tomar a melhor decisão.'
        },
        {
            icon: MessageCircle,
            title: 'Contate',
            description: 'Clique em WhatsApp e converse diretamente com a profissional, sem intermediários.'
        },
        {
            icon: CheckCircle,
            title: 'Avalie',
            description: 'Após o encontro, deixe sua avaliação para ajudar outros clientes.'
        }
    ];

    const stepsProfessionals = [
        {
            icon: UserPlus,
            title: 'Cadastre-se',
            description: 'Crie seu perfil em menos de 5 minutos. Escolha entre planos gratuitos ou premium.'
        },
        {
            icon: Shield,
            title: 'Verifique',
            description: 'Envie uma selfie com código para receber o selo de perfil verificado.'
        },
        {
            icon: Smartphone,
            title: 'Receba Contatos',
            description: 'Clientes interessados entram em contato direto via WhatsApp.'
        },
        {
            icon: BarChart3,
            title: 'Monetize Conteúdo',
            description: 'Ative seu plano de assinatura e publique conteúdo digital exclusivo para fãs.'
        }
    ];

    const features = [
        {
            icon: Shield,
            title: 'Perfis Verificados',
            description: 'Todas as profissionais passam por verificação de identidade para garantir autenticidade.'
        },
        {
            icon: Star,
            title: 'Reviews Autênticos',
            description: 'Sistema exclusivo que só permite avaliações de clientes que realmente realizaram encontros.'
        },
        {
            icon: CreditCard,
            title: 'Pagamento Seguro',
            description: 'Em breve: receba pagamentos via PIX e cartão diretamente pela plataforma.'
        },
        {
            icon: BarChart3,
            title: 'Analytics Avançado',
            description: 'Acompanhe métricas de visualizações, cliques e conversões do seu perfil.'
        }
    ];

    return (
        <div className="min-h-screen bg-[#F8F9FA]">
            {/* Hero */}
            <section className="bg-gradient-to-br from-[#4A2C6A] to-[#E25352] py-16 md:py-24">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Como Funciona o Eros Hub
                    </h1>
                    <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
                        O único diretório com sistema de reviews verificados. Conectamos clientes
                        e profissionais de forma segura e transparente.
                    </p>
                </div>
            </section>

            {/* For Clients */}
            <section className="py-16 md:py-24">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="inline-block px-4 py-2 bg-[#E25352]/10 text-[#E25352] rounded-full text-sm font-semibold mb-4">
                            Para Clientes
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Encontre a acompanhante ideal
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Em poucos passos você encontra profissionais verificadas com avaliações reais
                        </p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8">
                        {stepsClients.map((step, index) => (
                            <div key={index} className="relative">
                                {index < stepsClients.length - 1 && (
                                    <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gray-200 -translate-x-1/2 z-0" />
                                )}
                                <div className="relative z-10 text-center">
                                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#4A2C6A] to-[#E25352] flex items-center justify-center">
                                        <step.icon className="w-10 h-10 text-white" />
                                    </div>
                                    <span className="inline-block w-8 h-8 rounded-full bg-[#E25352] text-white font-bold text-sm flex items-center justify-center mb-3 mx-auto">
                                        {index + 1}
                                    </span>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                                    <p className="text-gray-600">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            href="/busca"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-semibold transition-colors shadow-coral"
                        >
                            Começar a Buscar
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* For Professionals */}
            <section className="py-16 md:py-24 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="inline-block px-4 py-2 bg-[#4A2C6A]/10 text-[#4A2C6A] rounded-full text-sm font-semibold mb-4">
                            Para Profissionais
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Receba mais clientes qualificados
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Crie seu perfil verificado, receba contatos e monetize com conteúdo digital por assinatura
                        </p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8">
                        {stepsProfessionals.map((step, index) => (
                            <div key={index} className="relative">
                                {index < stepsProfessionals.length - 1 && (
                                    <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gray-200 -translate-x-1/2 z-0" />
                                )}
                                <div className="relative z-10 text-center">
                                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#E25352] to-[#4A2C6A] flex items-center justify-center">
                                        <step.icon className="w-10 h-10 text-white" />
                                    </div>
                                    <span className="inline-block w-8 h-8 rounded-full bg-[#4A2C6A] text-white font-bold text-sm flex items-center justify-center mb-3 mx-auto">
                                        {index + 1}
                                    </span>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                                    <p className="text-gray-600">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            href="/anuncie"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-[#4A2C6A] hover:bg-[#3A2254] text-white rounded-xl font-semibold transition-colors"
                        >
                            Criar Meu Perfil
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/painel/conteudo-digital"
                            className="inline-flex items-center gap-2 ml-3 px-8 py-4 border border-[#4A2C6A]/20 text-[#4A2C6A] rounded-xl font-semibold hover:bg-[#4A2C6A]/5 transition-colors"
                        >
                            Abrir Conteúdo Digital
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-16 md:py-24">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Por que escolher o Eros Hub?
                        </h2>
                        <p className="text-lg text-gray-600">
                            Recursos exclusivos que fazem a diferença
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => (
                            <div key={index} className="p-6 bg-white rounded-2xl shadow-card card-hover">
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#4A2C6A] to-[#E25352] flex items-center justify-center mb-4">
                                    <feature.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-600 text-sm">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 md:py-24 bg-[#1A1A1B]">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Pronto para começar?
                    </h2>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/busca"
                            className="px-8 py-4 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-semibold transition-colors shadow-coral"
                        >
                            Buscar Acompanhantes
                        </Link>
                        <Link
                            href="/anuncie"
                            className="px-8 py-4 border-2 border-white/30 hover:border-white text-white rounded-xl font-semibold transition-colors"
                        >
                            Anunciar Meu Perfil
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
