'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Star, Edit, Trash2, Calendar } from 'lucide-react';

// Mock reviews written by client
const mockReviews = [
    {
        id: '1',
        profileName: 'Brenda Marinho',
        profileSlug: 'brenda-marinho',
        rating: 5,
        title: 'Experiência incrível',
        comment: 'Brenda é simplesmente fantástica. Pontual, educada e muito bonita. O local é impecável. Superou todas as minhas expectativas. Com certeza voltarei!',
        date: '2024-12-20',
        response: 'Obrigada pelo carinho! Foi um prazer te receber. Até a próxima! ❤️',
    },
    {
        id: '2',
        profileName: 'Julia Santana',
        profileSlug: 'julia-santana',
        rating: 4,
        title: 'Ótimo atendimento',
        comment: 'Julia é muito simpática e atenciosa. Recomendo!',
        date: '2024-12-15',
        response: null,
    },
    {
        id: '3',
        profileName: 'Amanda Ferrari',
        profileSlug: 'amanda-ferrari',
        rating: 5,
        title: 'Melhor experiência',
        comment: 'Amanda superou todas as expectativas. Profissionalismo e beleza. Top!',
        date: '2024-12-10',
        response: 'Gratidão pelo feedback! 🥰',
    },
];

export default function ClienteAvaliacoesPage() {
    const [reviews, setReviews] = useState(mockReviews);

    const deleteReview = (id: string) => {
        if (confirm('Tem certeza que deseja excluir esta avaliação?')) {
            setReviews(prev => prev.filter(r => r.id !== id));
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Minhas Avaliações</h1>
                <p className="text-gray-600 mt-1">{reviews.length} avaliações escritas por você</p>
            </div>

            {/* Reviews List */}
            {reviews.length > 0 ? (
                <div className="space-y-4">
                    {reviews.map((review) => (
                        <div key={review.id} className="bg-white rounded-2xl p-6 shadow-card">
                            {/* Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <Link
                                        href={`/perfil/${review.profileSlug}`}
                                        className="text-lg font-semibold text-gray-900 hover:text-[#E25352] transition-colors"
                                    >
                                        {review.profileName}
                                    </Link>
                                    <div className="flex items-center gap-2 mt-1">
                                        <div className="flex items-center gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className={`w-4 h-4 ${i < review.rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-300'
                                                        }`}
                                                />
                                            ))}
                                        </div>
                                        <span className="text-sm text-gray-500 flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {new Date(review.date).toLocaleDateString('pt-BR')}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-2 text-gray-400 hover:text-[#4A2C6A] transition-colors" title="Editar">
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => deleteReview(review.id)}
                                        className="p-2 text-gray-400 hover:text-[#E25352] transition-colors"
                                        title="Excluir"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Content */}
                            <h3 className="font-medium text-gray-900 mb-2">{review.title}</h3>
                            <p className="text-gray-700">{review.comment}</p>

                            {/* Response */}
                            {review.response && (
                                <div className="mt-4 ml-4 p-4 bg-[#E25352]/5 border-l-2 border-[#E25352] rounded-r-xl">
                                    <p className="text-sm text-gray-500 mb-1">Resposta de {review.profileName}:</p>
                                    <p className="text-gray-700 text-sm">{review.response}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-white rounded-2xl shadow-card">
                    <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Nenhuma avaliação</h2>
                    <p className="text-gray-600 mb-6">
                        Você ainda não avaliou nenhum perfil
                    </p>
                    <Link
                        href="/cliente/agendamentos"
                        className="inline-flex items-center px-6 py-3 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-semibold transition-colors"
                    >
                        Ver meus agendamentos
                    </Link>
                </div>
            )}
        </div>
    );
}
