'use client';

import { useState } from 'react';
import {
    LayoutDashboard, Users, UserCheck, Shield, Star,
    AlertTriangle, DollarSign, Crown, MapPin, Settings
} from 'lucide-react';
import Sidebar, { SidebarSection } from '@/components/dashboard/Sidebar';
import DashboardHeader from '@/components/dashboard/DashboardHeader';

const sidebarSections: SidebarSection[] = [
    {
        items: [
            { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
        ]
    },
    {
        title: 'Gestão',
        items: [
            { label: 'Usuários', href: '/admin/usuarios', icon: Users },
            { label: 'Profissionais', href: '/admin/profissionais', icon: UserCheck, badge: 5 },
            { label: 'Verificações', href: '/admin/verificacoes', icon: Shield, badge: 3 },
        ]
    },
    {
        title: 'Moderação',
        items: [
            { label: 'Avaliações', href: '/admin/avaliacoes', icon: Star },
            { label: 'Conteúdo Digital', href: '/admin/moderacao-conteudo', icon: AlertTriangle, badge: 4 },
            { label: 'Denúncias', href: '/admin/denuncias', icon: AlertTriangle, badge: 2 },
        ]
    },
    {
        title: 'Negócios',
        items: [
            { label: 'Financeiro', href: '/admin/financeiro', icon: DollarSign },
            { label: 'Planos', href: '/admin/planos', icon: Crown },
            { label: 'Cidades', href: '/admin/cidades', icon: MapPin },
        ]
    },
    {
        items: [
            { label: 'Configurações', href: '/admin/configuracoes', icon: Settings },
        ]
    }
];

export default function AdminLayout({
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
                title="Painel Admin"
                subtitle="Eros Hub"
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Main Content */}
            <div className="flex-1 lg:ml-0">
                <DashboardHeader
                    userName="Admin"
                    userRole="Administrador"
                    onMenuClick={() => setIsSidebarOpen(true)}
                />
                <main className="p-4 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
