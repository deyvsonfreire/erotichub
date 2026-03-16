'use client';

import { useState } from 'react';
import { Mail, MessageCircle, MapPin, Send, Clock } from 'lucide-react';
import Link from 'next/link';

export default function ContatoPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: 'geral',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simular envio
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center px-4">
                <div className="max-w-md text-center">
                    <div className="w-20 h-20 mx-auto mb-6 bg-[#45A049] rounded-full flex items-center justify-center">
                        <Send className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">
                        Mensagem Enviada!
                    </h1>
                    <p className="text-gray-600 mb-8">
                        Obrigado pelo contato! Nossa equipe responderá em até 24 horas úteis.
                    </p>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-semibold transition-colors"
                    >
                        Voltar ao Início
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8F9FA]">
            {/* Header */}
            <div className="bg-gradient-to-br from-[#4A2C6A] to-[#E25352] py-12 md:py-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <MessageCircle className="w-16 h-16 text-white/80 mx-auto mb-4" />
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Entre em Contato
                    </h1>
                    <p className="text-lg text-white/80">
                        Estamos aqui para ajudar você
                    </p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-12">
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl p-6 shadow-card">
                            <h2 className="text-lg font-bold text-gray-900 mb-4">
                                Informações de Contato
                            </h2>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-[#E25352]/10 flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-5 h-5 text-[#E25352]" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Email</p>
                                        <a href="mailto:contato@eroshub.com.br" className="font-medium text-gray-900 hover:text-[#E25352]">
                                            contato@eroshub.com.br
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-[#45A049]/10 flex items-center justify-center flex-shrink-0">
                                        <MessageCircle className="w-5 h-5 text-[#45A049]" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">WhatsApp</p>
                                        <a href="https://wa.me/5581999999999" className="font-medium text-gray-900 hover:text-[#45A049]">
                                            (81) 99999-9999
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-[#4A2C6A]/10 flex items-center justify-center flex-shrink-0">
                                        <Clock className="w-5 h-5 text-[#4A2C6A]" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Horário de Atendimento</p>
                                        <p className="font-medium text-gray-900">
                                            Seg-Sex: 9h às 18h
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-5 h-5 text-[#D4AF37]" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Localização</p>
                                        <p className="font-medium text-gray-900">
                                            Recife, PE - Brasil
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="bg-white rounded-2xl p-6 shadow-card">
                            <h2 className="text-lg font-bold text-gray-900 mb-4">
                                Links Úteis
                            </h2>
                            <div className="space-y-2">
                                <Link href="/faq" className="block text-gray-600 hover:text-[#E25352] transition-colors">
                                    → Perguntas Frequentes
                                </Link>
                                <Link href="/como-funciona" className="block text-gray-600 hover:text-[#E25352] transition-colors">
                                    → Como Funciona
                                </Link>
                                <Link href="/anuncie" className="block text-gray-600 hover:text-[#E25352] transition-colors">
                                    → Anuncie Conosco
                                </Link>
                                <Link href="/termos" className="block text-gray-600 hover:text-[#E25352] transition-colors">
                                    → Termos de Uso
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="md:col-span-2">
                        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-card">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">
                                Envie uma Mensagem
                            </h2>

                            <div className="grid md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Nome completo *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="Seu nome"
                                        className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none transition-all"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="seu@email.com"
                                        className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none transition-all"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Assunto *
                                </label>
                                <select
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none appearance-none cursor-pointer bg-white"
                                >
                                    <option value="geral">Dúvida Geral</option>
                                    <option value="anuncio">Quero Anunciar</option>
                                    <option value="suporte">Suporte Técnico</option>
                                    <option value="denuncia">Denunciar Perfil</option>
                                    <option value="parceria">Proposta de Parceria</option>
                                    <option value="outro">Outro</option>
                                </select>
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Mensagem *
                                </label>
                                <textarea
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="Escreva sua mensagem aqui..."
                                    rows={6}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none transition-all resize-none"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full h-14 bg-[#E25352] hover:bg-[#C94544] disabled:bg-gray-300 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Enviar Mensagem
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
