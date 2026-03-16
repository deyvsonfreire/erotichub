import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
    MapPin, Shield, Star, Clock, MessageCircle,
    Heart, Share2, ChevronLeft, Check, X, CreditCard,
    Banknote, Smartphone, Calendar, Home, Building, Plane,
    Sparkles, Award, BadgeCheck
} from 'lucide-react';
import { getDigitalSubscriptionPlanBySlug, getProfileBySlug, mockProfiles } from '@/data/mockProfiles';
import ProfileCard from '@/components/profile/ProfileCard';
import ProfileGalleryClient from '@/components/profile/ProfileGalleryClient';
import MassageServicesTable from '@/components/profile/MassageServicesTable';
import DigitalContentTab from '@/components/profile/DigitalContentTab';
import { mockProfileCards } from '@/data/mockProfiles';
import { SPECIALTY_LABELS, PROFESSIONAL_TYPE_LABELS } from '@/types/profile';

interface ProfilePageProps {
    params: Promise<{ slug: string }>;
    searchParams?: { tab?: string; access?: string; subscribed?: string };
}

export async function generateStaticParams() {
    return mockProfiles.map((profile) => ({
        slug: profile.slug,
    }));
}

export default async function ProfilePage({ params, searchParams }: ProfilePageProps) {
    const { slug } = await params;
    const profile = getProfileBySlug(slug);

    if (!profile) {
        notFound();
    }

    const activeTab = searchParams?.tab === 'conteudo' ? 'conteudo' : 'atendimento';
    const accessState = searchParams?.access === 'nao-assinante' || searchParams?.access === 'assinante'
        ? searchParams.access
        : 'visitante';
    const subscribedSuccess = searchParams?.subscribed === '1';
    const hasDigitalModule = profile.premium;
    const digitalPlan = getDigitalSubscriptionPlanBySlug(profile.slug);

    const isMassagista = profile.professionalType === 'massagista' || profile.professionalType === 'terapeuta';

    const similarProfiles = mockProfileCards
        .filter(p => p.id !== profile.id && p.city === profile.city)
        .slice(0, 4);

    const paymentIcons: Record<string, React.ReactNode> = {
        dinheiro: <Banknote className="w-5 h-5" />,
        pix: <Smartphone className="w-5 h-5" />,
        credito: <CreditCard className="w-5 h-5" />,
        debito: <CreditCard className="w-5 h-5" />,
    };

    const locationIcons: Record<string, React.ReactNode> = {
        local_proprio: <Home className="w-4 h-4" />,
        hotel: <Building className="w-4 h-4" />,
        motel: <Building className="w-4 h-4" />,
        residencia_cliente: <Home className="w-4 h-4" />,
        eventos: <Calendar className="w-4 h-4" />,
        viagem: <Plane className="w-4 h-4" />,
    };

    const locationLabels: Record<string, string> = {
        local_proprio: 'Local Próprio',
        hotel: 'Hotéis',
        motel: 'Motéis',
        residencia_cliente: 'Residência',
        eventos: 'Eventos',
        viagem: 'Viagens',
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA]">
            {/* Back Button - Mobile */}
            <div className="md:hidden fixed top-20 left-4 z-40">
                <Link
                    href={isMassagista ? "/massagistas" : "/"}
                    className="flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-700" />
                </Link>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
                {/* Breadcrumb - Desktop */}
                <nav className="hidden md:flex items-center gap-2 text-sm text-gray-500 mb-4">
                    <Link href="/" className="hover:text-[#E25352]">Início</Link>
                    <span>/</span>
                    {isMassagista ? (
                        <>
                            <Link href="/massagistas" className="hover:text-[#E25352]">Massagistas</Link>
                            <span>/</span>
                        </>
                    ) : (
                        <>
                            <Link href={`/${profile.city.toLowerCase()}`} className="hover:text-[#E25352]">{profile.city}</Link>
                            <span>/</span>
                        </>
                    )}
                    <span className="text-gray-900">{profile.name}</span>
                </nav>

                <div className="mb-6 border-b border-gray-200">
                    <div className="flex gap-6">
                        <Link
                            href={`/perfil/${profile.slug}?tab=atendimento&access=${accessState}`}
                            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'atendimento'
                                    ? 'border-[#E25352] text-[#E25352]'
                                    : 'border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300'
                                }`}
                        >
                            Atendimento Presencial
                        </Link>
                        <Link
                            href={`/perfil/${profile.slug}?tab=conteudo&access=${accessState}`}
                            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'conteudo'
                                    ? 'border-[#4A2C6A] text-[#4A2C6A]'
                                    : 'border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300'
                                }`}
                        >
                            Conteúdo Digital
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        {activeTab === 'atendimento' && (
                            <>
                                <ProfileGalleryClient
                                    photos={profile.photos}
                                    profileName={profile.name}
                                    verified={profile.verified}
                                />

                                {isMassagista && profile.tagline && (
                                    <div className="bg-gradient-to-r from-[#4A2C6A] to-[#6B3FA0] rounded-2xl p-6 text-white">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Sparkles className="w-5 h-5" />
                                            <span className="text-sm font-medium text-white/80">
                                                {PROFESSIONAL_TYPE_LABELS[profile.professionalType]}
                                            </span>
                                        </div>
                                        <h2 className="text-2xl font-bold">{profile.tagline}</h2>
                                    </div>
                                )}

                                <div className="bg-white rounded-2xl p-6 shadow-card">
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">
                                        {isMassagista ? 'Sobre Minha Abordagem' : 'Sobre Mim'}
                                    </h2>
                                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                                        {profile.description}
                                    </p>

                                    {isMassagista && profile.approach && (
                                        <div className="mt-4 p-4 bg-[#4A2C6A]/5 rounded-xl border-l-4 border-[#4A2C6A]">
                                            <p className="text-gray-700 italic">{profile.approach}</p>
                                        </div>
                                    )}
                                </div>

                                {isMassagista && profile.hasOwnSpace && profile.spaceName && (
                                    <div className="bg-white rounded-2xl p-6 shadow-card">
                                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                            <Home className="w-5 h-5 text-[#4A2C6A]" />
                                            {profile.spaceName}
                                        </h2>
                                        {profile.spaceDescription && (
                                            <p className="text-gray-700 mb-4">{profile.spaceDescription}</p>
                                        )}
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <MapPin className="w-4 h-4" />
                                            <span>{profile.neighborhood}, {profile.city}</span>
                                        </div>

                                        {profile.spacePhotos && profile.spacePhotos.length > 0 && (
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                                                {profile.spacePhotos.slice(0, 4).map((photo, i) => (
                                                    <div key={i} className="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
                                                        <Image
                                                            src={photo}
                                                            alt={`${profile.spaceName} - Foto ${i + 1}`}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}

                                {isMassagista && profile.specialties && profile.specialties.length > 0 && (
                                    <div className="bg-white rounded-2xl p-6 shadow-card">
                                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                            <Sparkles className="w-5 h-5 text-[#4A2C6A]" />
                                            Especialidades
                                        </h2>
                                        <div className="flex flex-wrap gap-2">
                                            {profile.specialties.map((specialty) => (
                                                <span
                                                    key={specialty}
                                                    className={`px-4 py-2 rounded-full text-sm font-medium ${specialty === profile.highlightSpecialty
                                                            ? 'bg-[#4A2C6A] text-white'
                                                            : 'bg-[#4A2C6A]/10 text-[#4A2C6A]'
                                                        }`}
                                                >
                                                    {SPECIALTY_LABELS[specialty]}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {isMassagista && profile.certifications && profile.certifications.length > 0 && (
                                    <div className="bg-white rounded-2xl p-6 shadow-card">
                                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                            <Award className="w-5 h-5 text-[#D4AF37]" />
                                            Formações e Certificações
                                        </h2>
                                        <div className="space-y-3">
                                            {profile.certifications.map((cert, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center gap-3 p-3 bg-[#D4AF37]/10 rounded-xl"
                                                >
                                                    <BadgeCheck className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                                                    <span className="text-gray-700">{cert}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {isMassagista && profile.massageServices && profile.massageServices.length > 0 && (
                                    <div className="bg-white rounded-2xl p-6 shadow-card">
                                        <h2 className="text-xl font-bold text-gray-900 mb-6">Serviços e Valores</h2>
                                        <MassageServicesTable services={profile.massageServices} />
                                    </div>
                                )}

                                {!isMassagista && (
                                    <div className="bg-white rounded-2xl p-6 shadow-card">
                                        <h2 className="text-xl font-bold text-gray-900 mb-4">Características</h2>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                            <div className="text-center p-3 bg-gray-50 rounded-xl">
                                                <span className="text-sm text-gray-500">Idade</span>
                                                <p className="font-semibold text-gray-900">{profile.age} anos</p>
                                            </div>
                                            <div className="text-center p-3 bg-gray-50 rounded-xl">
                                                <span className="text-sm text-gray-500">Altura</span>
                                                <p className="font-semibold text-gray-900">{profile.characteristics.height}</p>
                                            </div>
                                            <div className="text-center p-3 bg-gray-50 rounded-xl">
                                                <span className="text-sm text-gray-500">Peso</span>
                                                <p className="font-semibold text-gray-900">{profile.characteristics.weight}</p>
                                            </div>
                                            <div className="text-center p-3 bg-gray-50 rounded-xl">
                                                <span className="text-sm text-gray-500">Etnia</span>
                                                <p className="font-semibold text-gray-900 capitalize">{profile.characteristics.ethnicity}</p>
                                            </div>
                                            <div className="text-center p-3 bg-gray-50 rounded-xl">
                                                <span className="text-sm text-gray-500">Cabelo</span>
                                                <p className="font-semibold text-gray-900">{profile.characteristics.hairColor}</p>
                                            </div>
                                            <div className="text-center p-3 bg-gray-50 rounded-xl">
                                                <span className="text-sm text-gray-500">Olhos</span>
                                                <p className="font-semibold text-gray-900">{profile.characteristics.eyeColor}</p>
                                            </div>
                                            <div className="text-center p-3 bg-gray-50 rounded-xl">
                                                <span className="text-sm text-gray-500">Silicone</span>
                                                <p className="font-semibold text-gray-900">{profile.characteristics.silicone ? 'Sim' : 'Não'}</p>
                                            </div>
                                            <div className="text-center p-3 bg-gray-50 rounded-xl">
                                                <span className="text-sm text-gray-500">Tatuagens</span>
                                                <p className="font-semibold text-gray-900">{profile.characteristics.tattoos ? 'Sim' : 'Não'}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {!isMassagista && profile.services.length > 0 && (
                                    <div className="bg-white rounded-2xl p-6 shadow-card">
                                        <h2 className="text-xl font-bold text-gray-900 mb-4">Serviços</h2>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <h3 className="text-sm font-semibold text-[#45A049] mb-3 flex items-center gap-2">
                                                    <Check className="w-4 h-4" />
                                                    O que faço
                                                </h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {profile.services.map((service, index) => (
                                                        <span
                                                            key={index}
                                                            className="px-3 py-1.5 bg-[#45A049]/10 text-[#45A049] rounded-full text-sm font-medium"
                                                        >
                                                            {service}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            {profile.restrictions.length > 0 && (
                                                <div>
                                                    <h3 className="text-sm font-semibold text-[#E25352] mb-3 flex items-center gap-2">
                                                        <X className="w-4 h-4" />
                                                        O que NÃO faço
                                                    </h3>
                                                    <div className="flex flex-wrap gap-2">
                                                        {profile.restrictions.map((restriction, index) => (
                                                            <span
                                                                key={index}
                                                                className="px-3 py-1.5 bg-[#E25352]/10 text-[#E25352] rounded-full text-sm font-medium"
                                                            >
                                                                {restriction}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {isMassagista && profile.questions.length > 0 && (
                                    <div className="bg-white rounded-2xl p-6 shadow-card">
                                        <h2 className="text-xl font-bold text-gray-900 mb-4">Perguntas Frequentes</h2>
                                        <div className="space-y-4">
                                            {profile.questions.map((q) => (
                                                <div key={q.id} className="border-b border-gray-100 pb-4 last:border-0">
                                                    <p className="font-semibold text-gray-900 mb-2">{q.question}</p>
                                                    {q.answer && (
                                                        <p className="text-gray-700 pl-4 border-l-2 border-[#4A2C6A]">{q.answer}</p>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {profile.reviews.length > 0 && (
                                    <div className="bg-white rounded-2xl p-6 shadow-card">
                                        <div className="flex items-center justify-between mb-6">
                                            <h2 className="text-xl font-bold text-gray-900">Avaliações</h2>
                                            <div className="flex items-center gap-2">
                                                <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                                                <span className="font-bold text-lg">{profile.rating.toFixed(1)}</span>
                                                <span className="text-gray-500">({profile.reviewCount})</span>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            {profile.reviews.map((review) => (
                                                <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
                                                    <div className="flex items-start justify-between mb-2">
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-semibold text-gray-900">{review.authorName}</span>
                                                                {review.verified && (
                                                                    <span className="flex items-center gap-1 text-xs text-[#45A049] bg-[#45A049]/10 px-2 py-0.5 rounded-full">
                                                                        <Shield className="w-3 h-3" />
                                                                        Verificado
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <p className="text-sm text-gray-500">{review.createdAt}</p>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            {[...Array(5)].map((_, i) => (
                                                                <Star
                                                                    key={i}
                                                                    className={`w-4 h-4 ${i < review.rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-300'}`}
                                                                />
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <h4 className="font-medium text-gray-900 mb-1">{review.title}</h4>
                                                    <p className="text-gray-700 text-sm">{review.comment}</p>

                                                    {review.response && (
                                                        <div className="mt-3 ml-4 p-3 bg-[#4A2C6A]/5 border-l-2 border-[#4A2C6A] rounded-r-xl">
                                                            <p className="text-sm text-gray-500 mb-1">Resposta de {profile.name}:</p>
                                                            <p className="text-gray-700 text-sm">{review.response}</p>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </>
                        )}

                        {activeTab === 'conteudo' && (
                            <DigitalContentTab
                                profileSlug={profile.slug}
                                hasDigitalModule={hasDigitalModule}
                                isVerified={profile.verified}
                                accessState={accessState}
                                subscribedSuccess={subscribedSuccess}
                                defaultPlan={digitalPlan}
                            />
                        )}
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl p-6 shadow-card sticky top-24">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h1 className="text-2xl font-bold text-gray-900">{profile.name}</h1>
                                        {profile.verified && (
                                            <Shield className="w-5 h-5 text-[#45A049]" />
                                        )}
                                    </div>

                                    {/* Type Badge */}
                                    {isMassagista && (
                                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#4A2C6A] text-white rounded-full text-xs font-medium mb-2">
                                            <Sparkles className="w-3 h-3" />
                                            {PROFESSIONAL_TYPE_LABELS[profile.professionalType]}
                                        </span>
                                    )}

                                    <div className="flex items-center gap-2 text-gray-600">
                                        <MapPin className="w-4 h-4" />
                                        <span>
                                            {profile.hasOwnSpace && profile.spaceName
                                                ? `${profile.spaceName} • ${profile.neighborhood}`
                                                : `${profile.neighborhood}, ${profile.city}`
                                            }
                                        </span>
                                    </div>
                                </div>
                                {profile.online && (
                                    <span className="flex items-center gap-1 px-3 py-1 bg-[#45A049] text-white rounded-full text-sm font-medium">
                                        <span className="w-2 h-2 rounded-full bg-white animate-pulse-online" />
                                        Online
                                    </span>
                                )}
                            </div>

                            {profile.reviewCount > 0 && (
                                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-100">
                                    <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                                    <span className="font-bold">{profile.rating.toFixed(1)}</span>
                                    <span className="text-gray-500">({profile.reviewCount} avaliações)</span>
                                </div>
                            )}

                            {isMassagista && profile.massageServices && profile.massageServices.length > 0 ? (
                                <div className="mb-6">
                                    <h3 className="text-sm font-semibold text-gray-500 mb-3">A PARTIR DE</h3>
                                    <div className="text-center p-4 bg-[#4A2C6A]/10 rounded-xl">
                                        <p className="text-3xl font-bold text-[#4A2C6A]">
                                            R$ {Math.min(...profile.massageServices.map(s => s.price))}
                                        </p>
                                        <p className="text-sm text-gray-500">por sessão</p>
                                    </div>
                                    {profile.sessionDurations && (
                                        <div className="flex items-center justify-center gap-2 mt-3">
                                            <Clock className="w-4 h-4 text-gray-400" />
                                            <span className="text-sm text-gray-500">
                                                Sessões de {profile.sessionDurations.join(', ')} min
                                            </span>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="mb-6">
                                    <h3 className="text-sm font-semibold text-gray-500 mb-3">VALORES</h3>
                                    <div className="space-y-2">
                                        {profile.priceHalfHour && (
                                            <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                                <span className="text-gray-700">30 minutos</span>
                                                <span className="font-semibold text-gray-900">R$ {profile.priceHalfHour}</span>
                                            </div>
                                        )}
                                        <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                            <span className="text-gray-700">1 hora</span>
                                            <span className="font-semibold text-gray-900">R$ {profile.pricePerHour}</span>
                                        </div>
                                        {profile.priceOvernight && (
                                            <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                                <span className="text-gray-700">Pernoite</span>
                                                <span className="font-semibold text-gray-900">R$ {profile.priceOvernight}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="text-sm font-semibold text-gray-500 mb-3">FORMAS DE PAGAMENTO</h3>
                                <div className="flex gap-2">
                                    {profile.paymentMethods.map((method) => (
                                        <span
                                            key={method}
                                            className="flex items-center gap-1 px-3 py-2 bg-gray-100 rounded-lg text-sm text-gray-700 capitalize"
                                        >
                                            {paymentIcons[method]}
                                            {method === 'credito' ? 'Crédito' : method === 'debito' ? 'Débito' : method}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-sm font-semibold text-gray-500 mb-3">ATENDIMENTO</h3>
                                <div className="flex flex-wrap gap-2">
                                    {profile.locations.map((location) => (
                                        <span
                                            key={location}
                                            className="flex items-center gap-1 px-3 py-2 bg-gray-100 rounded-lg text-sm text-gray-700"
                                        >
                                            {locationIcons[location]}
                                            {locationLabels[location]}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-sm font-semibold text-gray-500 mb-3 flex items-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    HORÁRIOS
                                </h3>
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                    {Object.entries(profile.schedule).map(([day, hours]) => (
                                        <div key={day} className="flex justify-between py-1">
                                            <span className="text-gray-500 capitalize">{day.slice(0, 3)}</span>
                                            <span className={`font-medium ${hours === 'Não atende' ? 'text-gray-400' : 'text-gray-900'}`}>
                                                {hours}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <button className="w-full h-14 bg-[#45A049] hover:bg-[#3A8A3E] text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
                                    <MessageCircle className="w-5 h-5" />
                                    {isMassagista ? 'Agendar Sessão' : 'Chamar no WhatsApp'}
                                </button>
                                <div className="flex gap-3">
                                    <button className="flex-1 h-12 border-2 border-gray-200 hover:border-[#E25352] text-gray-700 hover:text-[#E25352] rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                                        <Heart className="w-5 h-5" />
                                        Favoritar
                                    </button>
                                    <button className="flex-1 h-12 border-2 border-gray-200 hover:border-[#E25352] text-gray-700 hover:text-[#E25352] rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                                        <Share2 className="w-5 h-5" />
                                        Compartilhar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Similar Profiles */}
                {similarProfiles.length > 0 && (
                    <section className="mt-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">
                            {isMassagista ? 'Outras Profissionais' : `Mais em ${profile.city}`}
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                            {similarProfiles.map(p => (
                                <ProfileCard key={p.id} profile={p} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
