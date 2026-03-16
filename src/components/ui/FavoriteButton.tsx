'use client';

import { Heart } from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';

interface FavoriteButtonProps {
    profileId: string;
    size?: 'sm' | 'md' | 'lg';
    showText?: boolean;
    className?: string;
}

export default function FavoriteButton({
    profileId,
    size = 'md',
    showText = false,
    className = ''
}: FavoriteButtonProps) {
    const { isFavorite, toggleFavorite, isLoaded } = useFavorites();

    const isFav = isFavorite(profileId);

    const sizeClasses = {
        sm: 'w-8 h-8',
        md: 'w-10 h-10',
        lg: 'h-12 px-4'
    };

    const iconSizes = {
        sm: 'w-4 h-4',
        md: 'w-5 h-5',
        lg: 'w-5 h-5'
    };

    if (!isLoaded) {
        return (
            <button
                disabled
                className={`${sizeClasses[size]} rounded-xl bg-gray-100 flex items-center justify-center ${className}`}
            >
                <Heart className={`${iconSizes[size]} text-gray-300`} />
            </button>
        );
    }

    return (
        <button
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite(profileId);
            }}
            className={`
        ${showText ? 'flex-1' : sizeClasses[size]}
        border-2 rounded-xl flex items-center justify-center gap-2 transition-all
        ${isFav
                    ? 'bg-[#E25352] border-[#E25352] text-white hover:bg-[#C94544] hover:border-[#C94544]'
                    : 'bg-white border-gray-200 text-gray-700 hover:border-[#E25352] hover:text-[#E25352]'
                }
        ${className}
      `}
            aria-label={isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
            <Heart
                className={`${iconSizes[size]} ${isFav ? 'fill-white' : ''}`}
            />
            {showText && (
                <span className="font-medium">
                    {isFav ? 'Favoritado' : 'Favoritar'}
                </span>
            )}
        </button>
    );
}
