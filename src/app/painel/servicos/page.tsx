'use client';

import { useState } from 'react';
import {
    Sparkles, Plus, Edit2, Trash2, GripVertical, Clock,
    Star, Gift, Check
} from 'lucide-react';
import { MassageService, MassageSpecialty, SPECIALTY_LABELS, formatDuration, formatPrice } from '@/types/profile';

// Mock services data
const initialServices: MassageService[] = [
    { id: '1', name: 'Massagem Tântrica', category: 'tantrica', duration: 60, price: 600, isHighlight: true, description: 'Massagem integral sensorial focada em bem-estar' },
    { id: '2', name: 'Massagem Tântrica Completa', category: 'tantrica', duration: 90, price: 850, description: 'Sessão completa com todos os protocolos' },
    { id: '3', name: 'Massagem Tântrica Premium', category: 'tantrica', duration: 120, price: 1100, description: 'Sessão premium com terapias complementares' },
    { id: '4', name: 'Kundalini Despertamento', category: 'kundalini', duration: 60, price: 500, description: 'Ativação energética dos chakras' },
    { id: '5', name: 'Massagem Nuru', category: 'nuru', duration: 90, price: 900, description: 'Massagem corporal com gel especial' },
];

const specialtyOptions: { value: MassageSpecialty; label: string }[] = [
    { value: 'tantrica', label: 'Massagem Tântrica' },
    { value: 'nuru', label: 'Massagem Nuru' },
    { value: 'sensorial', label: 'Massagem Sensorial' },
    { value: 'relaxante', label: 'Massagem Relaxante' },
    { value: 'kundalini', label: 'Kundalini' },
    { value: 'holistico', label: 'Holística' },
    { value: 'ayurvedica', label: 'Ayurvédica' },
    { value: 'lingam_yoni', label: 'Lingam/Yoni' },
    { value: 'constelacao', label: 'Constelações' },
    { value: 'registros_akashicos', label: 'Registros Akáshicos' },
];

const durationOptions = [30, 45, 60, 90, 120, 150, 180];

interface ServiceFormData {
    name: string;
    category: MassageSpecialty;
    duration: number;
    price: number;
    description: string;
    isHighlight: boolean;
    isPackage: boolean;
    sessions?: number;
}

const emptyForm: ServiceFormData = {
    name: '',
    category: 'tantrica',
    duration: 60,
    price: 0,
    description: '',
    isHighlight: false,
    isPackage: false,
};

