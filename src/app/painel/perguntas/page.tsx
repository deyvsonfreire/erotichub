'use client';

import { useState } from 'react';
import { MessageCircle, Send, Clock, Check } from 'lucide-react';

// Mock Q&A
const mockQuestions = [
    {
        id: '1',
        question: 'Aceita cartão de crédito?',
        answer: 'Sim! Aceito Visa, Master e Elo.',
        answeredAt: '2024-12-20',
        author: 'Anônimo',
        createdAt: '2024-12-19',
    },
    {
        id: '2',
        question: 'Atende casais?',
        answer: 'Sim, com valor diferenciado. Me chame no WhatsApp para combinar!',
        answeredAt: '2024-12-18',
        author: 'Anônimo',
        createdAt: '2024-12-17',
    },
    {
        id: '3',
        question: 'Qual região você atende?',
        answer: null,
        answeredAt: null,
        author: 'Anônimo',
        createdAt: '2024-12-23',
    },
    {
        id: '4',
        question: 'Tem estacionamento no local?',
        answer: null,
        answeredAt: null,
        author: 'Anônimo',
        createdAt: '2024-12-22',
    },
];

export default function PerguntasPage() {
    const [questions, setQuestions] = useState(mockQuestions);
    const [respondingTo, setRespondingTo] = useState<string | null>(null);
    const [response, setResponse] = useState('');
    const [filter, setFilter] = useState<'todas' | 'pendentes' | 'respondidas'>('todas');

    const pendingCount = questions.filter(q => !q.answer).length;

    const filteredQuestions = questions.filter(q => {
        if (filter === 'pendentes') return !q.answer;
        if (filter === 'respondidas') return q.answer;
        return true;
    });

    const handleRespond = (questionId: string) => {
        setQuestions(prev => prev.map(q =>
            q.id === questionId
                ? { ...q, answer: response, answeredAt: new Date().toISOString().split('T')[0] }
                : q
        ));
        setRespondingTo(null);
        setResponse('');
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Perguntas e Respostas</h1>
                <p className="text-gray-600 mt-1">Responda dúvidas dos seus clientes</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-card text-center">
                    <p className="text-2xl font-bold text-[#D4AF37]">{pendingCount}</p>
                    <p className="text-sm text-gray-500">Pendentes</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-card text-center">
                    <p className="text-2xl font-bold text-[#45A049]">
                        {questions.filter(q => q.answer).length}
                    </p>
                    <p className="text-sm text-gray-500">Respondidas</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-card text-center">
                    <p className="text-2xl font-bold text-gray-900">{questions.length}</p>
                    <p className="text-sm text-gray-500">Total</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2">
                {(['todas', 'pendentes', 'respondidas'] as const).map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${filter === f
                                ? 'bg-[#E25352] text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {f}
                        {f === 'pendentes' && pendingCount > 0 && (
                            <span className="ml-2 px-1.5 py-0.5 bg-white/20 rounded-full text-xs">
                                {pendingCount}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Questions List */}
            <div className="space-y-4">
                {filteredQuestions.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-2xl shadow-card">
                        <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">Nenhuma pergunta encontrada</p>
                    </div>
                ) : (
                    filteredQuestions.map((q) => (
                        <div key={q.id} className="bg-white rounded-2xl p-6 shadow-card">
                            {/* Question */}
                            <div className="flex items-start gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-sm">
                                    ?
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-gray-900">{q.question}</p>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Por {q.author} • {new Date(q.createdAt).toLocaleDateString('pt-BR')}
                                    </p>
                                </div>
                                {q.answer ? (
                                    <span className="flex items-center gap-1 text-xs text-[#45A049] bg-[#45A049]/10 px-2 py-1 rounded-full">
                                        <Check className="w-3 h-3" />
                                        Respondida
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-1 text-xs text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-1 rounded-full">
                                        <Clock className="w-3 h-3" />
                                        Pendente
                                    </span>
                                )}
                            </div>

                            {/* Answer */}
                            {q.answer && (
                                <div className="ml-11 p-4 bg-[#E25352]/5 border-l-2 border-[#E25352] rounded-r-xl">
                                    <p className="text-sm text-gray-700">{q.answer}</p>
                                    <p className="text-xs text-gray-500 mt-2">
                                        Respondido em {q.answeredAt && new Date(q.answeredAt).toLocaleDateString('pt-BR')}
                                    </p>
                                </div>
                            )}

                            {/* Response Form */}
                            {!q.answer && respondingTo === q.id && (
                                <div className="ml-11 mt-4">
                                    <textarea
                                        value={response}
                                        onChange={(e) => setResponse(e.target.value)}
                                        placeholder="Digite sua resposta..."
                                        rows={3}
                                        className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none resize-none text-sm"
                                    />
                                    <div className="flex justify-end gap-2 mt-2">
                                        <button
                                            onClick={() => setRespondingTo(null)}
                                            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            onClick={() => handleRespond(q.id)}
                                            disabled={!response.trim()}
                                            className="flex items-center gap-2 px-4 py-2 bg-[#E25352] hover:bg-[#C94544] disabled:bg-gray-300 text-white text-sm rounded-lg font-medium"
                                        >
                                            <Send className="w-4 h-4" />
                                            Responder
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Respond Button */}
                            {!q.answer && respondingTo !== q.id && (
                                <div className="ml-11 mt-4">
                                    <button
                                        onClick={() => setRespondingTo(q.id)}
                                        className="flex items-center gap-2 text-sm text-[#E25352] hover:text-[#C94544] font-medium"
                                    >
                                        <MessageCircle className="w-4 h-4" />
                                        Responder pergunta
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
