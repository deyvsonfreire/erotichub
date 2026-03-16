'use client';

import { useState } from 'react';
import Image from 'next/image';
import Lightbox from '@/components/ui/Lightbox';

interface ProfileGalleryClientProps {
    photos: string[];
    profileName: string;
    verified?: boolean;
}

export default function ProfileGalleryClient({
    photos,
    profileName,
    verified = false
}: ProfileGalleryClientProps) {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);

    const openLightbox = (index: number) => {
        setLightboxIndex(index);
        setLightboxOpen(true);
    };

    return (
        <>
            <div className="bg-white rounded-2xl overflow-hidden shadow-card">
                <div className="grid grid-cols-4 gap-1">
                    {/* Main Image */}
                    <div
                        className="col-span-4 md:col-span-2 md:row-span-2 relative aspect-[3/4] md:aspect-square cursor-pointer group"
                        onClick={() => openLightbox(0)}
                    >
                        <Image
                            src={photos[0]}
                            alt={profileName}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            priority
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 text-white font-medium transition-opacity">
                                Ampliar
                            </span>
                        </div>
                        {verified && (
                            <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 bg-white/90 rounded-full text-xs font-medium text-[#45A049]">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                Verificada
                            </div>
                        )}
                    </div>

                    {/* Secondary Images */}
                    {photos.slice(1, 5).map((photo, index) => (
                        <div
                            key={index}
                            className="relative aspect-square cursor-pointer group hidden md:block"
                            onClick={() => openLightbox(index + 1)}
                        >
                            <Image
                                src={photo}
                                alt={`${profileName} ${index + 2}`}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />

                            {/* Show more overlay on last visible */}
                            {index === 3 && photos.length > 5 && (
                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center group-hover:bg-black/70 transition-colors">
                                    <span className="text-white font-semibold text-lg">
                                        +{photos.length - 5} fotos
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Mobile Gallery Scroll */}
                <div className="md:hidden flex gap-2 p-4 overflow-x-auto">
                    {photos.slice(1).map((photo, index) => (
                        <div
                            key={index}
                            className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden cursor-pointer"
                            onClick={() => openLightbox(index + 1)}
                        >
                            <Image
                                src={photo}
                                alt={`${profileName} ${index + 2}`}
                                fill
                                className="object-cover"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            <Lightbox
                images={photos}
                initialIndex={lightboxIndex}
                isOpen={lightboxOpen}
                onClose={() => setLightboxOpen(false)}
                profileName={profileName}
            />
        </>
    );
}
