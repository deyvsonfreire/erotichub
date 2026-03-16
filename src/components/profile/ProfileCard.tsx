import Link from 'next/link';
import Image from 'next/image';
import { Star, MapPin, Shield, Flame, Sparkles, Heart } from 'lucide-react';
import type { ProfileCardData } from '@/types/profile';
import { SPECIALTY_LABELS, PROFESSIONAL_TYPE_LABELS } from '@/types/profile';

interface ProfileCardProps {
    profile: ProfileCardData;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
    const isMassagista = profile.professionalType === 'massagista' || profile.professionalType === 'terapeuta';

    // Cor do badge por tipo de profissional
    const getTypeBadgeStyle = () => {
        switch (profile.professionalType) {
            case 'massagista':
                return 'bg-[#4A2C6A] text-white';
            case 'terapeuta':
                return 'bg-[#2C6A4A] text-white';
            case 'dominatrix':
                return 'bg-[#1A1A1B] text-white';
            default:
                return 'bg-[#E25352]/90 text-white';
        }
    };

    return (
        <Link
            href={`/perfil/${profile.slug}`}
            className="group block rounded-2xl overflow-hidden bg-white shadow-card card-hover"
        >
            {/* Image Container */}
            <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                    src={profile.photo}
                    alt={profile.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-1.5">
                    {/* Professional Type Badge */}
                    <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${getTypeBadgeStyle()}`}>
                        {isMassagista ? <Sparkles className="w-3 h-3" /> : <Heart className="w-3 h-3" />}
                        {PROFESSIONAL_TYPE_LABELS[profile.professionalType]}
                    </span>

                    {/* Featured Badge */}
                    {profile.featured && (
                        <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-[#D4AF37] to-[#F5D76E] text-[#1A1A1B]">
                            <Flame className="w-3 h-3" />
                            Destaque
                        </span>
                    )}

                    {/* Online Badge */}
                    {profile.online && (
                        <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-[#45A049] text-white ml-auto">
                            <span className="w-2 h-2 rounded-full bg-white animate-pulse-online" />
                            Online
                        </span>
                    )}
                </div>

                {/* Specialty Badge (for massagistas) */}
                {isMassagista && profile.highlightSpecialty && (
                    <div className="absolute top-12 left-3">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-white/20 backdrop-blur-sm text-white">
                            {SPECIALTY_LABELS[profile.highlightSpecialty]}
                        </span>
                    </div>
                )}

                {/* Bottom Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                    {/* Name and Age */}
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-white font-semibold text-lg truncate">
                            {profile.name}, {profile.age}
                        </h3>
                        {profile.verified && (
                            <Shield className="w-4 h-4 text-[#45A049] flex-shrink-0" />
                        )}
                    </div>

                    {/* Tagline or Location */}
                    {profile.tagline && isMassagista ? (
                        <p className="text-white/80 text-sm mb-2 truncate">{profile.tagline}</p>
                    ) : (
                        <div className="flex items-center gap-1 text-white/80 text-sm mb-2">
                            <MapPin className="w-3 h-3" />
                            <span className="truncate">{profile.neighborhood}, {profile.city}</span>
                        </div>
                    )}

                    {/* Space Name (for massagistas with own space) */}
                    {isMassagista && profile.hasOwnSpace && profile.spaceName && (
                        <div className="flex items-center gap-1 text-white/60 text-xs mb-2">
                            <MapPin className="w-3 h-3" />
                            <span className="truncate">{profile.spaceName} • {profile.neighborhood}</span>
                        </div>
                    )}

                    {/* Rating and Price */}
                    <div className="flex items-center justify-between">
                        {profile.reviewCount > 0 ? (
                            <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                                <span className="text-white font-medium">{profile.rating.toFixed(1)}</span>
                                <span className="text-white/60 text-sm">({profile.reviewCount})</span>
                            </div>
                        ) : (
                            <span className="text-white/60 text-sm">Novo</span>
                        )}

                        <span className="text-white font-semibold">
                            {isMassagista ? (
                                <>
                                    R$ {profile.pricePerHour}
                                    <span className="text-white/60 text-sm font-normal">/sessão</span>
                                </>
                            ) : (
                                <>
                                    R$ {profile.pricePerHour}
                                    <span className="text-white/60 text-sm font-normal">/h</span>
                                </>
                            )}
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
