'use client';

import { useState } from 'react';
import {
    LayoutDashboard, Heart, Clock, Calendar, Star, Settings
} from 'lucide-react';
import Sidebar, { SidebarSection } from '@/components/dashboard/Sidebar';
import DashboardHeader from '@/components/dashboard/DashboardHeader';

const sidebarSections: SidebarSection[] = [
    {
        items: [
            { label: 'Dashboard', href: '/cliente', icon: LayoutDashboard },
        ]
    },
    {
        title: 'Minha Conta',
        items: [
            { label: 'Favoritos', href: '/cliente/favoritos', icon: Heart },
            { label: 'Histórico', href: '/cliente/historico', icon: Clock },
            { label: 'Agendamentos', href: '/cliente/agendamentos', icon: Calendar, badge: 1 },
            { label: 'Minhas Avaliações', href: '/cliente/avaliacoes', icon: Star },
        ]
    },
    {
        items: [
            { label: 'Configurações', href: '/cliente/configuracoes', icon: Settings },
        ]
    }
];

export default function ClienteLayout({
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
                title="Área do Cliente"
                subtitle="Gerencie sua conta"
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Main Content */}
            <div className="flex-1 lg:ml-0">
                <DashboardHeader
                    userName="João Silva"
                    userRole="Cliente"
                    onMenuClick={() => setIsSidebarOpen(true)}
                />
                <main className="p-4 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
