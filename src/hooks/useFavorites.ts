// Hook para gerenciar favoritos com localStorage
import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'eroshub_favorites';

export function useFavorites() {
    const [favorites, setFavorites] = useState<string[]>(() => {
        if (typeof window === 'undefined') {
            return [];
        }

        const stored = localStorage.getItem(FAVORITES_KEY);
        if (!stored) {
            return [];
        }

        try {
            return JSON.parse(stored);
        } catch (e) {
            console.error('Erro ao carregar favoritos:', e);
            return [];
        }
    });
    const isLoaded = true;

    // Salvar no localStorage quando mudar
    useEffect(() => {
        if (isLoaded && typeof window !== 'undefined') {
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        }
    }, [favorites, isLoaded]);

    const addFavorite = useCallback((profileId: string) => {
        setFavorites(prev => {
            if (prev.includes(profileId)) return prev;
            return [...prev, profileId];
        });
    }, []);

    const removeFavorite = useCallback((profileId: string) => {
        setFavorites(prev => prev.filter(id => id !== profileId));
    }, []);

    const toggleFavorite = useCallback((profileId: string) => {
        setFavorites(prev => {
            if (prev.includes(profileId)) {
                return prev.filter(id => id !== profileId);
            }
            return [...prev, profileId];
        });
    }, []);

    const isFavorite = useCallback((profileId: string) => {
        return favorites.includes(profileId);
    }, [favorites]);

    const clearFavorites = useCallback(() => {
        setFavorites([]);
    }, []);

    return {
        favorites,
        isLoaded,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
        clearFavorites,
        count: favorites.length
    };
}
