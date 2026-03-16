'use client';

import { useState } from 'react';
import { Menu, Bell, User, ChevronDown, LogOut, Settings } from 'lucide-react';
import Link from 'next/link';

interface DashboardHeaderProps {
    userName?: string;
    userRole?: string;
    userImage?: string;
    onMenuClick?: () => void;
}

export default function DashboardHeader({
    userName = 'Usuário',
    userRole = 'Profissional',
    onMenuClick
}: DashboardHeaderProps) {
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    return (
        <header className="h-16 md:h-20 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
            {/* Left */}
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                    <Menu className="w-6 h-6 text-gray-700" />
                </button>

                <div className="hidden sm:block">
                    <h1 className="text-lg font-semibold text-gray-900">
                        Olá, {userName.split(' ')[0]}!
                    </h1>
                    <p className="text-sm text-gray-500">
                        {new Date().toLocaleDateString('pt-BR', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long'
                        })}
                    </p>
                </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
                {/* Notifications */}
                <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-[#E25352] rounded-full" />
                </button>

                {/* User Menu */}
                <div className="relative">
                    <button
                        onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4A2C6A] to-[#E25352] flex items-center justify-center">
                            <User className="w-5 h-5 text-white" />
                        </div>
                        <div className="hidden md:block text-left">
                            <p className="text-sm font-medium text-gray-900">{userName}</p>
                            <p className="text-xs text-gray-500">{userRole}</p>
                        </div>
                        <ChevronDown className="w-4 h-4 text-gray-400 hidden md:block" />
                    </button>

                    {/* Dropdown */}
                    {isUserMenuOpen && (
                        <>
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setIsUserMenuOpen(false)}
                            />
                            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                                <Link
                                    href="/painel/configuracoes"
                                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    onClick={() => setIsUserMenuOpen(false)}
                                >
                                    <Settings className="w-4 h-4" />
                                    Configurações
                                </Link>
                                <Link
                                    href="/"
                                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    onClick={() => setIsUserMenuOpen(false)}
                                >
                                    <User className="w-4 h-4" />
                                    Ver meu perfil
                                </Link>
                                <hr className="my-2 border-gray-100" />
                                <button
                                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-[#E25352] hover:bg-red-50 transition-colors"
                                    onClick={() => setIsUserMenuOpen(false)}
                                >
                                    <LogOut className="w-4 h-4" />
                                    Sair
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