export default function ServicosPage() {
    const [services, setServices] = useState<MassageService[]>(initialServices);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingService, setEditingService] = useState<MassageService | null>(null);
    const [formData, setFormData] = useState<ServiceFormData>(emptyForm);
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

    const openAddModal = () => {
        setEditingService(null);
        setFormData(emptyForm);
        setIsModalOpen(true);
    };

    const openEditModal = (service: MassageService) => {
        setEditingService(service);
        setFormData({
            name: service.name,
            category: service.category,
            duration: service.duration,
            price: service.price,
            description: service.description || '',
            isHighlight: service.isHighlight || false,
            isPackage: service.isPackage || false,
            sessions: service.sessions,
        });
        setIsModalOpen(true);
    };

    const handleSave = () => {
        if (!formData.name || !formData.price) return;

        const newService: MassageService = {
            id: editingService?.id || Date.now().toString(),
            name: formData.name,
            category: formData.category,
            duration: formData.duration,
            price: formData.price,
            description: formData.description,
            isHighlight: formData.isHighlight,
            isPackage: formData.isPackage,
            sessions: formData.isPackage ? formData.sessions : undefined,
        };

        if (editingService) {
            setServices(services.map(s => s.id === editingService.id ? newService : s));
        } else {
            setServices([...services, newService]);
        }

        setIsModalOpen(false);
        setFormData(emptyForm);
    };

    const handleDelete = (id: string) => {
        setServices(services.filter(s => s.id !== id));
        setDeleteConfirm(null);
    };

    const toggleHighlight = (id: string) => {
        setServices(services.map(s => ({
            ...s,
            isHighlight: s.id === id ? !s.isHighlight : s.isHighlight
        })));
    };

    const regularServices = services.filter(s => !s.isPackage);
    const packages = services.filter(s => s.isPackage);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Sparkles className="w-7 h-7 text-[#4A2C6A]" />
                        Meus Serviços
                    </h1>
                    <p className="text-gray-600 mt-1">Gerencie seus serviços, durações e preços</p>
                </div>
                <button
                    onClick={openAddModal}
                    className="flex items-center gap-2 px-4 py-2.5 bg-[#4A2C6A] hover:bg-[#3A1C5A] text-white rounded-xl font-semibold transition-colors"
                >
                    <Plus className="w-5 h-5" />
                    Novo Serviço
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500">Total Serviços</p>
                    <p className="text-2xl font-bold text-gray-900">{services.length}</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500">Menor Preço</p>
                    <p className="text-2xl font-bold text-[#4A2C6A]">
                        {formatPrice(Math.min(...services.map(s => s.price)))}
                    </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500">Maior Preço</p>
                    <p className="text-2xl font-bold text-[#4A2C6A]">
                        {formatPrice(Math.max(...services.map(s => s.price)))}
                    </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500">Preço Médio</p>
                    <p className="text-2xl font-bold text-gray-900">
                        {formatPrice(Math.round(services.reduce((a, b) => a + b.price, 0) / services.length))}
                    </p>
                </div>
            </div>

            {/* Services List */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-900">Serviços Disponíveis</h2>
                </div>

                <div className="divide-y divide-gray-100">
                    {regularServices.map((service) => (
                        <div key={service.id} className="p-4 hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="text-gray-300 cursor-grab">
                                    <GripVertical className="w-5 h-5" />
                                </div>

                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-semibold text-gray-900">{service.name}</h3>
                                        {service.isHighlight && (
                                            <span className="px-2 py-0.5 bg-[#D4AF37] text-white text-xs rounded-full font-medium flex items-center gap-1">
                                                <Star className="w-3 h-3" />
                                                Destaque
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <Sparkles className="w-3 h-3" />
                                            {SPECIALTY_LABELS[service.category]}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {formatDuration(service.duration)}
                                        </span>
                                    </div>
                                    {service.description && (
                                        <p className="text-sm text-gray-500 mt-1">{service.description}</p>
                                    )}
                                </div>

                                <div className="text-right">
                                    <p className="text-lg font-bold text-[#4A2C6A]">{formatPrice(service.price)}</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => toggleHighlight(service.id)}
                                        className={`p-2 rounded-lg transition-colors ${service.isHighlight
                                                ? 'bg-[#D4AF37]/10 text-[#D4AF37]'
                                                : 'bg-gray-100 text-gray-400 hover:text-[#D4AF37]'
                                            }`}
                                        title={service.isHighlight ? "Remover destaque" : "Destacar serviço"}
                                    >
                                        <Star className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => openEditModal(service)}
                                        className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => setDeleteConfirm(service.id)}
                                        className="p-2 bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600 rounded-lg transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Delete Confirmation */}
                            {deleteConfirm === service.id && (
                                <div className="mt-3 p-3 bg-red-50 rounded-lg flex items-center justify-between">
                                    <p className="text-sm text-red-700">Excluir este serviço?</p>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => setDeleteConfirm(null)}
                                            className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            onClick={() => handleDelete(service.id)}
                                            className="px-3 py-1 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700"
                                        >
                                            Excluir
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Packages */}
            {packages.length > 0 && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
                    <div className="p-6 border-b border-gray-100">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                            <Gift className="w-5 h-5 text-[#D4AF37]" />
                            Pacotes Promocionais
                        </h2>
                    </div>

                    <div className="divide-y divide-gray-100">
                        {packages.map((pkg) => (
                            <div key={pkg.id} className="p-4 hover:bg-gray-50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="text-gray-300 cursor-grab">
                                        <GripVertical className="w-5 h-5" />
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900">{pkg.name}</h3>
                                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                                            <span>{pkg.sessions} sessões</span>
                                            <span className="text-[#45A049]">Economia de 10%</span>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <p className="text-lg font-bold text-[#4A2C6A]">{formatPrice(pkg.price)}</p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => openEditModal(pkg)}
                                            className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => setDeleteConfirm(pkg.id)}
                                            className="p-2 bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600 rounded-lg transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Add Package CTA */}
            <button
                onClick={() => {
                    setFormData({ ...emptyForm, isPackage: true, sessions: 4 });
                    setEditingService(null);
                    setIsModalOpen(true);
                }}
                className="w-full p-4 border-2 border-dashed border-gray-300 hover:border-[#D4AF37] rounded-xl text-gray-500 hover:text-[#D4AF37] transition-colors flex items-center justify-center gap-2"
            >
                <Gift className="w-5 h-5" />
                Criar Pacote Promocional
            </button>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900">
                                {editingService ? 'Editar Serviço' : formData.isPackage ? 'Novo Pacote' : 'Novo Serviço'}
                            </h2>
                        </div>

                        <div className="p-6 space-y-4">
                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Nome do {formData.isPackage ? 'Pacote' : 'Serviço'} *
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder={formData.isPackage ? "Ex: Pacote Transformação" : "Ex: Massagem Tântrica"}
                                    className="w-full h-11 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#4A2C6A] focus:border-transparent"
                                />
                            </div>

                            {/* Category */}
                            {!formData.isPackage && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Categoria *
                                    </label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value as MassageSpecialty })}
                                        className="w-full h-11 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#4A2C6A] focus:border-transparent"
                                    >
                                        {specialtyOptions.map(opt => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            {/* Duration & Price */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Duração *
                                    </label>
                                    <select
                                        value={formData.duration}
                                        onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                                        className="w-full h-11 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#4A2C6A] focus:border-transparent"
                                    >
                                        {durationOptions.map(dur => (
                                            <option key={dur} value={dur}>{formatDuration(dur)}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Preço (R$) *
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.price || ''}
                                        onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                                        placeholder="600"
                                        className="w-full h-11 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#4A2C6A] focus:border-transparent"
                                    />
                                </div>
                            </div>

                            {/* Sessions (for packages) */}
                            {formData.isPackage && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Número de Sessões *
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.sessions || ''}
                                        onChange={(e) => setFormData({ ...formData, sessions: parseInt(e.target.value) || 0 })}
                                        placeholder="4"
                                        min={2}
                                        className="w-full h-11 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#4A2C6A] focus:border-transparent"
                                    />
                                </div>
                            )}

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Descrição
                                </label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Descreva o serviço brevemente..."
                                    rows={3}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#4A2C6A] focus:border-transparent resize-none"
                                />
                            </div>

                            {/* Highlight */}
                            {!formData.isPackage && (
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.isHighlight}
                                        onChange={(e) => setFormData({ ...formData, isHighlight: e.target.checked })}
                                        className="w-5 h-5 rounded text-[#D4AF37] focus:ring-[#D4AF37]"
                                    />
                                    <span className="text-gray-700">Destacar este serviço no perfil</span>
                                </label>
                            )}
                        </div>

                        <div className="p-6 border-t border-gray-100 flex gap-3">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="flex-1 h-11 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={!formData.name || !formData.price}
                                className="flex-1 h-11 bg-[#4A2C6A] hover:bg-[#3A1C5A] text-white rounded-xl font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                <Check className="w-5 h-5" />
                                Salvar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
