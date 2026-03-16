'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LucideIcon } from 'lucide-react';

export interface SidebarItem {
    label: string;
    href: string;
    icon: LucideIcon;
    badge?: string | number;
}

export interface SidebarSection {
    title?: string;
    items: SidebarItem[];
}

interface SidebarProps {
    sections: SidebarSection[];
    title: string;
    subtitle?: string;
    isOpen?: boolean;
    onClose?: () => void;
}

export default function Sidebar({ sections, title, subtitle, isOpen = true, onClose }: SidebarProps) {
    const pathname = usePathname();

    return (
        <>
            {/* Overlay Mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed top-0 left-0 z-50 h-full w-64 bg-[#1A1A1B] transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
            >
                {/* Header */}
                <div className="h-16 md:h-20 flex items-center px-6 border-b border-gray-800">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-xl font-bold text-[#E25352]">EROS</span>
                        <span className="text-xl font-bold text-white">HUB</span>
                    </Link>
                </div>

                {/* Panel Info */}
                <div className="px-6 py-4 border-b border-gray-800">
                    <h2 className="text-white font-semibold text-sm">{title}</h2>
                    {subtitle && (
                        <p className="text-gray-400 text-xs mt-0.5">{subtitle}</p>
                    )}
                </div>

                {/* Navigation */}
                <nav className="p-4 overflow-y-auto h-[calc(100vh-140px)]">
                    {sections.map((section, sectionIndex) => (
                        <div key={sectionIndex} className="mb-6">
                            {section.title && (
                                <h3 className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3 px-3">
                                    {section.title}
                                </h3>
                            )}
                            <ul className="space-y-1">
                                {section.items.map((item) => {
                                    const isActive = pathname === item.href ||
                                        (item.href !== '/' && pathname.startsWith(item.href));
                                    const Icon = item.icon;

                                    return (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                onClick={onClose}
                                                className={`
                          flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors
                          ${isActive
                                                        ? 'bg-[#E25352] text-white'
                                                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                                                    }
                        `}
                                            >
                                                <Icon className="w-5 h-5 flex-shrink-0" />
                                                <span className="flex-1 font-medium text-sm">{item.label}</span>
                                                {item.badge && (
                                                    <span className={`
                            px-2 py-0.5 text-xs font-semibold rounded-full
                            ${isActive
                                                            ? 'bg-white/20 text-white'
                                                            : 'bg-[#E25352] text-white'
                                                        }
                          `}>
                                                        {item.badge}
                                                    </span>
                                                )}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </nav>
            </aside>
        </>
    );
}
