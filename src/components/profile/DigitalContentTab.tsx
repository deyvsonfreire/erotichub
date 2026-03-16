'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { getDigitalPostsBySlug } from '@/data/mockProfiles';
import { DigitalPost, DigitalSubscriptionPlan } from '@/types/profile';

type ContentAccessState = 'visitante' | 'nao-assinante' | 'assinante';

interface DigitalContentTabProps {
    profileSlug: string;
    hasDigitalModule: boolean;
    isVerified: boolean;
    accessState: ContentAccessState;
    subscribedSuccess?: boolean;
    defaultPlan?: DigitalSubscriptionPlan;
}

const STORAGE_PREFIX = 'digital_plan:';

function readPlanFromStorage(profileSlug: string) {
    if (typeof window === 'undefined') return undefined;
    try {
        const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${profileSlug}`);
        if (!raw) return undefined;
        const parsed = JSON.parse(raw) as DigitalSubscriptionPlan;
        return parsed?.profileSlug === profileSlug ? parsed : undefined;
    } catch {
        return undefined;
    }
}

function formatCurrency(value: number) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value);
}

export default function DigitalContentTab({
    profileSlug,
    hasDigitalModule,
    isVerified,
    accessState,
    subscribedSuccess = false,
    defaultPlan,
}: DigitalContentTabProps) {
    const [plan] = useState<DigitalSubscriptionPlan | undefined>(() => {
        return readPlanFromStorage(profileSlug) ?? defaultPlan;
    });
    const [reportedPostId, setReportedPostId] = useState<string | null>(null);

    const subscriberCount = plan?.subscriberCount ?? defaultPlan?.subscriberCount ?? 0;
    const posts = useMemo<DigitalPost[]>(
        () => getDigitalPostsBySlug(profileSlug).filter(post => post.active),
        [profileSlug]
    );
    const planIsVisible = useMemo(() => {
        return Boolean(hasDigitalModule && isVerified && plan?.active);
    }, [hasDigitalModule, isVerified, plan?.active]);

    return (
        <>
            <div className="bg-gradient-to-r from-[#4A2C6A] to-[#E25352] rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold mb-1">Conteúdo Digital Exclusivo</h2>
                        <p className="text-white/80 text-sm">
                            Acompanhe fotos e vídeos publicados apenas para assinantes deste perfil.
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-white/70">Assinantes</p>
                        <p className="text-2xl font-bold">{subscriberCount}</p>
                    </div>
                </div>
            </div>

            {planIsVisible ? (
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="mb-5 p-4 rounded-xl bg-gray-50 border border-gray-200">
                        <p className="text-xs uppercase tracking-wide text-gray-500 mb-2">Simulação de acesso</p>
                        <div className="flex flex-wrap gap-2">
                            <Link
                                href={`/perfil/${profileSlug}?tab=conteudo&access=visitante`}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${accessState === 'visitante'
                                    ? 'bg-[#4A2C6A] text-white'
                                    : 'bg-white border border-gray-200 text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                Visitante
                            </Link>
                            <Link
                                href={`/perfil/${profileSlug}?tab=conteudo&access=nao-assinante`}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${accessState === 'nao-assinante'
                                    ? 'bg-[#4A2C6A] text-white'
                                    : 'bg-white border border-gray-200 text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                Logado não assinante
                            </Link>
                            <Link
                                href={`/perfil/${profileSlug}?tab=conteudo&access=assinante`}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${accessState === 'assinante'
                                    ? 'bg-[#4A2C6A] text-white'
                                    : 'bg-white border border-gray-200 text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                Assinante
                            </Link>
                        </div>
                    </div>

                    {subscribedSuccess && (
                        <div className="mb-5 rounded-xl border border-[#45A049]/20 bg-[#45A049]/10 p-4">
                            <p className="text-sm font-semibold text-[#2F6B32]">Assinatura confirmada com sucesso</p>
                            <p className="text-xs text-[#2F6B32]/80 mt-1">
                                Seu acesso foi liberado. Agora você já pode visualizar o feed completo.
                            </p>
                        </div>
                    )}

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">{plan?.name}</h3>
                            <p className="text-gray-600 text-sm">
                                {plan?.description}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-500">A partir de</p>
                            <p className="text-2xl font-bold text-[#4A2C6A]">
                                {formatCurrency(plan?.priceMonthly ?? 0)}/mês
                            </p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {posts.map((post) => (
                            <div key={post.id} className="rounded-2xl overflow-hidden border border-gray-100 bg-white">
                                <div className="aspect-[4/5] relative">
                                    <div className={`absolute inset-0 ${post.mediaType === 'foto' ? 'bg-gradient-to-br from-[#4A2C6A] to-[#6B3FA0]' : 'bg-gradient-to-br from-[#E25352] to-[#C94544]'}`} />
                                    {accessState !== 'assinante' && post.subscribersOnly && (
                                        <div className="absolute inset-0 bg-white/20 backdrop-blur-sm" />
                                    )}
                                    <div className="absolute top-3 left-3">
                                        <span className="px-2 py-1 rounded-full text-[11px] font-medium bg-black/50 text-white">
                                            {post.mediaType === 'foto' ? 'Foto' : 'Vídeo'}
                                        </span>
                                    </div>
                                    <div className="absolute inset-0 flex items-end p-3">
                                        <span className="text-xs font-medium bg-black/40 text-white px-2 py-1 rounded-full">
                                            {accessState === 'assinante' || !post.subscribersOnly ? 'Conteúdo desbloqueado' : 'Assine para desbloquear'}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-3 space-y-2">
                                    <p className="text-sm font-semibold text-gray-900 line-clamp-1">{post.title}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-gray-500">
                                            {new Date(post.publishedAt).toLocaleDateString('pt-BR')}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => setReportedPostId(post.id)}
                                            className="text-xs text-[#E25352] hover:underline"
                                        >
                                            Denunciar conteúdo
                                        </button>
                                    </div>
                                    {reportedPostId === post.id && (
                                        <p className="text-xs text-[#2F6B32]">
                                            Denúncia registrada para análise da moderação.
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                    {posts.length === 0 && (
                        <div className="mt-4 p-4 rounded-xl border border-gray-100 bg-gray-50 text-sm text-gray-600">
                            Nenhum conteúdo ativo publicado para este perfil no momento.
                        </div>
                    )}
                    <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        {accessState === 'visitante' && (
                            <>
                                <div className="text-sm text-gray-600">
                                    Faça login para assinar e desbloquear conteúdos exclusivos desta profissional.
                                </div>
                                <Link
                                    href={`/perfil/${profileSlug}?tab=conteudo&access=nao-assinante`}
                                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#E25352] hover:bg-[#C94544] text-white font-semibold transition-colors"
                                >
                                    Entrar para assinar
                                </Link>
                            </>
                        )}
                        {accessState === 'nao-assinante' && (
                            <>
                                <div className="text-sm text-gray-600">
                                    Sua assinatura renova automaticamente e pode ser cancelada a qualquer momento.
                                </div>
                                <Link
                                    href={`/perfil/${profileSlug}?tab=conteudo&access=assinante&subscribed=1`}
                                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#4A2C6A] hover:bg-[#3A1C5A] text-white font-semibold transition-colors"
                                >
                                    Assinar Conteúdo Digital
                                </Link>
                            </>
                        )}
                        {accessState === 'assinante' && (
                            <div className="w-full p-4 rounded-xl bg-[#45A049]/10 border border-[#45A049]/20 text-[#2F6B32] text-sm font-medium">
                                Assinatura ativa. Conteúdo desbloqueado para este perfil.
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-2xl p-6 shadow-card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Conteúdo digital ainda não disponível</h3>
                    <p className="text-gray-600 text-sm mb-4">
                        Esta profissional ainda não ativou o módulo de conteúdo digital. Em breve você poderá assinar conteúdos exclusivos diretamente por aqui.
                    </p>
                </div>
            )}
        </>
    );
}
