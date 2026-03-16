'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Shield, Check, X, Eye, Clock, User } from 'lucide-react';

const mockVerifications = [
    {
        id: '1',
        profileName: 'Carla Mendes',
        profileEmail: 'carla@email.com',
        documentType: 'RG + Selfie',
        documentUrl: 'https://picsum.photos/seed/doc1/400/300',
        selfieUrl: 'https://picsum.photos/seed/selfie1/300/400',
        submittedAt: '2024-12-22T14:30:00',
        status: 'pendente',
    },
    {
        id: '2',
        profileName: 'Patrícia Souza',
        profileEmail: 'patricia@email.com',
        documentType: 'CNH + Selfie',
        documentUrl: 'https://picsum.photos/seed/doc2/400/300',
        selfieUrl: 'https://picsum.photos/seed/selfie2/300/400',
        submittedAt: '2024-12-21T10:15:00',
        status: 'pendente',
    },
    {
        id: '3',
        profileName: 'Maria Silva',
        profileEmail: 'maria@email.com',
        documentType: 'RG + Selfie',
        documentUrl: 'https://picsum.photos/seed/doc3/400/300',
        selfieUrl: 'https://picsum.photos/seed/selfie3/300/400',
        submittedAt: '2024-12-20T16:45:00',
        status: 'pendente',
    },
];

export default function AdminVerificacoesPage() {
    const [verifications, setVerifications] = useState(mockVerifications);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const selected = verifications.find(v => v.id === selectedId);

    const handleApprove = (id: string) => {
        setVerifications(prev => prev.filter(v => v.id !== id));
        setSelectedId(null);
        alert('Verificação aprovada!');
    };

    const handleReject = (id: string) => {
        setVerifications(prev => prev.filter(v => v.id !== id));
        setSelectedId(null);
        alert('Verificação rejeitada!');
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Verificações Pendentes</h1>
                <p className="text-gray-600 mt-1">{verifications.length} documentos aguardando análise</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-[#D4AF37]">{verifications.length}</p>
                    <p className="text-sm text-gray-600">Pendentes</p>
                </div>
                <div className="bg-[#45A049]/10 border border-[#45A049]/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-[#45A049]">127</p>
                    <p className="text-sm text-gray-600">Aprovadas (mês)</p>
                </div>
                <div className="bg-[#E25352]/10 border border-[#E25352]/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-[#E25352]">8</p>
                    <p className="text-sm text-gray-600">Rejeitadas (mês)</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                {/* List */}
                <div className="space-y-4">
                    {verifications.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-2xl shadow-card">
                            <Shield className="w-12 h-12 text-[#45A049] mx-auto mb-4" />
                            <p className="text-gray-600">Nenhuma verificação pendente!</p>
                        </div>
                    ) : (
                        verifications.map((v) => (
                            <button
                                key={v.id}
                                onClick={() => setSelectedId(v.id)}
                                className={`w-full text-left bg-white rounded-2xl p-4 shadow-card transition-all ${selectedId === v.id ? 'ring-2 ring-[#E25352]' : 'hover:shadow-md'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                                            <User className="w-5 h-5 text-[#D4AF37]" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">{v.profileName}</p>
                                            <p className="text-sm text-gray-500">{v.profileEmail}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="px-2 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-xs font-medium">
                                            Pendente
                                        </span>
                                        <p className="text-xs text-gray-400 mt-1 flex items-center justify-end gap-1">
                                            <Clock className="w-3 h-3" />
                                            {new Date(v.submittedAt).toLocaleDateString('pt-BR')}
                                        </p>
                                    </div>
                                </div>
                            </button>
                        ))
                    )}
                </div>

                {/* Detail View */}
                <div className="bg-white rounded-2xl p-6 shadow-card sticky top-6">
                    {selected ? (
                        <>
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">Analisar Documentos</h2>

                            <div className="mb-4">
                                <p className="text-sm text-gray-500 mb-1">Profissional</p>
                                <p className="font-semibold text-gray-900">{selected.profileName}</p>
                                <p className="text-sm text-gray-600">{selected.profileEmail}</p>
                            </div>

                            <div className="mb-4">
                                <p className="text-sm text-gray-500 mb-1">Tipo de documento</p>
                                <p className="font-medium text-gray-900">{selected.documentType}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div>
                                    <p className="text-sm text-gray-500 mb-2">Documento</p>
                                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100">
                                        <Image
                                            src={selected.documentUrl}
                                            alt="Documento"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-2">Selfie</p>
                                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gray-100">
                                        <Image
                                            src={selected.selfieUrl}
                                            alt="Selfie"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => handleReject(selected.id)}
                                    className="flex-1 flex items-center justify-center gap-2 py-3 border border-[#E25352] text-[#E25352] rounded-xl font-medium hover:bg-[#E25352]/10 transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                    Rejeitar
                                </button>
                                <button
                                    onClick={() => handleApprove(selected.id)}
                                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#45A049] hover:bg-[#3A8A3E] text-white rounded-xl font-medium transition-colors"
                                >
                                    <Check className="w-5 h-5" />
                                    Aprovar
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="text-center py-12">
                            <Eye className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500">Selecione uma verificação para analisar</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
