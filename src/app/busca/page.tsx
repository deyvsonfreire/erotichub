'use client';

import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X, MapPin, Shield, Wifi } from 'lucide-react';
import ProfileCard from '@/components/profile/ProfileCard';
import { mockProfileCards, mockCities } from '@/data/mockProfiles';

export default function BuscaPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCity, setSelectedCity] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [onlyVerified, setOnlyVerified] = useState(false);
    const [onlyOnline, setOnlyOnline] = useState(false);
    const [showFilters, setShowFilters] = useState(false);

    const filteredProfiles = useMemo(() => {
        return mockProfileCards.filter(profile => {
            // Search term
            if (searchTerm && !profile.name.toLowerCase().includes(searchTerm.toLowerCase())) {
                return false;
            }

            // City filter
            if (selectedCity && profile.city.toLowerCase() !== selectedCity.toLowerCase()) {
                return false;
            }

            // Price filters
            if (minPrice && profile.pricePerHour < parseInt(minPrice)) {
                return false;
            }
            if (maxPrice && profile.pricePerHour > parseInt(maxPrice)) {
                return false;
            }

            // Verified filter
            if (onlyVerified && !profile.verified) {
                return false;
            }

            // Online filter
            if (onlyOnline && !profile.online) {
                return false;
            }

            return true;
        });
    }, [searchTerm, selectedCity, minPrice, maxPrice, onlyVerified, onlyOnline]);

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedCity('');
        setMinPrice('');
        setMaxPrice('');
        setOnlyVerified(false);
        setOnlyOnline(false);
    };

    const hasActiveFilters = searchTerm || selectedCity || minPrice || maxPrice || onlyVerified || onlyOnline;

    return (
        <div className="min-h-screen bg-[#F8F9FA]">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 sticky top-16 md:top-20 z-30">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        {/* Search Input */}
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Buscar por nome..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full h-12 pl-12 pr-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none transition-all"
                            />
                        </div>

                        {/* City Select */}
                        <div className="relative md:w-64">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <select
                                value={selectedCity}
                                onChange={(e) => setSelectedCity(e.target.value)}
                                className="w-full h-12 pl-12 pr-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none appearance-none cursor-pointer bg-white"
                            >
                                <option value="">Todas as cidades</option>
                                {mockCities.map(city => (
                                    <option key={city.id} value={city.name}>{city.name}</option>
                                ))}
                            </select>
                        </div>

                        {/* Filter Button */}
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`h-12 px-6 rounded-xl border font-medium transition-all flex items-center gap-2 ${showFilters || hasActiveFilters
                                    ? 'bg-[#E25352] text-white border-[#E25352]'
                                    : 'bg-white text-gray-700 border-gray-200 hover:border-[#E25352]'
                                }`}
                        >
                            <SlidersHorizontal className="w-5 h-5" />
                            Filtros
                            {hasActiveFilters && (
                                <span className="w-5 h-5 rounded-full bg-white text-[#E25352] text-xs font-bold flex items-center justify-center">
                                    !
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Expanded Filters */}
                    {showFilters && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-xl animate-fadeIn">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {/* Price Range */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Preço mínimo</label>
                                    <input
                                        type="number"
                                        placeholder="R$ 0"
                                        value={minPrice}
                                        onChange={(e) => setMinPrice(e.target.value)}
                                        className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#E25352] outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Preço máximo</label>
                                    <input
                                        type="number"
                                        placeholder="R$ 1000"
                                        value={maxPrice}
                                        onChange={(e) => setMaxPrice(e.target.value)}
                                        className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#E25352] outline-none"
                                    />
                                </div>

                                {/* Toggles */}
                                <div className="flex items-end">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={onlyVerified}
                                            onChange={(e) => setOnlyVerified(e.target.checked)}
                                            className="w-5 h-5 rounded border-gray-300 text-[#E25352] focus:ring-[#E25352]"
                                        />
                                        <span className="flex items-center gap-1 text-sm font-medium text-gray-700">
                                            <Shield className="w-4 h-4 text-[#45A049]" />
                                            Só verificadas
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-end">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={onlyOnline}
                                            onChange={(e) => setOnlyOnline(e.target.checked)}
                                            className="w-5 h-5 rounded border-gray-300 text-[#E25352] focus:ring-[#E25352]"
                                        />
                                        <span className="flex items-center gap-1 text-sm font-medium text-gray-700">
                                            <Wifi className="w-4 h-4 text-[#45A049]" />
                                            Só online
                                        </span>
                                    </label>
                                </div>
                            </div>

                            {/* Clear Filters */}
                            {hasActiveFilters && (
                                <button
                                    onClick={clearFilters}
                                    className="mt-4 text-sm text-[#E25352] hover:underline flex items-center gap-1"
                                >
                                    <X className="w-4 h-4" />
                                    Limpar filtros
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Results */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Results Count */}
                <div className="flex items-center justify-between mb-6">
                    <p className="text-gray-600">
                        <span className="font-semibold text-gray-900">{filteredProfiles.length}</span> perfis encontrados
                    </p>
                    <select className="px-4 py-2 rounded-lg border border-gray-200 text-sm focus:border-[#E25352] outline-none">
                        <option>Mais relevantes</option>
                        <option>Melhor avaliação</option>
                        <option>Menor preço</option>
                        <option>Maior preço</option>
                        <option>Online primeiro</option>
                    </select>
                </div>

                {/* Profile Grid */}
                {filteredProfiles.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                        {filteredProfiles.map(profile => (
                            <ProfileCard key={profile.id} profile={profile} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                            <Search className="w-10 h-10 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            Nenhum perfil encontrado
                        </h3>
                        <p className="text-gray-600 mb-4">
                            Tente ajustar os filtros ou buscar em outra cidade
                        </p>
                        <button
                            onClick={clearFilters}
                            className="px-6 py-3 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-medium transition-colors"
                        >
                            Limpar Filtros
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
