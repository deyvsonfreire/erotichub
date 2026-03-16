'use client';

import { useState } from 'react';
import { Star, MessageCircle, Shield, ThumbsUp, Flag } from 'lucide-react';

// Mock reviews
const mockReviews = [
    {
        id: '1',
        rating: 5,
        title: 'Experiência incrível',
        comment: 'Brenda é simplesmente fantástica. Pontual, educada e muito bonita. O local é impecável. Superou todas as minhas expectativas. Com certeza voltarei!',
        author: 'Cliente Verificado',
        date: '2024-12-20',
        verified: true,
        response: null,
        helpful: 12,
    },
    {
        id: '2',
        rating: 4,
        title: 'Muito boa, mas atrasou um pouco',
        comment: 'Profissional excelente, muito simpática e atenciosa. Único ponto foi o pequeno atraso de 15 minutos, mas compensou no atendimento.',
        author: 'Cliente Verificado',
        date: '2024-12-15',
        verified: true,
        response: 'Obrigada pelo feedback! Peço desculpas pelo atraso, estou trabalhando para melhorar a pontualidade. Espero vê-lo novamente! ❤️',
        helpful: 8,
    },
    {
        id: '3',
        rating: 5,
        title: 'Recomendo muito!',
        comment: 'Atendimento nota 10. Muito profissional e carinhosa. Ambiente muito limpo e discreto.',
        author: 'Cliente Verificado',
        date: '2024-12-10',
        verified: true,
        response: null,
        helpful: 5,
    },
];

export default function AvaliacoesPage() {
    const [reviews] = useState(mockReviews);
    const [respondingTo, setRespondingTo] = useState<string | null>(null);
    const [response, setResponse] = useState('');

    const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
    const ratingCounts = [5, 4, 3, 2, 1].map(rating => ({
        rating,
        count: reviews.filter(r => r.rating === rating).length,
        percentage: (reviews.filter(r => r.rating === rating).length / reviews.length) * 100
    }));

    const handleRespond = (reviewId: string) => {
        // Mock: salvar resposta
        alert(`Resposta enviada para review ${reviewId}`);
        setRespondingTo(null);
        setResponse('');
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Minhas Avaliações</h1>
                <p className="text-gray-600 mt-1">Veja o que seus clientes estão dizendo</p>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-6">
                {/* Overall Rating */}
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="text-center">
                        <div className="text-5xl font-bold text-gray-900 mb-2">{avgRating.toFixed(1)}</div>
                        <div className="flex justify-center gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-5 h-5 ${i < Math.round(avgRating) ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-300'
                                        }`}
                                />
                            ))}
                        </div>
                        <p className="text-gray-500">Baseado em {reviews.length} avaliações</p>
                    </div>
                </div>

                {/* Rating Distribution */}
                <div className="md:col-span-2 bg-white rounded-2xl p-6 shadow-card">
                    <h3 className="font-semibold text-gray-900 mb-4">Distribuição</h3>
                    <div className="space-y-3">
                        {ratingCounts.map(({ rating, count, percentage }) => (
                            <div key={rating} className="flex items-center gap-3">
                                <span className="text-sm text-gray-600 w-16">{rating} estrelas</span>
                                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-[#D4AF37] rounded-full transition-all"
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                                <span className="text-sm text-gray-500 w-8">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-900">Todas as Avaliações</h2>

                {reviews.map((review) => (
                    <div key={review.id} className="bg-white rounded-2xl p-6 shadow-card">
                        {/* Review Header */}
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="flex items-center gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`w-4 h-4 ${i < review.rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-300'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <span className="font-semibold text-gray-900">{review.title}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <span>{review.author}</span>
                                    {review.verified && (
                                        <span className="flex items-center gap-1 text-[#45A049]">
                                            <Shield className="w-3 h-3" />
                                            Verificado
                                        </span>
                                    )}
                                    <span>•</span>
                                    <span>{new Date(review.date).toLocaleDateString('pt-BR')}</span>
                                </div>
                            </div>
                            <button className="text-gray-400 hover:text-gray-600">
                                <Flag className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Review Content */}
                        <p className="text-gray-700 mb-4">{review.comment}</p>

                        {/* Response */}
                        {review.response && (
                            <div className="ml-4 pl-4 border-l-2 border-[#E25352]/30 bg-[#E25352]/5 rounded-r-xl p-4 mb-4">
                                <p className="text-sm font-medium text-[#E25352] mb-1">Sua resposta:</p>
                                <p className="text-gray-700 text-sm">{review.response}</p>
                            </div>
                        )}

                        {/* Response Form */}
                        {respondingTo === review.id && (
                            <div className="mb-4 p-4 bg-gray-50 rounded-xl">
                                <textarea
                                    value={response}
                                    onChange={(e) => setResponse(e.target.value)}
                                    placeholder="Escreva sua resposta..."
                                    rows={3}
                                    className="w-full p-3 rounded-lg border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none resize-none text-sm"
                                />
                                <div className="flex justify-end gap-2 mt-2">
                                    <button
                                        onClick={() => setRespondingTo(null)}
                                        className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        onClick={() => handleRespond(review.id)}
                                        className="px-4 py-2 bg-[#E25352] hover:bg-[#C94544] text-white text-sm rounded-lg font-medium"
                                    >
                                        Responder
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                            <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700">
                                <ThumbsUp className="w-4 h-4" />
                                Útil ({review.helpful})
                            </button>
                            {!review.response && respondingTo !== review.id && (
                                <button
                                    onClick={() => setRespondingTo(review.id)}
                                    className="flex items-center gap-2 text-sm text-[#E25352] hover:text-[#C94544]"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                    Responder
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
