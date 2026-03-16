'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play, Camera, Video, Shield } from 'lucide-react';
import Lightbox from '@/components/ui/Lightbox';

interface ProfileGalleryProps {
    photos: string[];
    videos?: string[];
    profileName: string;
    verified?: boolean;
}

export default function ProfileGallery({
    photos,
    videos = [],
    profileName,
    verified = false
}: ProfileGalleryProps) {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);
    const [activeTab, setActiveTab] = useState<'all' | 'photos' | 'videos'>('all');

    const openLightbox = (index: number) => {
        setLightboxIndex(index);
        setLightboxOpen(true);
    };

    const displayPhotos = activeTab === 'videos' ? [] : photos;
    const displayVideos = activeTab === 'photos' ? [] : videos;

    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-card">
            {/* Tabs */}
            <div className="flex items-center gap-4 p-4 border-b border-gray-100">
                <button
                    onClick={() => setActiveTab('all')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === 'all'
                            ? 'bg-[#E25352] text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                >
                    Todas ({photos.length + videos.length})
                </button>
                <button
                    onClick={() => setActiveTab('photos')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === 'photos'
                            ? 'bg-[#E25352] text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                >
                    <Camera className="w-4 h-4" />
                    Fotos ({photos.length})
                </button>
                {videos.length > 0 && (
                    <button
                        onClick={() => setActiveTab('videos')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === 'videos'
                                ? 'bg-[#E25352] text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        <Video className="w-4 h-4" />
                        Vídeos ({videos.length})
                    </button>
                )}

                {verified && (
                    <div className="ml-auto flex items-center gap-1 text-sm text-[#45A049]">
                        <Shield className="w-4 h-4" />
                        <span>Mídias Verificadas</span>
                    </div>
                )}
            </div>

            {/* Main Gallery Grid */}
            <div className="grid grid-cols-4 gap-1">
                {/* Main Large Image */}
                {displayPhotos.length > 0 && (
                    <div
                        className="col-span-4 md:col-span-2 md:row-span-2 relative aspect-[3/4] md:aspect-square cursor-pointer group"
                        onClick={() => openLightbox(0)}
                    >
                        <Image
                            src={displayPhotos[0]}
                            alt={`${profileName} - Foto principal`}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            priority
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />

                        {verified && (
                            <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 bg-white/90 rounded-full text-xs font-medium text-[#45A049]">
                                <Shield className="w-3 h-3" />
                                Verificada
                            </div>
                        )}
                    </div>
                )}

                {/* Secondary Images */}
                {displayPhotos.slice(1, 5).map((photo, index) => (
                    <div
                        key={index}
                        className="relative aspect-square cursor-pointer group hidden md:block"
                        onClick={() => openLightbox(index + 1)}
                    >
                        <Image
                            src={photo}
                            alt={`${profileName} - Foto ${index + 2}`}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />

                        {/* Show more overlay on last visible */}
                        {index === 3 && displayPhotos.length > 5 && (
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                <span className="text-white font-semibold text-lg">
                                    +{displayPhotos.length - 5} fotos
                                </span>
                            </div>
                        )}
                    </div>
                ))}

                {/* Videos Grid */}
                {displayVideos.map((video, index) => (
                    <div
                        key={`video-${index}`}
                        className="relative aspect-square cursor-pointer group"
                    >
                        <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
                            <Play className="w-12 h-12 text-white" />
                        </div>
                        <div className="absolute bottom-2 left-2 flex items-center gap-1 px-2 py-1 bg-black/70 rounded text-xs text-white">
                            <Video className="w-3 h-3" />
                            Vídeo
                        </div>
                    </div>
                ))}
            </div>

            {/* Mobile Horizontal Scroll */}
            <div className="md:hidden flex gap-2 p-4 overflow-x-auto">
                {displayPhotos.slice(1).map((photo, index) => (
                    <div
                        key={index}
                        className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden cursor-pointer"
                        onClick={() => openLightbox(index + 1)}
                    >
                        <Image
                            src={photo}
                            alt={`${profileName} - Foto ${index + 2}`}
                            fill
                            className="object-cover"
                        />
                    </div>
                ))}
            </div>

            {/* Lightbox */}
            <Lightbox
                images={photos}
                initialIndex={lightboxIndex}
                isOpen={lightboxOpen}
                onClose={() => setLightboxOpen(false)}
                profileName={profileName}
            />
        </div>
    );
}
