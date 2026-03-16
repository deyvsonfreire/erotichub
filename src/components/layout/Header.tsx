'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Search, Menu, X, Heart, User, Sparkles } from 'lucide-react';
import AuthModal from '@/components/ui/AuthModal';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

    const openAuth = (mode: 'login' | 'register') => {
        setAuthMode(mode);
        setIsAuthModalOpen(true);
        setIsMenuOpen(false);
    };

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 bg-[#1A1A1B]">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2">
                            <span className="text-2xl md:text-3xl font-bold text-[#E25352]">
                                EROS
                            </span>
                            <span className="text-2xl md:text-3xl font-bold text-white">
                                HUB
                            </span>
                        </Link>

                        {/* Search Bar - Desktop */}
                        <div className="hidden md:flex flex-1 max-w-xl mx-8">
                            <div className="relative w-full">
                                <input
                                    type="text"
                                    placeholder="Buscar por cidade, nome..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full h-11 pl-12 pr-4 rounded-full bg-[#2D2D2E] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E25352] transition-all"
                                />
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            </div>
                        </div>

                        {/* Navigation - Desktop */}
                        <nav className="hidden md:flex items-center gap-6">
                            <Link
                                href="/busca"
                                className="text-white hover:text-[#E25352] transition-colors font-medium"
                            >
                                Buscar
                            </Link>
                            <Link
                                href="/massagistas"
                                className="flex items-center gap-1.5 text-white hover:text-[#9B6FD9] transition-colors font-medium"
                            >
                                <Sparkles className="w-4 h-4" />
                                Massagistas
                            </Link>
                            <Link
                                href="/cidades"
                                className="text-white hover:text-[#E25352] transition-colors font-medium"
                            >
                                Cidades
                            </Link>
                            <Link
                                href="/anuncie"
                                className="px-5 py-2.5 bg-[#E25352] hover:bg-[#C94544] text-white rounded-lg font-semibold transition-colors"
                            >
                                Anuncie
                            </Link>
                            <Link href="/favoritos" className="p-2 text-gray-400 hover:text-white transition-colors">
                                <Heart className="w-5 h-5" />
                            </Link>
                            <button
                                onClick={() => openAuth('login')}
                                className="p-2 text-gray-400 hover:text-white transition-colors"
                            >
                                <User className="w-5 h-5" />
                            </button>
                        </nav>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2 text-white"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>

                    {/* Search Bar - Mobile */}
                    <div className="md:hidden pb-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Buscar..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-10 pl-10 pr-4 rounded-full bg-[#2D2D2E] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E25352]"
                            />
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden bg-[#1A1A1B] border-t border-gray-800">
                        <nav className="flex flex-col p-4 gap-4">
                            <Link
                                href="/busca"
                                className="text-white hover:text-[#E25352] transition-colors font-medium py-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Buscar
                            </Link>
                            <Link
                                href="/massagistas"
                                className="flex items-center gap-2 text-white hover:text-[#9B6FD9] transition-colors font-medium py-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <Sparkles className="w-4 h-4" />
                                Massagistas
                            </Link>
                            <Link
                                href="/cidades"
                                className="text-white hover:text-[#E25352] transition-colors font-medium py-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Cidades
                            </Link>
                            <Link
                                href="/anuncie"
                                className="px-5 py-3 bg-[#E25352] hover:bg-[#C94544] text-white rounded-lg font-semibold transition-colors text-center"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Anuncie Grátis
                            </Link>
                            <div className="flex gap-4 pt-2">
                                <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                                    <Heart className="w-5 h-5" />
                                    <span>Favoritos</span>
                                </button>
                                <button
                                    onClick={() => openAuth('login')}
                                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                                >
                                    <User className="w-5 h-5" />
                                    <span>Entrar</span>
                                </button>
                            </div>
                        </nav>
                    </div>
                )}
            </header>

            {/* Auth Modal */}
            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                initialMode={authMode}
            />
        </>
    );
}
