'use client';

import { Heart, Trash2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import ProfileCard from '@/components/profile/ProfileCard';
import { useFavorites } from '@/hooks/useFavorites';
import { mockProfileCards } from '@/data/mockProfiles';

export default function FavoritosPage() {
    const { favorites, isLoaded, clearFavorites, count } = useFavorites();

    // Filtrar perfis favoritos
    const favoriteProfiles = mockProfileCards.filter(p => favorites.includes(p.id));

    if (!isLoaded) {
        return (
            <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-[#E25352] border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8F9FA]">
            {/* Header */}
            <div className="bg-gradient-to-br from-[#4A2C6A] to-[#E25352] py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <Heart className="w-16 h-16 text-white/80 mx-auto mb-4" />
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Meus Favoritos
                    </h1>
                    <p className="text-lg text-white/80">
                        {count === 0
                            ? 'Você ainda não tem favoritos'
                            : `${count} perfil${count > 1 ? 's' : ''} salvo${count > 1 ? 's' : ''}`
                        }
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
                {favoriteProfiles.length > 0 ? (
                    <>
                        {/* Actions */}
                        <div className="flex items-center justify-between mb-8">
                            <p className="text-gray-600">
                                {count} perfil{count > 1 ? 's' : ''} encontrado{count > 1 ? 's' : ''}
                            </p>
                            <button
                                onClick={clearFavorites}
                                className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#E25352] transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                                Limpar favoritos
                            </button>
                        </div>

                        {/* Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                            {favoriteProfiles.map(profile => (
                                <ProfileCard key={profile.id} profile={profile} />
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="text-center py-16">
                        <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                            <Heart className="w-12 h-12 text-gray-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                            Nenhum favorito ainda
                        </h2>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Clique no coração nos perfis que você gostou para salvar aqui e
                            acessar facilmente depois.
                        </p>
                        <Link
                            href="/busca"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-semibold transition-colors"
                        >
                            Explorar Perfis
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
