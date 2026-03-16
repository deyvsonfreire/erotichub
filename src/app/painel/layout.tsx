'use client';

import { useState } from 'react';
import {
    LayoutDashboard, User, Image, Calendar, MessageSquare,
    Star, HelpCircle, CreditCard, Crown, Settings, Sparkles
} from 'lucide-react';
import Sidebar, { SidebarSection } from '@/components/dashboard/Sidebar';
import DashboardHeader from '@/components/dashboard/DashboardHeader';

const sidebarSections: SidebarSection[] = [
    {
        items: [
            { label: 'Dashboard', href: '/painel', icon: LayoutDashboard },
        ]
    },
    {
        title: 'Meu Perfil',
        items: [
            { label: 'Editar Perfil', href: '/painel/perfil', icon: User },
            { label: 'Galeria', href: '/painel/galeria', icon: Image },
            { label: 'Serviços', href: '/painel/servicos', icon: Sparkles },
            { label: 'Agenda', href: '/painel/agenda', icon: Calendar },
        ]
    },
    {
        title: 'Conteúdo Digital',
        items: [
            { label: 'Conteúdo Digital', href: '/painel/conteudo-digital', icon: Sparkles },
        ]
    },
    {
        title: 'Interações',
        items: [
            { label: 'Sessões', href: '/painel/sessoes', icon: Sparkles, badge: 2 },
            { label: 'Agendamentos', href: '/painel/agendamentos', icon: MessageSquare, badge: 3 },
            { label: 'Avaliações', href: '/painel/avaliacoes', icon: Star },
            { label: 'Perguntas', href: '/painel/perguntas', icon: HelpCircle, badge: 2 },
        ]
    },
    {
        title: 'Financeiro',
        items: [
            { label: 'Financeiro', href: '/painel/financeiro', icon: CreditCard },
            { label: 'Meu Plano', href: '/painel/plano', icon: Crown },
        ]
    },
    {
        items: [
            { label: 'Configurações', href: '/painel/configuracoes', icon: Settings },
        ]
    }
];

export default function PainelLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#F8F9FA] flex">
            {/* Sidebar */}
            <Sidebar
                sections={sidebarSections}
                title="Painel Profissional"
                subtitle="Gerencie seu perfil"
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Main Content */}
            <div className="flex-1 lg:ml-0">
                <DashboardHeader
                    userName="Brenda Marinho"
                    userRole="Plano Prata"
                    onMenuClick={() => setIsSidebarOpen(true)}
                />
                <main className="p-4 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
