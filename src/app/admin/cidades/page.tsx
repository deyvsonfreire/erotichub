'use client';

import { useState } from 'react';
import { MapPin, Plus, Edit, Users, Eye } from 'lucide-react';

const initialCities = [
    { id: '1', name: 'Recife', state: 'PE', profiles: 280, views: 45000, active: true },
    { id: '2', name: 'Olinda', state: 'PE', profiles: 45, views: 8500, active: true },
    { id: '3', name: 'Jaboatão', state: 'PE', profiles: 32, views: 5200, active: true },
    { id: '4', name: 'Caruaru', state: 'PE', profiles: 28, views: 4100, active: true },
    { id: '5', name: 'Petrolina', state: 'PE', profiles: 22, views: 3800, active: true },
    { id: '6', name: 'João Pessoa', state: 'PB', profiles: 95, views: 18000, active: true },
    { id: '7', name: 'Natal', state: 'RN', profiles: 88, views: 16500, active: true },
    { id: '8', name: 'Fortaleza', state: 'CE', profiles: 125, views: 28000, active: true },
    { id: '9', name: 'Maceió', state: 'AL', profiles: 65, views: 12000, active: true },
    { id: '10', name: 'Aracaju', state: 'SE', profiles: 35, views: 6500, active: true },
];

const states = ['PE', 'PB', 'RN', 'CE', 'AL', 'SE', 'BA', 'PI', 'MA'];

export default function AdminCidadesPage() {
    const [cities, setCities] = useState(initialCities);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newCity, setNewCity] = useState({ name: '', state: 'PE' });

    const toggleActive = (id: string) => {
        setCities(prev => prev.map(c =>
            c.id === id ? { ...c, active: !c.active } : c
        ));
    };

    const addCity = () => {
        if (newCity.name.trim()) {
            setCities(prev => [...prev, {
                id: String(Date.now()),
                name: newCity.name,
                state: newCity.state,
                profiles: 0,
                views: 0,
                active: true
            }]);
            setNewCity({ name: '', state: 'PE' });
            setShowAddForm(false);
        }
    };

    const totalProfiles = cities.reduce((acc, c) => acc + c.profiles, 0);
    const totalViews = cities.reduce((acc, c) => acc + c.views, 0);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Cidades</h1>
                    <p className="text-gray-600 mt-1">Gerencie a cobertura geográfica</p>
                </div>
                <button
                    onClick={() => setShowAddForm(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#E25352] hover:bg-[#C94544] text-white rounded-xl font-medium transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    Nova Cidade
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-card">
                    <div className="flex items-center gap-2 text-gray-500 mb-1">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">Cidades</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{cities.length}</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-card">
                    <div className="flex items-center gap-2 text-gray-500 mb-1">
                        <Users className="w-4 h-4" />
                        <span className="text-sm">Profissionais</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{totalProfiles}</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-card">
                    <div className="flex items-center gap-2 text-gray-500 mb-1">
                        <Eye className="w-4 h-4" />
                        <span className="text-sm">Views/mês</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{(totalViews / 1000).toFixed(0)}k</p>
                </div>
            </div>

            {/* Add Form */}
            {showAddForm && (
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Adicionar Cidade</h2>
                    <div className="flex gap-4">
                        <input
                            type="text"
                            placeholder="Nome da cidade"
                            value={newCity.name}
                            onChange={(e) => setNewCity({ ...newCity, name: e.target.value })}
                            className="flex-1 h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] focus:ring-2 focus:ring-[#E25352]/20 outline-none"
                        />
                        <select
                            value={newCity.state}
                            onChange={(e) => setNewCity({ ...newCity, state: e.target.value })}
                            className="h-12 px-4 rounded-xl border border-gray-200 focus:border-[#E25352] outline-none"
                        >
                            {states.map(s => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                        <button
                            onClick={() => setShowAddForm(false)}
                            className="px-4 py-2 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={addCity}
                            className="px-6 py-2 bg-[#45A049] hover:bg-[#3A8A3E] text-white rounded-xl font-medium transition-colors"
                        >
                            Adicionar
                        </button>
                    </div>
                </div>
            )}

            {/* Cities Table */}
            <div className="bg-white rounded-2xl shadow-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Cidade</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Estado</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Profissionais</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Views/mês</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                                <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {cities.map((city) => (
                                <tr key={city.id} className={!city.active ? 'opacity-50' : ''}>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-[#E25352]" />
                                            <span className="font-medium text-gray-900">{city.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-700">{city.state}</td>
                                    <td className="px-6 py-4 text-gray-700">{city.profiles}</td>
                                    <td className="px-6 py-4 text-gray-700">{city.views.toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => toggleActive(city.id)}
                                            className={`px-2 py-1 rounded-full text-xs font-medium ${city.active
                                                    ? 'bg-[#45A049]/10 text-[#45A049]'
                                                    : 'bg-gray-100 text-gray-500'
                                                }`}
                                        >
                                            {city.active ? 'Ativa' : 'Inativa'}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button className="p-2 text-gray-400 hover:text-[#4A2C6A] transition-colors">
                                                <Edit className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
