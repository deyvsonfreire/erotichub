'use client';

import { useState, useMemo } from 'react';
import { Search, Sparkles, Filter, X } from 'lucide-react';
import ProfileCard from '@/components/profile/ProfileCard';
import { getMassagistas } from '@/data/mockProfiles';
import { SPECIALTY_LABELS, MassageSpecialty } from '@/types/profile';

const specialties: MassageSpecialty[] = [
    'tantrica', 'nuru', 'sensorial', 'relaxante', 'kundalini',
    'holistico', 'ayurvedica', 'lingam_yoni', 'casal'
];

export default function MassagistasPage() {
    const [search, setSearch] = useState('');
    const [selectedSpecialty, setSelectedSpecialty] = useState<MassageSpecialty | null>(null);
    const [onlyOnline, setOnlyOnline] = useState(false);
    const [showFilters, setShowFilters] = useState(false);

    const massagistas = useMemo(() => {
        let profiles = getMassagistas();

        // Filtro por busca
        if (search) {
            const searchLower = search.toLowerCase();
            profiles = profiles.filter(p =>
                p.name.toLowerCase().includes(searchLower) ||
                p.city.toLowerCase().includes(searchLower) ||
                p.neighborhood.toLowerCase().includes(searchLower) ||
                (p.tagline && p.tagline.toLowerCase().includes(searchLower))
            );
        }

        // Filtro por especialidade
        if (selectedSpecialty) {
            profiles = profiles.filter(p => p.highlightSpecialty === selectedSpecialty);
        }

        // Filtro por online
        if (onlyOnline) {
            profiles = profiles.filter(p => p.online);
        }

        return profiles;
    }, [search, selectedSpecialty, onlyOnline]);

    const clearFilters = () => {
        setSearch('');
        setSelectedSpecialty(null);
        setOnlyOnline(false);
    };

    const hasActiveFilters = search || selectedSpecialty || onlyOnline;

    return (
        <main className="min-h-screen bg-[#F8F9FA]">
            {/* Hero */}
            <section className="bg-gradient-to-r from-[#4A2C6A] to-[#6B3FA0] text-white py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm mb-6">
                            <Sparkles className="w-4 h-4" />
                            Bem-estar Integral
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Massagistas & Terapeutas
                        </h1>
                        <p className="text-xl text-white/80 mb-8">
                            Profissionais especializadas em massagem tântrica, sensorial e terapias holísticas
                        </p>

                        {/* Search */}
                        <div className="relative max-w-xl mx-auto">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Buscar por nome, cidade ou especialidade..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white text-gray-900 placeholder:text-gray-400 focus:ring-4 focus:ring-white/30 outline-none"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Filters */}
            <section className="bg-white border-b border-gray-200 sticky top-0 z-40">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center gap-4 overflow-x-auto pb-2">
                        {/* Toggle Filters (mobile) */}
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-xl text-gray-700"
                        >
                            <Filter className="w-4 h-4" />
                            Filtros
                        </button>

                        {/* Specialty Pills */}
                        <div className="hidden lg:flex items-center gap-2">
                            {specialties.map(specialty => (
                                <button
                                    key={specialty}
                                    onClick={() => setSelectedSpecialty(
                                        selectedSpecialty === specialty ? null : specialty
                                    )}
                                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedSpecialty === specialty
                                            ? 'bg-[#4A2C6A] text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    {SPECIALTY_LABELS[specialty]}
                                </button>
                            ))}
                        </div>

                        {/* Online Toggle */}
                        <button
                            onClick={() => setOnlyOnline(!onlyOnline)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${onlyOnline
                                    ? 'bg-[#45A049] text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                        >
                            <span className={`w-2 h-2 rounded-full ${onlyOnline ? 'bg-white' : 'bg-[#45A049]'}`} />
                            Online Agora
                        </button>

                        {/* Clear Filters */}
                        {hasActiveFilters && (
                            <button
                                onClick={clearFilters}
                                className="flex items-center gap-1 px-4 py-2 text-[#E25352] hover:bg-red-50 rounded-full text-sm font-medium transition-colors"
                            >
                                <X className="w-4 h-4" />
                                Limpar
                            </button>
                        )}
                    </div>

                    {/* Mobile Filters */}
                    {showFilters && (
                        <div className="lg:hidden pt-4 border-t border-gray-100 mt-4">
                            <p className="text-sm text-gray-500 mb-2">Especialidade</p>
                            <div className="flex flex-wrap gap-2">
                                {specialties.map(specialty => (
                                    <button
                                        key={specialty}
                                        onClick={() => setSelectedSpecialty(
                                            selectedSpecialty === specialty ? null : specialty
                                        )}
                                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedSpecialty === specialty
                                                ? 'bg-[#4A2C6A] text-white'
                                                : 'bg-gray-100 text-gray-700'
                                            }`}
                                    >
                                        {SPECIALTY_LABELS[specialty]}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Results */}
            <section className="container mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-6">
                    <p className="text-gray-600">
                        <span className="font-semibold text-gray-900">{massagistas.length}</span> profissionais encontradas
                    </p>
                </div>

                {massagistas.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6">
                        {massagistas.map(profile => (
                            <ProfileCard key={profile.id} profile={profile} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-xl font-bold text-gray-900 mb-2">Nenhuma profissional encontrada</h2>
                        <p className="text-gray-600 mb-6">
                            Tente ajustar os filtros ou fazer uma nova busca
                        </p>
                        <button
                            onClick={clearFilters}
                            className="px-6 py-3 bg-[#4A2C6A] hover:bg-[#3A1C5A] text-white rounded-xl font-semibold transition-colors"
                        >
                            Limpar Filtros
                        </button>
                    </div>
                )}
            </section>

            {/* SEO Content */}
            <section className="bg-white py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto prose prose-lg">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                            Massagem Tântrica e Terapias em Recife
                        </h2>
                        <p className="text-gray-600">
                            Encontre as melhores profissionais de massagem tântrica, sensorial e terapias holísticas
                            em Recife e região. Nossas massagistas são verificadas e oferecem experiências
                            transformadoras em ambientes seguros e discretos.
                        </p>
                        <p className="text-gray-600">
                            A massagem tântrica é uma prática milenar que trabalha a energia vital através do
                            toque consciente, promovendo bem-estar físico, emocional e espiritual. Ideal para
                            quem busca reconexão, relaxamento profundo e transformação pessoal.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
