import Link from 'next/link';
import { MapPin, Users, ArrowRight } from 'lucide-react';
import { mockCities } from '@/data/mockProfiles';

export default function CidadesPage() {
    // Group cities by state
    const citiesByState = mockCities.reduce((acc, city) => {
        if (!acc[city.state]) {
            acc[city.state] = [];
        }
        acc[city.state].push(city);
        return acc;
    }, {} as Record<string, typeof mockCities>);

    const stateNames: Record<string, string> = {
        PE: 'Pernambuco',
        PB: 'Paraíba',
        RN: 'Rio Grande do Norte',
        CE: 'Ceará',
        AL: 'Alagoas',
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA]">
            {/* Header */}
            <div className="bg-gradient-to-br from-[#4A2C6A] to-[#E25352] py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Explore por Cidade
                    </h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        Encontre acompanhantes verificadas em sua cidade ou região
                    </p>
                </div>
            </div>

            {/* Cities List */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                {Object.entries(citiesByState).map(([state, cities]) => (
                    <div key={state} className="mb-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <MapPin className="w-6 h-6 text-[#E25352]" />
                            {stateNames[state] || state}
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {cities.map(city => (
                                <Link
                                    key={city.id}
                                    href={`/${city.slug}`}
                                    className="group flex items-center justify-between p-6 bg-white rounded-xl shadow-card card-hover"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4A2C6A] to-[#E25352] flex items-center justify-center">
                                            <MapPin className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 group-hover:text-[#E25352] transition-colors">
                                                {city.name}
                                            </h3>
                                            <p className="text-sm text-gray-500 flex items-center gap-1">
                                                <Users className="w-4 h-4" />
                                                {city.profileCount} perfis
                                            </p>
                                        </div>
                                    </div>
                                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#E25352] transition-colors" />
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
