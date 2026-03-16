'use client';

import { useState } from 'react';
import { X, Mail, Lock, User, Eye, EyeOff, Phone } from 'lucide-react';
import Link from 'next/link';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialMode?: 'login' | 'register';
}

export default function AuthModal({ isOpen, onClose, initialMode = 'login' }: AuthModalProps) {
    const [mode, setMode] = useState<'login' | 'register'>(initialMode);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Form state
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simular chamada de API
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsLoading(false);
        // TODO: Implementar autenticação real com Supabase
        alert(mode === 'login' ? 'Login simulado com sucesso!' : 'Cadastro simulado com sucesso!');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-md bg-white rounded-2xl shadow-xl animate-fadeIn"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                    <X className="w-5 h-5 text-gray-500" />
                </button>

                {/* Header */}
                <div className="p-6 pb-0">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl font-bold text-[#E25352]">EROS</span>
                        <span className="text-2xl font-bold text-gray-900">HUB</span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">
                        {mode === 'login' ? 'Entrar na sua conta' : 'Criar conta'}
                    </h2>
                    <p className="text-gray-600 mt-1">
                        {mode === 'login'
                            ? 'Acesse sua conta para favoritar perfis e deixar avaliações'
                            : 'Crie sua conta em segundos'
                        }
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {mode === 'register' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Nome completo
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Seu nome"
                                    className="w-full h-12 pl-10 pr-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none transition-all"
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="seu@email.com"
                                className="w-full h-12 pl-10 pr-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none transition-all"
                                required
                            />
                        </div>
                    </div>

                    {mode === 'register' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Telefone (WhatsApp)
                            </label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="(81) 99999-9999"
                                    className="w-full h-12 pl-10 pr-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none transition-all"
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Senha
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full h-12 pl-10 pr-12 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none transition-all"
                                required
                                minLength={6}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    {mode === 'login' && (
                        <div className="text-right">
                            <button type="button" className="text-sm text-[#E25352] hover:underline">
                                Esqueci minha senha
                            </button>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-12 bg-[#E25352] hover:bg-[#C94544] disabled:bg-gray-300 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            mode === 'login' ? 'Entrar' : 'Criar Conta'
                        )}
                    </button>
                </form>

                {/* Footer */}
                <div className="p-6 pt-0 text-center">
                    <p className="text-gray-600">
                        {mode === 'login' ? 'Não tem uma conta?' : 'Já tem uma conta?'}
                        <button
                            type="button"
                            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                            className="ml-1 text-[#E25352] hover:underline font-medium"
                        >
                            {mode === 'login' ? 'Cadastre-se' : 'Fazer login'}
                        </button>
                    </p>
                </div>

                {/* Terms */}
                {mode === 'register' && (
                    <div className="px-6 pb-6 text-center">
                        <p className="text-xs text-gray-500">
                            Ao criar conta, você concorda com nossos{' '}
                            <Link href="/termos" className="text-[#E25352] hover:underline">
                                Termos de Uso
                            </Link>
                            {' '}e{' '}
                            <Link href="/privacidade" className="text-[#E25352] hover:underline">
                                Política de Privacidade
                            </Link>
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
