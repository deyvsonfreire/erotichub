'use client';

import { Clock, Sparkles, Gift } from 'lucide-react';
import { MassageService, SPECIALTY_LABELS, formatDuration, formatPrice } from '@/types/profile';

interface MassageServicesTableProps {
    services: MassageService[];
    whatsappLink?: string;
}

export default function MassageServicesTable({ services, whatsappLink }: MassageServicesTableProps) {
    const regularServices = services.filter(s => !s.isPackage);
    const packages = services.filter(s => s.isPackage);

    return (
        <div className="space-y-6">
            {/* Regular Services */}
            <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#4A2C6A]" />
                    Serviços
                </h3>
                <div className="space-y-3">
                    {regularServices.map((service) => (
                        <div
                            key={service.id}
                            className={`p-4 rounded-xl border transition-all ${service.isHighlight
                                    ? 'bg-[#4A2C6A]/5 border-[#4A2C6A]/30'
                                    : 'bg-white border-gray-200 hover:border-[#4A2C6A]/30'
                                }`}
                        >
                            <div className="flex items-start justify-between mb-2">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-semibold text-gray-900">{service.name}</h4>
                                        {service.isHighlight && (
                                            <span className="px-2 py-0.5 bg-[#4A2C6A] text-white text-xs rounded-full font-medium">
                                                Destaque
                                            </span>
                                        )}
                                    </div>
                                    <span className="text-sm text-[#4A2C6A]">
                                        {SPECIALTY_LABELS[service.category]}
                                    </span>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-lg text-gray-900">{formatPrice(service.price)}</p>
                                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                                        <Clock className="w-3 h-3" />
                                        {formatDuration(service.duration)}
                                    </div>
                                </div>
                            </div>
                            {service.description && (
                                <p className="text-sm text-gray-600">{service.description}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Packages */}
            {packages.length > 0 && (
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Gift className="w-5 h-5 text-[#D4AF37]" />
                        Pacotes
                    </h3>
                    <div className="space-y-3">
                        {packages.map((pkg) => (
                            <div
                                key={pkg.id}
                                className="p-4 rounded-xl bg-gradient-to-br from-[#D4AF37]/10 to-[#D4AF37]/5 border border-[#D4AF37]/30"
                            >
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h4 className="font-semibold text-gray-900">{pkg.name}</h4>
                                        {pkg.sessions && (
                                            <span className="text-sm text-[#D4AF37]">{pkg.sessions} sessões</span>
                                        )}
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-lg text-gray-900">{formatPrice(pkg.price)}</p>
                                        <span className="text-xs text-[#45A049] font-medium">Economia de 10%</span>
                                    </div>
                                </div>
                                {pkg.description && (
                                    <p className="text-sm text-gray-600">{pkg.description}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* CTA */}
            {whatsappLink && (
                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-4 bg-[#45A049] hover:bg-[#3A8A3E] text-white text-center rounded-xl font-semibold transition-colors"
                >
                    Agendar Sessão
                </a>
            )}
        </div>
    );
}
