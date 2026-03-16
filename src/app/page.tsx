import Link from 'next/link';
import { Search, MapPin, ChevronRight, Star, Shield, Sparkles } from 'lucide-react';
import ProfileCard from '@/components/profile/ProfileCard';
import { mockProfileCards, mockCities, getFeaturedProfiles, getOnlineProfiles, getMassagistas } from '@/data/mockProfiles';

export default function HomePage() {
  const featuredProfiles = getFeaturedProfiles();
  const onlineProfiles = getOnlineProfiles();
  const massagistas = getMassagistas();
  const topCities = mockCities.slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#4A2C6A] to-[#E25352] py-16 md:py-24">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Encontre Acompanhantes
            <br />
            <span className="text-[#F5D76E]">Verificadas</span> em Sua Cidade
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            O único diretório com reviews verificados. Perfis reais, avaliações autênticas.
          </p>

          {/* Search Box */}
          <div className="max-w-2xl mx-auto">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select className="w-full h-14 pl-12 pr-4 rounded-xl bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E25352] appearance-none cursor-pointer">
                  <option value="">Selecione sua cidade</option>
                  {mockCities.map(city => (
                    <option key={city.id} value={city.slug}>
                      {city.name}, {city.state} ({city.profileCount})
                    </option>
                  ))}
                </select>
              </div>
              <button className="h-14 px-8 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 shadow-coral">
                <Search className="w-5 h-5" />
                Buscar
              </button>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <div className="flex items-center gap-2 text-white/90">
              <Shield className="w-5 h-5 text-[#45A049]" />
              <span className="text-sm">Perfis Verificados</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <Star className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-sm">Reviews Reais</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <Sparkles className="w-5 h-5 text-[#F5D76E]" />
              <span className="text-sm">100% Seguro</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Profiles */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[#D4AF37]" />
                Em Destaque
              </h2>
              <p className="text-gray-600 mt-1">Profissionais premium selecionadas</p>
            </div>
            <Link
              href="/busca?destaque=true"
              className="hidden md:flex items-center gap-1 text-[#E25352] hover:underline font-medium"
            >
              Ver todas
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProfiles.map(profile => (
              <ProfileCard key={profile.id} profile={profile} />
            ))}
          </div>

          <Link
            href="/busca?destaque=true"
            className="md:hidden flex items-center justify-center gap-1 text-[#E25352] hover:underline font-medium mt-6"
          >
            Ver todas em destaque
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Massagistas Section */}
      {massagistas.length > 0 && (
        <section className="py-12 md:py-16 bg-gradient-to-r from-[#4A2C6A]/10 to-[#6B3FA0]/10">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-[#4A2C6A]" />
                  Massagistas & Terapeutas
                </h2>
                <p className="text-gray-600 mt-1">Profissionais de bem-estar e terapias holísticas</p>
              </div>
              <Link
                href="/massagistas"
                className="hidden md:flex items-center gap-1 text-[#4A2C6A] hover:underline font-medium"
              >
                Ver todas
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {massagistas.slice(0, 4).map(profile => (
                <ProfileCard key={profile.id} profile={profile} />
              ))}
            </div>

            <div className="text-center mt-8">
              <Link
                href="/massagistas"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#4A2C6A] hover:bg-[#3A1C5A] text-white rounded-xl font-semibold transition-colors"
              >
                <Sparkles className="w-5 h-5" />
                Ver Todas as Massagistas
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Online Now */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#45A049] animate-pulse-online" />
                Online Agora
              </h2>
              <p className="text-gray-600 mt-1">Disponíveis para atendimento imediato</p>
            </div>
            <Link
              href="/busca?online=true"
              className="hidden md:flex items-center gap-1 text-[#E25352] hover:underline font-medium"
            >
              Ver todas
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {onlineProfiles.map(profile => (
              <ProfileCard key={profile.id} profile={profile} />
            ))}
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Explore por Cidade
            </h2>
            <p className="text-gray-600">Encontre acompanhantes perto de você</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {topCities.map(city => (
              <Link
                key={city.id}
                href={`/${city.slug}`}
                className="group p-6 bg-white rounded-xl shadow-card card-hover text-center"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-br from-[#4A2C6A] to-[#E25352] flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-[#E25352] transition-colors">
                  {city.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {city.profileCount} perfis
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/cidades"
              className="inline-flex items-center gap-1 text-[#E25352] hover:underline font-medium"
            >
              Ver todas as cidades
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* All Profiles */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Novos Perfis
              </h2>
              <p className="text-gray-600 mt-1">Acompanhantes recém-cadastradas</p>
            </div>
            <Link
              href="/busca"
              className="hidden md:flex items-center gap-1 text-[#E25352] hover:underline font-medium"
            >
              Ver todas
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {mockProfileCards.map(profile => (
              <ProfileCard key={profile.id} profile={profile} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/busca"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-semibold transition-colors shadow-coral"
            >
              Ver Todos os Perfis
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA for Professionals */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#1A1A1B] to-[#2D2D2E]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Quer Anunciar no Eros Hub?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Faça parte do diretório que mais cresce no Nordeste. Perfil verificado, reviews reais
            e clientes de qualidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/anuncie"
              className="px-8 py-4 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-semibold transition-colors shadow-coral"
            >
              Anuncie Grátis
            </Link>
            <Link
              href="/como-funciona"
              className="px-8 py-4 border-2 border-white/30 hover:border-white text-white rounded-xl font-semibold transition-colors"
            >
              Como Funciona
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
