'use client';

import { useState } from 'react';
import { Save, Clock, Pause, Play } from 'lucide-react';

const days = ['segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado', 'domingo'];
const dayLabels: Record<string, string> = {
    segunda: 'Segunda-feira',
    terca: 'Terça-feira',
    quarta: 'Quarta-feira',
    quinta: 'Quinta-feira',
    sexta: 'Sexta-feira',
    sabado: 'Sábado',
    domingo: 'Domingo',
};

const initialSchedule: Record<string, { active: boolean; start: string; end: string }> = {
    segunda: { active: true, start: '10:00', end: '22:00' },
    terca: { active: true, start: '10:00', end: '22:00' },
    quarta: { active: true, start: '10:00', end: '22:00' },
    quinta: { active: true, start: '10:00', end: '22:00' },
    sexta: { active: true, start: '10:00', end: '02:00' },
    sabado: { active: true, start: '10:00', end: '02:00' },
    domingo: { active: true, start: '14:00', end: '22:00' },
};

export default function AgendaPage() {
    const [schedule, setSchedule] = useState(initialSchedule);
    const [isOnline, setIsOnline] = useState(true);
    const [isPaused, setIsPaused] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        setIsSaving(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSaving(false);
        alert('Agenda salva com sucesso!');
    };

    const toggleDay = (day: string) => {
        setSchedule(prev => ({
            ...prev,
            [day]: { ...prev[day], active: !prev[day].active }
        }));
    };

    const updateTime = (day: string, field: 'start' | 'end', value: string) => {
        setSchedule(prev => ({
            ...prev,
            [day]: { ...prev[day], [field]: value }
        }));
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Agenda e Disponibilidade</h1>
                    <p className="text-gray-600 mt-1">Configure seus horários de atendimento</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-6 py-2 bg-[#E25352] hover:bg-[#C94544] disabled:bg-gray-300 text-white rounded-xl font-semibold transition-colors"
                >
                    {isSaving ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <Save className="w-4 h-4" />
                    )}
                    Salvar
                </button>
            </div>

            {/* Status Cards */}
            <div className="grid md:grid-cols-2 gap-4">
                {/* Online Status */}
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold text-gray-900">Status Online</h3>
                            <p className="text-sm text-gray-500 mt-1">
                                {isOnline ? 'Você aparece como online para clientes' : 'Você está offline'}
                            </p>
                        </div>
                        <button
                            onClick={() => setIsOnline(!isOnline)}
                            className={`relative w-14 h-7 rounded-full transition-colors ${isOnline ? 'bg-[#45A049]' : 'bg-gray-300'
                                }`}
                        >
                            <span
                                className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${isOnline ? 'left-8' : 'left-1'
                                    }`}
                            />
                        </button>
                    </div>
                </div>

                {/* Pause Mode */}
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold text-gray-900">Modo Pausa</h3>
                            <p className="text-sm text-gray-500 mt-1">
                                {isPaused ? 'Atendimentos pausados temporariamente' : 'Atendimentos ativos'}
                            </p>
                        </div>
                        <button
                            onClick={() => setIsPaused(!isPaused)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-colors ${isPaused
                                    ? 'bg-[#D4AF37] text-white'
                                    : 'border border-gray-200 text-gray-700 hover:border-[#D4AF37] hover:text-[#D4AF37]'
                                }`}
                        >
                            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                            {isPaused ? 'Retomar' : 'Pausar'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Weekly Schedule */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
                <div className="flex items-center gap-2 mb-6">
                    <Clock className="w-5 h-5 text-[#E25352]" />
                    <h2 className="text-lg font-semibold text-gray-900">Horários Semanais</h2>
                </div>

                <div className="space-y-4">
                    {days.map(day => (
                        <div
                            key={day}
                            className={`flex items-center gap-4 p-4 rounded-xl transition-colors ${schedule[day].active ? 'bg-gray-50' : 'bg-gray-100/50'
                                }`}
                        >
                            {/* Toggle */}
                            <button
                                onClick={() => toggleDay(day)}
                                className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${schedule[day].active
                                        ? 'bg-[#E25352] border-[#E25352] text-white'
                                        : 'border-gray-300'
                                    }`}
                            >
                                {schedule[day].active && '✓'}
                            </button>

                            {/* Day Label */}
                            <span className={`w-32 font-medium ${schedule[day].active ? 'text-gray-900' : 'text-gray-400'
                                }`}>
                                {dayLabels[day]}
                            </span>

                            {/* Time Inputs */}
                            {schedule[day].active ? (
                                <div className="flex items-center gap-2 flex-1">
                                    <input
                                        type="time"
                                        value={schedule[day].start}
                                        onChange={(e) => updateTime(day, 'start', e.target.value)}
                                        className="h-10 px-3 rounded-lg border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                    />
                                    <span className="text-gray-400">até</span>
                                    <input
                                        type="time"
                                        value={schedule[day].end}
                                        onChange={(e) => updateTime(day, 'end', e.target.value)}
                                        className="h-10 px-3 rounded-lg border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                                    />
                                </div>
                            ) : (
                                <span className="text-gray-400 italic">Não atende</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Info */}
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                <p className="text-sm text-blue-800">
                    <strong>Dica:</strong> Manter horários atualizados ajuda os clientes a te encontrarem no momento certo
                    e melhora sua posição nas buscas.
                </p>
            </div>
        </div>
    );
}
