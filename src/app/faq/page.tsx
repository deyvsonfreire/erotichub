'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle } from 'lucide-react';
import Link from 'next/link';

interface FAQItem {
    question: string;
    answer: string;
    category: string;
}

const faqItems: FAQItem[] = [
    // Para Clientes
    {
        category: 'Para Clientes',
        question: 'O Eros Hub é gratuito para usar?',
        answer: 'Sim! Navegar, buscar perfis e entrar em contato via WhatsApp é totalmente gratuito. Não cobramos nenhuma taxa dos clientes.'
    },
    {
        category: 'Para Clientes',
        question: 'Como sei se um perfil é verificado?',
        answer: 'Perfis verificados possuem um selo verde com um escudo ao lado do nome. Isso significa que a profissional enviou documentos e passou por nossa verificação de identidade. As fotos também podem ter selo de "Mídia Verificada".'
    },
    {
        category: 'Para Clientes',
        question: 'As avaliações são reais?',
        answer: 'Sim! Nosso sistema de reviews é verificado. Apenas clientes que realmente realizaram um encontro podem avaliar. Cada avaliação possui o selo "Encontro Confirmado" para garantir autenticidade.'
    },
    {
        category: 'Para Clientes',
        question: 'Como entro em contato com uma acompanhante?',
        answer: 'Basta clicar no botão "Chamar no WhatsApp" no perfil da profissional. Você será direcionado para uma conversa direta, sem intermediários.'
    },
    {
        category: 'Para Clientes',
        question: 'Posso agendar direto pela plataforma?',
        answer: 'Por enquanto, o contato é feito via WhatsApp. Em breve lançaremos um sistema de agendamento integrado para facilitar ainda mais.'
    },
    // Para Profissionais
    {
        category: 'Para Profissionais',
        question: 'Como faço para anunciar no Eros Hub?',
        answer: 'Clique em "Anuncie" no menu superior, escolha seu plano (inclusive o gratuito) e crie seu perfil em menos de 5 minutos. Você precisará enviar fotos e informações básicas.'
    },
    {
        category: 'Para Profissionais',
        question: 'Quanto custa anunciar?',
        answer: 'Temos o plano Grátis com recursos básicos. Planos pagos começam em R$ 99/mês (Bronze) com mais fotos e destaque. O plano Prata (R$ 199) é o mais popular, e o Ouro (R$ 349) oferece máxima exposição.'
    },
    {
        category: 'Para Profissionais',
        question: 'Como funciona a verificação de perfil?',
        answer: 'Após criar seu perfil, você receberá instruções para enviar uma selfie segurando um código que fornecemos. Isso garante que você é realmente a pessoa das fotos. A verificação leva até 24 horas.'
    },
    {
        category: 'Para Profissionais',
        question: 'Posso receber pagamentos pela plataforma?',
        answer: 'Em breve! Estamos desenvolvendo integração com PIX e cartão para que você possa receber pagamentos de forma segura diretamente pelo Eros Hub.'
    },
    {
        category: 'Para Profissionais',
        question: 'Como funcionam as avaliações?',
        answer: 'Após um encontro agendado via hub, o cliente recebe um convite para avaliar. Você pode responder às avaliações e construir sua reputação. Boas avaliações aumentam sua visibilidade nos resultados.'
    },
    // Segurança
    {
        category: 'Segurança',
        question: 'Meus dados estão seguros?',
        answer: 'Utilizamos criptografia de ponta e seguimos as melhores práticas de segurança. Seus dados pessoais nunca são compartilhados com terceiros. Você controla o que aparece no seu perfil público.'
    },
    {
        category: 'Segurança',
        question: 'Como denunciar um perfil falso?',
        answer: 'Cada perfil tem um botão "Denunciar" no canto inferior. Nossa equipe analisa todas as denúncias em até 24 horas e toma as medidas necessárias.'
    },
    {
        category: 'Segurança',
        question: 'Vocês guardam histórico de conversas?',
        answer: 'Não. As conversas acontecem diretamente via WhatsApp, entre você e a profissional. O Eros Hub não tem acesso a essas mensagens.'
    },
];

export default function FAQPage() {
    const [openItems, setOpenItems] = useState<number[]>([]);
    const [activeCategory, setActiveCategory] = useState<string>('Todos');

    const categories = ['Todos', ...Array.from(new Set(faqItems.map(item => item.category)))];

    const filteredItems = activeCategory === 'Todos'
        ? faqItems
        : faqItems.filter(item => item.category === activeCategory);

    const toggleItem = (index: number) => {
        setOpenItems(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA]">
            {/* Header */}
            <div className="bg-gradient-to-br from-[#4A2C6A] to-[#E25352] py-12 md:py-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <HelpCircle className="w-16 h-16 text-white/80 mx-auto mb-4" />
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Perguntas Frequentes
                    </h1>
                    <p className="text-lg text-white/80">
                        Encontre respostas para as dúvidas mais comuns sobre o Eros Hub
                    </p>
                </div>
            </div>

            {/* Category Filter */}
            <div className="max-w-4xl mx-auto px-4 -mt-6">
                <div className="flex flex-wrap gap-2 justify-center">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === category
                                    ? 'bg-[#E25352] text-white shadow-coral'
                                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-card'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* FAQ Items */}
            <div className="max-w-4xl mx-auto px-4 py-12">
                <div className="space-y-4">
                    {filteredItems.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-card overflow-hidden"
                        >
                            <button
                                onClick={() => toggleItem(index)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex-1 pr-4">
                                    <span className="text-xs font-medium text-[#E25352] mb-1 block">
                                        {item.category}
                                    </span>
                                    <h3 className="font-semibold text-gray-900">
                                        {item.question}
                                    </h3>
                                </div>
                                {openItems.includes(index) ? (
                                    <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                )}
                            </button>

                            {openItems.includes(index) && (
                                <div className="px-6 pb-6 pt-0 animate-fadeIn">
                                    <p className="text-gray-600 leading-relaxed">
                                        {item.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Contact CTA */}
                <div className="mt-12 text-center p-8 bg-white rounded-2xl shadow-card">
                    <MessageCircle className="w-12 h-12 text-[#E25352] mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-gray-900 mb-2">
                        Não encontrou sua resposta?
                    </h2>
                    <p className="text-gray-600 mb-6">
                        Entre em contato com nossa equipe de suporte
                    </p>
                    <Link
                        href="/contato"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-semibold transition-colors"
                    >
                        <MessageCircle className="w-5 h-5" />
                        Falar com Suporte
                    </Link>
                </div>
            </div>
        </div>
    );
}
