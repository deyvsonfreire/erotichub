import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MapPin, ChevronRight, Users, Star, Shield } from 'lucide-react';
import ProfileCard from '@/components/profile/ProfileCard';
import { mockCities, mockProfileCards } from '@/data/mockProfiles';

interface CityPageProps {
    params: Promise<{ cidade: string }>;
}

export async function generateStaticParams() {
    return mockCities.map((city) => ({
        cidade: city.slug,
    }));
}

export default async function CityPage({ params }: CityPageProps) {
    const { cidade } = await params;
    const city = mockCities.find(c => c.slug === cidade);

    if (!city) {
        notFound();
    }

    // Filter profiles by city
    const cityProfiles = mockProfileCards.filter(
        p => p.city.toLowerCase() === city.name.toLowerCase() ||
            p.city.toLowerCase().includes(city.name.toLowerCase().split(' ')[0])
    );

    const onlineCount = cityProfiles.filter(p => p.online).length;
    const verifiedCount = cityProfiles.filter(p => p.verified).length;
    const avgRating = cityProfiles.length > 0
        ? (cityProfiles.reduce((acc, p) => acc + p.rating, 0) / cityProfiles.length).toFixed(1)
        : '0';

    return (
        <div className="min-h-screen bg-[#F8F9FA]">
            {/* Hero */}
            <section className="bg-gradient-to-br from-[#4A2C6A] to-[#E25352] py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-sm text-white/60 mb-6">
                        <Link href="/" className="hover:text-white">Início</Link>
                        <ChevronRight className="w-4 h-4" />
                        <Link href="/cidades" className="hover:text-white">Cidades</Link>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-white">{city.name}</span>
                    </nav>

                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                            <MapPin className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-white">
                                Acompanhantes em {city.name}
                            </h1>
                            <p className="text-white/80">{city.state}</p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-wrap gap-6 mt-6">
                        <div className="flex items-center gap-2 text-white">
                            <Users className="w-5 h-5" />
                            <span className="font-semibold">{cityProfiles.length}</span>
                            <span className="text-white/80">perfis</span>
                        </div>
                        <div className="flex items-center gap-2 text-white">
                            <span className="w-2 h-2 rounded-full bg-[#45A049]" />
                            <span className="font-semibold">{onlineCount}</span>
                            <span className="text-white/80">online</span>
                        </div>
                        <div className="flex items-center gap-2 text-white">
                            <Shield className="w-5 h-5 text-[#45A049]" />
                            <span className="font-semibold">{verifiedCount}</span>
                            <span className="text-white/80">verificadas</span>
                        </div>
                        <div className="flex items-center gap-2 text-white">
                            <Star className="w-5 h-5 text-[#D4AF37]" />
                            <span className="font-semibold">{avgRating}</span>
                            <span className="text-white/80">média</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Filters Bar */}
            <div className="bg-white border-b border-gray-200 sticky top-16 md:top-20 z-30">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <p className="text-gray-600">
                            <span className="font-semibold text-gray-900">{cityProfiles.length}</span> acompanhantes em {city.name}
                        </p>
                        <Link
                            href={`/busca?cidade=${city.name}`}
                            className="text-[#E25352] hover:underline font-medium text-sm"
                        >
                            Filtrar resultados
                        </Link>
                    </div>
                </div>
            </div>

            {/* Profiles Grid */}
            <section className="py-8 md:py-12">
                <div className="max-w-7xl mx-auto px-4">
                    {cityProfiles.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                            {cityProfiles.map(profile => (
                                <ProfileCard key={profile.id} profile={profile} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                                <MapPin className="w-10 h-10 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                Nenhuma acompanhante em {city.name}
                            </h3>
                            <p className="text-gray-600 mb-6">
                                Seja a primeira a anunciar nesta cidade!
                            </p>
                            <Link
                                href="/anuncie"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-semibold transition-colors"
                            >
                                Anunciar Agora
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* SEO Text */}
            <section className="py-12 bg-white">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                        Acompanhantes de Luxo em {city.name}, {city.state}
                    </h2>
                    <div className="prose prose-gray max-w-none">
                        <p className="text-gray-600 leading-relaxed">
                            Encontre as melhores acompanhantes em {city.name} no Eros Hub.
                            Nossa plataforma oferece perfis verificados com fotos reais e reviews
                            de clientes que realmente realizaram encontros. Navegue com segurança,
                            compare preços e serviços, e entre em contato diretamente via WhatsApp.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            São {cityProfiles.length} profissionais cadastradas em {city.name},
                            incluindo acompanhantes de luxo, massagistas tântricas e muito mais.
                            Use nossos filtros para encontrar exatamente o que procura.
                        </p>
                    </div>
                </div>
            </section>

            {/* Other Cities */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        Outras Cidades
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        {mockCities
                            .filter(c => c.slug !== cidade)
                            .slice(0, 8)
                            .map(c => (
                                <Link
                                    key={c.id}
                                    href={`/${c.slug}`}
                                    className="px-4 py-2 bg-white rounded-full text-gray-700 hover:text-[#E25352] hover:bg-[#E25352]/5 transition-colors shadow-sm"
                                >
                                    {c.name} ({c.profileCount})
                                </Link>
                            ))
                        }
                    </div>
                </div>
            </section>
        </div>
    );
}
