'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Trash2, Bell, MapPin, Star } from 'lucide-react';

// Mock favorites
const mockFavorites = [
    {
        id: '1',
        name: 'Brenda Marinho',
        age: 27,
        city: 'Recife',
        neighborhood: 'Boa Viagem',
        photo: 'https://picsum.photos/seed/fav1/400/600',
        rating: 4.9,
        reviewCount: 23,
        pricePerHour: 300,
        online: true,
        verified: true,
        slug: 'brenda-marinho',
        alertEnabled: true,
    },
    {
        id: '2',
        name: 'Amanda Ferrari',
        age: 25,
        city: 'Recife',
        neighborhood: 'Casa Forte',
        photo: 'https://picsum.photos/seed/fav2/400/600',
        rating: 4.7,
        reviewCount: 15,
        pricePerHour: 250,
        online: false,
        verified: true,
        slug: 'amanda-ferrari',
        alertEnabled: false,
    },
    {
        id: '3',
        name: 'Julia Santana',
        age: 24,
        city: 'Olinda',
        neighborhood: 'Centro',
        photo: 'https://picsum.photos/seed/fav3/400/600',
        rating: 4.8,
        reviewCount: 18,
        pricePerHour: 280,
        online: true,
        verified: true,
        slug: 'julia-santana',
        alertEnabled: true,
    },
];

export default function ClienteFavoritosPage() {
    const [favorites, setFavorites] = useState(mockFavorites);

    const toggleAlert = (id: string) => {
        setFavorites(prev => prev.map(f =>
            f.id === id ? { ...f, alertEnabled: !f.alertEnabled } : f
        ));
    };

    const removeFavorite = (id: string) => {
        setFavorites(prev => prev.filter(f => f.id !== id));
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Minhas Favoritas</h1>
                <p className="text-gray-600 mt-1">{favorites.length} perfis salvos</p>
            </div>

            {/* Info */}
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                <div className="flex items-start gap-3">
                    <Bell className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm text-blue-800 font-medium">Alertas de Online</p>
                        <p className="text-sm text-blue-700 mt-1">
                            Ative o sininho para receber notificação quando uma favorita ficar online!
                        </p>
                    </div>
                </div>
            </div>

            {/* Grid */}
            {favorites.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favorites.map((fav) => (
                        <div key={fav.id} className="bg-white rounded-2xl overflow-hidden shadow-card">
                            <Link href={`/perfil/${fav.slug}`} className="block relative aspect-[3/4]">
                                <Image
                                    src={fav.photo}
                                    alt={fav.name}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                                {fav.online && (
                                    <span className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-[#45A049] text-white rounded-full text-xs font-semibold">
                                        <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                                        Online
                                    </span>
                                )}

                                <div className="absolute bottom-0 left-0 right-0 p-4">
                                    <h3 className="text-white font-semibold text-lg">{fav.name}, {fav.age}</h3>
                                    <div className="flex items-center gap-1 text-white/80 text-sm">
                                        <MapPin className="w-3 h-3" />
                                        {fav.neighborhood}, {fav.city}
                                    </div>
                                    <div className="flex items-center justify-between mt-2">
                                        <div className="flex items-center gap-1">
                                            <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                                            <span className="text-white font-medium">{fav.rating}</span>
                                            <span className="text-white/60 text-sm">({fav.reviewCount})</span>
                                        </div>
                                        <span className="text-white font-semibold">
                                            R$ {fav.pricePerHour}<span className="text-white/60 text-sm">/h</span>
                                        </span>
                                    </div>
                                </div>
                            </Link>

                            {/* Actions */}
                            <div className="p-4 flex items-center gap-2">
                                <button
                                    onClick={() => toggleAlert(fav.id)}
                                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-colors ${fav.alertEnabled
                                            ? 'bg-[#E25352] text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    <Bell className="w-4 h-4" />
                                    {fav.alertEnabled ? 'Alerta Ativo' : 'Ativar Alerta'}
                                </button>
                                <button
                                    onClick={() => removeFavorite(fav.id)}
                                    className="p-2 text-gray-400 hover:text-[#E25352] transition-colors"
                                    title="Remover dos favoritos"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-white rounded-2xl shadow-card">
                    <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Nenhum favorito</h2>
                    <p className="text-gray-600 mb-6">
                        Você ainda não salvou nenhum perfil como favorito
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
