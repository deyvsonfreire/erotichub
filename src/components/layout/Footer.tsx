import Link from 'next/link';
import { MapPin, Shield, Star, MessageCircle } from 'lucide-react';

export default function Footer() {
    const cities = [
        { name: 'Recife', slug: 'recife' },
        { name: 'Olinda', slug: 'olinda' },
        { name: 'João Pessoa', slug: 'joao-pessoa' },
        { name: 'Natal', slug: 'natal' },
        { name: 'Fortaleza', slug: 'fortaleza' },
        { name: 'Maceió', slug: 'maceio' },
    ];

    return (
        <footer className="bg-[#1A1A1B] text-white">
            {/* Trust Badges */}
            <div className="border-b border-gray-800">
                <div className="max-w-7xl mx-auto px-4 py-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        <div className="flex flex-col items-center gap-2">
                            <div className="w-12 h-12 rounded-full bg-[#E25352]/20 flex items-center justify-center">
                                <Shield className="w-6 h-6 text-[#E25352]" />
                            </div>
                            <span className="text-sm font-medium">Perfis Verificados</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className="w-12 h-12 rounded-full bg-[#45A049]/20 flex items-center justify-center">
                                <Star className="w-6 h-6 text-[#45A049]" />
                            </div>
                            <span className="text-sm font-medium">Reviews Reais</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className="w-12 h-12 rounded-full bg-[#4A2C6A]/30 flex items-center justify-center">
                                <MapPin className="w-6 h-6 text-[#9B7BB8]" />
                            </div>
                            <span className="text-sm font-medium">Cobertura Nacional</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                                <MessageCircle className="w-6 h-6 text-[#D4AF37]" />
                            </div>
                            <span className="text-sm font-medium">Suporte 24/7</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <span className="text-2xl font-bold text-[#E25352]">EROS</span>
                            <span className="text-2xl font-bold text-white">HUB</span>
                        </Link>
                        <p className="text-gray-400 text-sm mb-4">
                            O diretório premium com reviews verificados. Encontre acompanhantes e massagistas de confiança.
                        </p>
                        <p className="text-gray-500 text-xs">
                            +18 | Conteúdo para maiores de idade
                        </p>
                    </div>

                    {/* Cidades */}
                    <div>
                        <h3 className="font-semibold mb-4 text-white">Cidades</h3>
                        <ul className="space-y-2">
                            {cities.map(city => (
                                <li key={city.slug}>
                                    <Link
                                        href={`/${city.slug}`}
                                        className="text-gray-400 hover:text-[#E25352] transition-colors text-sm"
                                    >
                                        {city.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Para Profissionais */}
                    <div>
                        <h3 className="font-semibold mb-4 text-white">Profissionais</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    href="/anuncie"
                                    className="text-gray-400 hover:text-[#E25352] transition-colors text-sm"
                                >
                                    Anuncie Grátis
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/planos"
                                    className="text-gray-400 hover:text-[#E25352] transition-colors text-sm"
                                >
                                    Planos e Preços
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/como-funciona"
                                    className="text-gray-400 hover:text-[#E25352] transition-colors text-sm"
                                >
                                    Como Funciona
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/dicas"
                                    className="text-gray-400 hover:text-[#E25352] transition-colors text-sm"
                                >
                                    Dicas de Sucesso
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Suporte */}
                    <div>
                        <h3 className="font-semibold mb-4 text-white">Suporte</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    href="/faq"
                                    className="text-gray-400 hover:text-[#E25352] transition-colors text-sm"
                                >
                                    FAQ
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contato"
                                    className="text-gray-400 hover:text-[#E25352] transition-colors text-sm"
                                >
                                    Contato
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/termos"
                                    className="text-gray-400 hover:text-[#E25352] transition-colors text-sm"
                                >
                                    Termos de Uso
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/privacidade"
                                    className="text-gray-400 hover:text-[#E25352] transition-colors text-sm"
                                >
                                    Privacidade
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-500 text-sm text-center md:text-left">
                            © {new Date().getFullYear()} Eros Hub. Todos os direitos reservados.
                        </p>
                        <p className="text-gray-600 text-xs text-center md:text-right">
                            Este site contém conteúdo adulto destinado exclusivamente a maiores de 18 anos.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
