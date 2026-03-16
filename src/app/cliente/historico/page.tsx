'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Trash2, MapPin, Star, Heart, ArrowRight } from 'lucide-react';

// Mock history
const mockHistory = [
    {
        id: '1',
        name: 'Brenda Marinho',
        age: 27,
        city: 'Recife',
        neighborhood: 'Boa Viagem',
        photo: 'https://picsum.photos/seed/hist1/400/600',
        rating: 4.9,
        reviewCount: 23,
        pricePerHour: 300,
        verified: true,
        slug: 'brenda-marinho',
        visitedAt: '2024-12-23T15:30:00',
    },
    {
        id: '2',
        name: 'Carla Mendes',
        age: 26,
        city: 'Recife',
        neighborhood: 'Pina',
        photo: 'https://picsum.photos/seed/hist2/400/600',
        rating: 4.6,
        reviewCount: 12,
        pricePerHour: 250,
        verified: true,
        slug: 'carla-mendes',
        visitedAt: '2024-12-22T20:15:00',
    },
    {
        id: '3',
        name: 'Fernanda Lima',
        age: 28,
        city: 'Recife',
        neighborhood: 'Boa Viagem',
        photo: 'https://picsum.photos/seed/hist3/400/600',
        rating: 4.8,
        reviewCount: 19,
        pricePerHour: 350,
        verified: true,
        slug: 'fernanda-lima',
        visitedAt: '2024-12-21T14:00:00',
    },
    {
        id: '4',
        name: 'Amanda Ferrari',
        age: 25,
        city: 'Recife',
        neighborhood: 'Casa Forte',
        photo: 'https://picsum.photos/seed/hist4/400/600',
        rating: 4.7,
        reviewCount: 15,
        pricePerHour: 280,
        verified: true,
        slug: 'amanda-ferrari',
        visitedAt: '2024-12-20T18:45:00',
    },
];

export default function ClienteHistoricoPage() {
    const [history, setHistory] = useState(mockHistory);

    const clearHistory = () => {
        setHistory([]);
    };

    const removeItem = (id: string) => {
        setHistory(prev => prev.filter(h => h.id !== id));
    };

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        const now = new Date();
        const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
            return `Hoje às ${date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
        } else if (diffDays === 1) {
            return `Ontem às ${date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
        } else {
            return date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Histórico de Visitas</h1>
                    <p className="text-gray-600 mt-1">{history.length} perfis visitados recentemente</p>
                </div>
                {history.length > 0 && (
                    <button
                        onClick={clearHistory}
                        className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#E25352] transition-colors"
                    >
                        <Trash2 className="w-4 h-4" />
                        Limpar histórico
                    </button>
                )}
            </div>

            {/* List */}
            {history.length > 0 ? (
                <div className="space-y-4">
                    {history.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-2xl p-4 shadow-card flex items-center gap-4"
                        >
                            <Link href={`/perfil/${item.slug}`} className="relative w-20 h-28 rounded-xl overflow-hidden flex-shrink-0">
                                <Image
                                    src={item.photo}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                />
                            </Link>

                            <div className="flex-1 min-w-0">
                                <Link href={`/perfil/${item.slug}`} className="block">
                                    <h3 className="font-semibold text-gray-900 hover:text-[#E25352] transition-colors">
                                        {item.name}, {item.age}
                                    </h3>
                                </Link>
                                <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                                    <MapPin className="w-3 h-3" />
                                    {item.neighborhood}, {item.city}
                                </div>
                                <div className="flex items-center gap-3 mt-2">
                                    <div className="flex items-center gap-1">
                                        <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                                        <span className="text-sm font-medium text-gray-900">{item.rating}</span>
                                    </div>
                                    <span className="text-sm font-semibold text-gray-900">
                                        R$ {item.pricePerHour}/h
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-2">
                                <span className="flex items-center gap-1 text-xs text-gray-400">
                                    <Clock className="w-3 h-3" />
                                    {formatDate(item.visitedAt)}
                                </span>
                                <div className="flex gap-2">
                                    <button className="p-2 text-gray-400 hover:text-[#E25352] transition-colors" title="Favoritar">
                                        <Heart className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="p-2 text-gray-400 hover:text-[#E25352] transition-colors"
                                        title="Remover"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                    <Link
                                        href={`/perfil/${item.slug}`}
                                        className="p-2 text-[#E25352] hover:bg-[#E25352]/10 rounded-lg transition-colors"
                                        title="Ver perfil"
                                    >
                                        <ArrowRight className="w-5 h-5" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-white rounded-2xl shadow-card">
                    <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Histórico vazio</h2>
                    <p className="text-gray-600 mb-6">
                        Você ainda não visitou nenhum perfil
                    </p>
                    <Link
                        href="/busca"
                        className="inline-flex items-center px-6 py-3 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-semibold transition-colors"
                    >
                        Explorar Perfis
                    </Link>
                </div>
            )}
        </div>
    );
}
