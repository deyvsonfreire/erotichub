'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Upload, Trash2, Star, Shield, GripVertical, Plus } from 'lucide-react';

// Mock photos
const initialPhotos = [
    { id: '1', url: 'https://picsum.photos/seed/g1/400/600', verified: true, main: true },
    { id: '2', url: 'https://picsum.photos/seed/g2/400/600', verified: true, main: false },
    { id: '3', url: 'https://picsum.photos/seed/g3/400/600', verified: false, main: false },
    { id: '4', url: 'https://picsum.photos/seed/g4/400/600', verified: true, main: false },
    { id: '5', url: 'https://picsum.photos/seed/g5/400/600', verified: false, main: false },
    { id: '6', url: 'https://picsum.photos/seed/g6/400/600', verified: true, main: false },
];

export default function GaleriaPage() {
    const [photos, setPhotos] = useState(initialPhotos);
    const [selectedPhotos, setSelectedPhotos] = useState<string[]>([]);

    const toggleSelect = (id: string) => {
        setSelectedPhotos(prev =>
            prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
        );
    };

    const setMainPhoto = (id: string) => {
        setPhotos(prev => prev.map(p => ({
            ...p,
            main: p.id === id
        })));
    };

    const deletePhoto = (id: string) => {
        setPhotos(prev => prev.filter(p => p.id !== id));
        setSelectedPhotos(prev => prev.filter(p => p !== id));
    };

    const deleteSelected = () => {
        setPhotos(prev => prev.filter(p => !selectedPhotos.includes(p.id)));
        setSelectedPhotos([]);
    };

    const maxPhotos = 18; // Plano Prata
    const photosRemaining = maxPhotos - photos.length;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Galeria de Fotos</h1>
                    <p className="text-gray-600 mt-1">
                        {photos.length} de {maxPhotos} fotos • {photosRemaining} restantes
                    </p>
                </div>
                <div className="flex gap-3">
                    {selectedPhotos.length > 0 && (
                        <button
                            onClick={deleteSelected}
                            className="flex items-center gap-2 px-4 py-2 border border-red-200 text-[#E25352] rounded-xl hover:bg-red-50 transition-colors"
                        >
                            <Trash2 className="w-4 h-4" />
                            Excluir ({selectedPhotos.length})
                        </button>
                    )}
                    <button className="flex items-center gap-2 px-6 py-2 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-semibold transition-colors">
                        <Upload className="w-4 h-4" />
                        Enviar Fotos
                    </button>
                </div>
            </div>

            {/* Info Banner */}
            <div className="p-4 bg-[#4A2C6A]/10 border border-[#4A2C6A]/30 rounded-xl">
                <p className="text-sm text-gray-700">
                    <strong>Dica:</strong> Arraste as fotos para reordenar. A foto com ⭐ aparece como principal no seu perfil.
                    Fotos com <Shield className="w-4 h-4 inline text-[#45A049]" /> têm selo de mídia verificada.
                </p>
            </div>

            {/* Photos Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {photos.map((photo) => (
                    <div
                        key={photo.id}
                        className={`relative aspect-[3/4] rounded-xl overflow-hidden group cursor-pointer ${selectedPhotos.includes(photo.id) ? 'ring-2 ring-[#E25352]' : ''
                            }`}
                    >
                        <Image
                            src={photo.url}
                            alt={`Foto ${photo.id}`}
                            fill
                            className="object-cover"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all">
                            {/* Top Actions */}
                            <div className="absolute top-2 left-2 right-2 flex items-start justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1.5 bg-white/90 rounded-lg hover:bg-white">
                                    <GripVertical className="w-4 h-4 text-gray-600" />
                                </button>
                                <div className="flex gap-1">
                                    {photo.verified && (
                                        <span className="p-1.5 bg-[#45A049] rounded-lg">
                                            <Shield className="w-4 h-4 text-white" />
                                        </span>
                                    )}
                                    {photo.main && (
                                        <span className="p-1.5 bg-[#D4AF37] rounded-lg">
                                            <Star className="w-4 h-4 text-white fill-white" />
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Bottom Actions */}
                            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => toggleSelect(photo.id)}
                                    className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${selectedPhotos.includes(photo.id)
                                            ? 'bg-[#E25352] border-[#E25352] text-white'
                                            : 'border-white bg-white/20'
                                        }`}
                                >
                                    {selectedPhotos.includes(photo.id) && '✓'}
                                </button>
                                <div className="flex gap-1">
                                    {!photo.main && (
                                        <button
                                            onClick={() => setMainPhoto(photo.id)}
                                            className="p-1.5 bg-white/90 rounded-lg hover:bg-white"
                                            title="Definir como principal"
                                        >
                                            <Star className="w-4 h-4 text-gray-600" />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => deletePhoto(photo.id)}
                                        className="p-1.5 bg-white/90 rounded-lg hover:bg-white"
                                        title="Excluir"
                                    >
                                        <Trash2 className="w-4 h-4 text-[#E25352]" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Static Badges */}
                        {photo.main && (
                            <div className="absolute top-2 right-2">
                                <span className="p-1.5 bg-[#D4AF37] rounded-lg block group-hover:hidden">
                                    <Star className="w-4 h-4 text-white fill-white" />
                                </span>
                            </div>
                        )}
                    </div>
                ))}

                {/* Add More Button */}
                {photosRemaining > 0 && (
                    <button className="aspect-[3/4] rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-[#E25352] hover:text-[#E25352] transition-colors">
                        <Plus className="w-8 h-8" />
                        <span className="text-sm font-medium">Adicionar</span>
                    </button>
                )}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-[#D4AF37] flex items-center justify-center">
                        <Star className="w-4 h-4 text-white fill-white" />
                    </span>
                    <span>Foto Principal</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-[#45A049] flex items-center justify-center">
                        <Shield className="w-4 h-4 text-white" />
                    </span>
                    <span>Mídia Verificada</span>
                </div>
            </div>
        </div>
    );
}
