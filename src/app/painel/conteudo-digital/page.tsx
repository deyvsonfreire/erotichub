'use client';

import { useMemo, useState } from 'react';
import { Sparkles, Crown, Save, Image as ImageIcon, Video, Plus } from 'lucide-react';
import { getDigitalPostsBySlug, getDigitalSubscriptionPlanBySlug, getProfileBySlug } from '@/data/mockProfiles';
import { DigitalContentTag, DigitalMediaType, DigitalPost, DigitalSubscriptionPlan } from '@/types/profile';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DigitalPlan {
    profileSlug: string;
    name: string;
    description: string;
    price: string;
    currency: string;
    active: boolean;
    subscriberCount: number;
}

interface NewPostForm {
    title: string;
    mediaType: DigitalMediaType;
    mediaUrl: string;
    tag: DigitalContentTag;
    subscribersOnly: boolean;
    consentAccepted: boolean;
}

type ActiveTab = 'plano' | 'posts' | 'relatorios';

const PANEL_PROFILE_SLUG = 'brenda-marinho';
const STORAGE_PREFIX = 'digital_plan:';
const STORAGE_POSTS_PREFIX = 'digital_posts:';
const PROFILE_SCENARIOS = [
    'brenda-marinho',
    'amanda-ferrari',
    'julia-santana',
    'fernanda-lima',
    'cintia-ferrari',
    'marina-holistic',
    'luana-sensorial',
];

function parsePrice(value: string) {
    const normalized = value.replace(/\./g, '').replace(',', '.').trim();
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : NaN;
}

function readStoredPlan(profileSlug: string) {
    if (typeof window === 'undefined') return undefined;
    try {
        const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${profileSlug}`);
        if (!raw) return undefined;
        return JSON.parse(raw) as DigitalSubscriptionPlan;
    } catch {
        return undefined;
    }
}

function readStoredPosts(profileSlug: string) {
    if (typeof window === 'undefined') return undefined;
    try {
        const raw = window.localStorage.getItem(`${STORAGE_POSTS_PREFIX}${profileSlug}`);
        if (!raw) return undefined;
        return JSON.parse(raw) as DigitalPost[];
    } catch {
        return undefined;
    }
}

const TAG_LABELS: Record<DigitalContentTag, string> = {
    sensual: 'Sensual',
    nudez_explicita: 'Nudez explícita',
    fetichista: 'Fetichista',
};

const RISK_LABELS: Record<DigitalContentTag, string> = {
    sensual: 'Risco normal',
    nudez_explicita: 'Risco moderado',
    fetichista: 'Revisão obrigatória',
};

export default function ConteudoDigitalPage() {
    const [currentProfileSlug, setCurrentProfileSlug] = useState(PANEL_PROFILE_SLUG);
    const defaultPlan = getDigitalSubscriptionPlanBySlug(currentProfileSlug);
    const [plan, setPlan] = useState<DigitalPlan>(() => {
        const stored = readStoredPlan(PANEL_PROFILE_SLUG);
        const initialPlan = stored ?? defaultPlan;
        return {
            profileSlug: initialPlan?.profileSlug ?? PANEL_PROFILE_SLUG,
            name: initialPlan?.name ?? 'Clube VIP',
            description: initialPlan?.description ?? 'Acesso a fotos e vídeos exclusivos publicados toda semana.',
            price: initialPlan ? initialPlan.priceMonthly.toFixed(2).replace('.', ',') : '49,90',
            currency: initialPlan?.currency ?? 'BRL',
            active: initialPlan?.active ?? true,
            subscriberCount: initialPlan?.subscriberCount ?? 0,
        };
    });

    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [activeTab, setActiveTab] = useState<ActiveTab>('plano');
    const [posts, setPosts] = useState<DigitalPost[]>(() => {
        const storedPosts = readStoredPosts(PANEL_PROFILE_SLUG);
        return storedPosts ?? getDigitalPostsBySlug(PANEL_PROFILE_SLUG);
    });
    const [newPost, setNewPost] = useState<NewPostForm>({
        title: '',
        mediaType: 'foto',
        mediaUrl: '',
        tag: 'sensual',
        subscribersOnly: true,
        consentAccepted: false,
    });

    function handleChange<K extends keyof DigitalPlan>(key: K, value: DigitalPlan[K]) {
        setError('');
        setNotice('');
        setPlan(prev => ({ ...prev, [key]: value }));
    }

    function loadScenario(profileSlug: string) {
        const scenarioDefaultPlan = getDigitalSubscriptionPlanBySlug(profileSlug);
        const scenarioStoredPlan = readStoredPlan(profileSlug);
        const scenarioPlan = scenarioStoredPlan ?? scenarioDefaultPlan;
        const scenarioStoredPosts = readStoredPosts(profileSlug);
        const scenarioPosts = scenarioStoredPosts ?? getDigitalPostsBySlug(profileSlug);

        setCurrentProfileSlug(profileSlug);
        setPlan({
            profileSlug: scenarioPlan?.profileSlug ?? profileSlug,
            name: scenarioPlan?.name ?? 'Clube VIP',
            description: scenarioPlan?.description ?? 'Acesso a fotos e vídeos exclusivos publicados toda semana.',
            price: scenarioPlan ? scenarioPlan.priceMonthly.toFixed(2).replace('.', ',') : '49,90',
            currency: scenarioPlan?.currency ?? 'BRL',
            active: scenarioPlan?.active ?? true,
            subscriberCount: scenarioPlan?.subscriberCount ?? 0,
        });
        setPosts(scenarioPosts);
        setError('');
        setNotice('');
    }

    function resetScenario() {
        window.localStorage.removeItem(`${STORAGE_PREFIX}${currentProfileSlug}`);
        window.localStorage.removeItem(`${STORAGE_POSTS_PREFIX}${currentProfileSlug}`);
        loadScenario(currentProfileSlug);
    }

    async function handleSave() {
        const numericPrice = parsePrice(plan.price);

        if (!plan.name.trim() || !plan.description.trim() || !plan.price.trim()) {
            setError('Preencha todos os campos obrigatórios.');
            return;
        }

        if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
            setError('Informe um valor mensal válido maior que zero.');
            return;
        }

        setIsSaving(true);
        const planToSave: DigitalSubscriptionPlan = {
            profileSlug: currentProfileSlug,
            name: plan.name.trim(),
            description: plan.description.trim(),
            priceMonthly: numericPrice,
            currency: 'BRL',
            active: plan.active,
            subscriberCount: plan.subscriberCount,
            updatedAt: new Date().toISOString(),
        };
        window.localStorage.setItem(`${STORAGE_PREFIX}${currentProfileSlug}`, JSON.stringify(planToSave));
        await new Promise(resolve => setTimeout(resolve, 800));
        setNotice('Plano salvo com sucesso para o cenário selecionado.');
        setIsSaving(false);
    }

    const previewPrice = useMemo(() => {
        const numericPrice = parsePrice(plan.price);
        if (!Number.isFinite(numericPrice)) return '';
        return numericPrice.toFixed(2).replace('.', ',');
    }, [plan.price]);

    const activePostsCount = posts.filter(post => post.active).length;

    function handlePostFieldChange<K extends keyof NewPostForm>(key: K, value: NewPostForm[K]) {
        setError('');
        setNotice('');
        setNewPost(prev => ({ ...prev, [key]: value }));
    }

    function handleCreatePost() {
        if (!newPost.title.trim() || !newPost.mediaUrl.trim()) {
            setError('Preencha título e URL da mídia para publicar o post.');
            return;
        }

        if (!newPost.consentAccepted) {
            setError('Confirme o consentimento legal para publicar o post.');
            return;
        }

        const post: DigitalPost = {
            id: `post-${Date.now()}`,
            profileSlug: currentProfileSlug,
            title: newPost.title.trim(),
            mediaType: newPost.mediaType,
            mediaUrl: newPost.mediaUrl.trim(),
            tag: newPost.tag,
            subscribersOnly: newPost.subscribersOnly,
            active: true,
            publishedAt: new Date().toISOString(),
        };

        const nextPosts = [post, ...posts];
        setPosts(nextPosts);
        window.localStorage.setItem(`${STORAGE_POSTS_PREFIX}${currentProfileSlug}`, JSON.stringify(nextPosts));
        setNotice('Post publicado com sucesso no cenário atual.');
        setNewPost({
            title: '',
            mediaType: 'foto',
            mediaUrl: '',
            tag: 'sensual',
            subscribersOnly: true,
            consentAccepted: false,
        });
    }

    function handleEditPostTitle(postId: string, title: string) {
        const nextPosts = posts.map(post => post.id === postId ? { ...post, title } : post);
        setPosts(nextPosts);
        window.localStorage.setItem(`${STORAGE_POSTS_PREFIX}${currentProfileSlug}`, JSON.stringify(nextPosts));
    }

    function handleTogglePostActive(postId: string) {
        const nextPosts = posts.map(post => post.id === postId ? { ...post, active: !post.active } : post);
        setPosts(nextPosts);
        window.localStorage.setItem(`${STORAGE_POSTS_PREFIX}${currentProfileSlug}`, JSON.stringify(nextPosts));
    }

    const reportsSeries = useMemo(() => ([
        { week: 'Sem 1', assinantes: Math.max(0, plan.subscriberCount - 18) },
        { week: 'Sem 2', assinantes: Math.max(0, plan.subscriberCount - 12) },
        { week: 'Sem 3', assinantes: Math.max(0, plan.subscriberCount - 7) },
        { week: 'Sem 4', assinantes: plan.subscriberCount },
    ]), [plan.subscriberCount]);

    const estimatedMonthlyRevenue = useMemo(() => {
        const value = parsePrice(plan.price);
        if (!Number.isFinite(value)) return 0;
        return value * plan.subscriberCount;
    }, [plan.price, plan.subscriberCount]);

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Sparkles className="w-7 h-7 text-[#4A2C6A]" />
                        Conteúdo Digital
                    </h1>
                    <p className="text-gray-600 mt-1">
                        Configure seu plano de assinatura para monetizar conteúdos exclusivos.
                    </p>
                </div>
                {activeTab === 'plano' && (
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="inline-flex items-center gap-2 px-6 py-2 bg-[#4A2C6A] hover:bg-[#3A1C5A] disabled:bg-gray-300 text-white rounded-xl font-semibold transition-colors"
                    >
                        {isSaving ? (
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <Save className="w-4 h-4" />
                        )}
                        Salvar plano
                    </button>
                )}
            </div>
            <div className="flex flex-wrap gap-2">
                <button
                    onClick={() => setActiveTab('plano')}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${activeTab === 'plano'
                        ? 'bg-[#4A2C6A] text-white'
                        : 'bg-white border border-gray-200 text-gray-600 hover:text-gray-900'
                        }`}
                >
                    Plano de Assinatura
                </button>
                <button
                    onClick={() => setActiveTab('posts')}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${activeTab === 'posts'
                        ? 'bg-[#4A2C6A] text-white'
                        : 'bg-white border border-gray-200 text-gray-600 hover:text-gray-900'
                        }`}
                >
                    Meus Posts
                </button>
                <button
                    onClick={() => setActiveTab('relatorios')}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${activeTab === 'relatorios'
                        ? 'bg-[#4A2C6A] text-white'
                        : 'bg-white border border-gray-200 text-gray-600 hover:text-gray-900'
                        }`}
                >
                    Relatórios
                </button>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-4 flex flex-col md:flex-row md:items-center gap-3 md:justify-between">
                <div className="flex-1">
                    <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Cenário de homologação</p>
                    <div className="flex flex-col sm:flex-row gap-2">
                        <select
                            value={currentProfileSlug}
                            onChange={(e) => loadScenario(e.target.value)}
                            className="h-10 px-3 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4A2C6A] focus:border-[#4A2C6A]"
                        >
                            {PROFILE_SCENARIOS.map((slug) => (
                                <option key={slug} value={slug}>
                                    {getProfileBySlug(slug)?.name ?? slug}
                                </option>
                            ))}
                        </select>
                        <button
                            onClick={resetScenario}
                            className="h-10 px-4 rounded-xl border border-gray-200 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            Restaurar mocks do cenário
                        </button>
                    </div>
                </div>
                <div className="text-xs text-gray-500">
                    Perfil ativo: <span className="font-semibold text-gray-700">{getProfileBySlug(currentProfileSlug)?.name ?? currentProfileSlug}</span>
                </div>
            </div>
            {error && (
                <div className="rounded-xl border border-[#E25352]/20 bg-[#E25352]/5 px-4 py-3 text-sm text-[#E25352]">
                    {error}
                </div>
            )}
            {notice && (
                <div className="rounded-xl border border-[#45A049]/20 bg-[#45A049]/10 px-4 py-3 text-sm text-[#2F6B32]">
                    {notice}
                </div>
            )}
            {activeTab === 'plano' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl p-6 shadow-card">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-[#4A2C6A]/10 flex items-center justify-center">
                                    <Crown className="w-5 h-5 text-[#4A2C6A]" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900">Plano de Assinatura</h2>
                                    <p className="text-sm text-gray-600">
                                        Defina um plano simples para oferecer acesso ao seu conteúdo digital.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Nome do plano</label>
                                    <input
                                        type="text"
                                        value={plan.name}
                                        onChange={e => handleChange('name', e.target.value)}
                                        className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4A2C6A] focus:border-[#4A2C6A]"
                                        placeholder="Ex.: Conteúdo VIP, Clube Exclusivo"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Valor mensal</label>
                                    <div className="flex gap-2">
                                        <div className="w-24">
                                            <select
                                                value={plan.currency}
                                                onChange={e => handleChange('currency', e.target.value as DigitalPlan['currency'])}
                                                className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4A2C6A] focus:border-[#4A2C6A]"
                                            >
                                                <option value="BRL">BRL</option>
                                            </select>
                                        </div>
                                        <input
                                            type="text"
                                            value={plan.price}
                                            onChange={e => handleChange('price', e.target.value)}
                                            className="flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4A2C6A] focus:border-[#4A2C6A]"
                                            placeholder="Ex.: 49,90"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4 space-y-1">
                                <label className="text-sm font-medium text-gray-700">Descrição curta</label>
                                <textarea
                                    value={plan.description}
                                    onChange={e => handleChange('description', e.target.value)}
                                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm min-h-[80px] resize-none focus:outline-none focus:ring-2 focus:ring-[#4A2C6A] focus:border-[#4A2C6A]"
                                    placeholder="Explique em poucas palavras o que o assinante recebe."
                                />
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => handleChange('active', !plan.active)}
                                        className={`w-11 h-6 rounded-full flex items-center px-1 transition-colors ${plan.active ? 'bg-[#4A2C6A]' : 'bg-gray-300'
                                            }`}
                                    >
                                        <span
                                            className={`w-4 h-4 rounded-full bg-white shadow transform transition-transform ${plan.active ? 'translate-x-5' : 'translate-x-0'
                                                }`}
                                        />
                                    </button>
                                    <span className="text-sm text-gray-700">
                                        Plano ativo
                                    </span>
                                </div>
                                <p className="text-xs text-gray-500 max-w-xs text-right">
                                    Quando ativo, o plano pode ser exibido no seu perfil público na aba de conteúdo digital.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-white rounded-2xl p-5 shadow-card">
                            <h3 className="text-sm font-semibold text-gray-900 mb-2">Resumo</h3>
                            <p className="text-sm text-gray-600 mb-4">
                                Este é o plano que seus fãs verão quando abrirem a aba de conteúdo digital do seu perfil.
                            </p>
                            <div className="border border-gray-100 rounded-xl p-4 space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-900">{plan.name || 'Plano ainda sem nome'}</span>
                                    <span className="text-sm font-semibold text-[#4A2C6A]">
                                        {previewPrice ? `R$ ${previewPrice}/mês` : 'Defina um valor'}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-600">
                                    {plan.description || 'Use a descrição para destacar o valor do seu conteúdo exclusivo.'}
                                </p>
                                <div className="mt-2 text-xs">
                                    <span className={`inline-flex px-2 py-0.5 rounded-full ${plan.active ? 'bg-[#45A049]/10 text-[#45A049]' : 'bg-gray-100 text-gray-500'
                                        }`}>
                                        {plan.active ? 'Plano ativo' : 'Plano inativo'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'posts' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl p-6 shadow-card">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">Novo post</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-2 space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Título</label>
                                    <input
                                        type="text"
                                        value={newPost.title}
                                        onChange={e => handlePostFieldChange('title', e.target.value)}
                                        className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4A2C6A] focus:border-[#4A2C6A]"
                                        placeholder="Ex.: Bastidores da semana"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Tipo de mídia</label>
                                    <select
                                        value={newPost.mediaType}
                                        onChange={e => handlePostFieldChange('mediaType', e.target.value as DigitalMediaType)}
                                        className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4A2C6A] focus:border-[#4A2C6A]"
                                    >
                                        <option value="foto">Foto</option>
                                        <option value="video">Vídeo</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Classificação</label>
                                    <select
                                        value={newPost.tag}
                                        onChange={e => handlePostFieldChange('tag', e.target.value as DigitalContentTag)}
                                        className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4A2C6A] focus:border-[#4A2C6A]"
                                    >
                                        <option value="sensual">Sensual</option>
                                        <option value="nudez_explicita">Nudez explícita</option>
                                        <option value="fetichista">Fetichista</option>
                                    </select>
                                </div>
                                <div className="md:col-span-2 space-y-1">
                                    <label className="text-sm font-medium text-gray-700">URL da mídia (mock)</label>
                                    <input
                                        type="text"
                                        value={newPost.mediaUrl}
                                        onChange={e => handlePostFieldChange('mediaUrl', e.target.value)}
                                        className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4A2C6A] focus:border-[#4A2C6A]"
                                        placeholder="https://..."
                                    />
                                </div>
                            </div>
                            <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <label className="flex items-start gap-2 text-xs text-gray-600">
                                    <input
                                        type="checkbox"
                                        checked={newPost.consentAccepted}
                                        onChange={e => handlePostFieldChange('consentAccepted', e.target.checked)}
                                        className="mt-0.5"
                                    />
                                    Confirmo que possuo consentimento e direitos sobre este conteúdo, e que ele não envolve menores nem violência real.
                                </label>
                                <button
                                    type="button"
                                    onClick={() => handlePostFieldChange('subscribersOnly', !newPost.subscribersOnly)}
                                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${newPost.subscribersOnly
                                        ? 'bg-[#4A2C6A]/10 text-[#4A2C6A]'
                                        : 'bg-gray-100 text-gray-600'
                                        }`}
                                >
                                    {newPost.subscribersOnly ? 'Apenas assinantes' : 'Público'}
                                </button>
                                <button
                                    onClick={handleCreatePost}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4A2C6A] hover:bg-[#3A1C5A] text-white font-semibold transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                    Publicar post
                                </button>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-6 shadow-card">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">Meus Posts</h2>
                            <div className="space-y-4">
                                {posts.length === 0 && (
                                    <div className="text-sm text-gray-500">Nenhum post cadastrado.</div>
                                )}
                                {posts.map(post => (
                                    <div key={post.id} className="border border-gray-100 rounded-xl p-4">
                                        <div className="flex items-start justify-between gap-3 mb-3">
                                            <div className="flex items-center gap-2">
                                                <span className="w-8 h-8 rounded-lg bg-[#4A2C6A]/10 flex items-center justify-center text-[#4A2C6A]">
                                                    {post.mediaType === 'foto' ? <ImageIcon className="w-4 h-4" /> : <Video className="w-4 h-4" />}
                                                </span>
                                                <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                                                    {TAG_LABELS[post.tag]}
                                                </span>
                                            </div>
                                            <span className={`text-xs px-2 py-1 rounded-full ${post.active ? 'bg-[#45A049]/10 text-[#45A049]' : 'bg-gray-100 text-gray-500'
                                                }`}>
                                                {post.active ? 'Ativo' : 'Inativo'}
                                            </span>
                                        </div>
                                        <input
                                            type="text"
                                            value={post.title}
                                            onChange={e => handleEditPostTitle(post.id, e.target.value)}
                                            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4A2C6A] focus:border-[#4A2C6A]"
                                        />
                                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                                            <p className="text-xs text-gray-500">
                                                Publicado em {new Date(post.publishedAt).toLocaleDateString('pt-BR')}
                                            </p>
                                            <span className="text-xs px-2 py-1 rounded-full bg-[#D4AF37]/10 text-[#8B6B00]">
                                                {RISK_LABELS[post.tag]}
                                            </span>
                                            <button
                                                onClick={() => handleTogglePostActive(post.id)}
                                                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${post.active
                                                    ? 'bg-[#E25352]/10 text-[#E25352] hover:bg-[#E25352]/20'
                                                    : 'bg-[#45A049]/10 text-[#45A049] hover:bg-[#45A049]/20'
                                                    }`}
                                            >
                                                {post.active ? 'Desativar' : 'Reativar'}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-white rounded-2xl p-5 shadow-card">
                            <h3 className="text-sm font-semibold text-gray-900 mb-3">Resumo de Posts</h3>
                            <div className="space-y-2 text-sm">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">Total de posts</span>
                                    <span className="font-semibold text-gray-900">{posts.length}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">Posts ativos</span>
                                    <span className="font-semibold text-[#45A049]">{activePostsCount}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">Posts inativos</span>
                                    <span className="font-semibold text-gray-500">{posts.length - activePostsCount}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'relatorios' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-card">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Evolução de assinantes</h2>
                        <ResponsiveContainer width="100%" height={260}>
                            <LineChart data={reportsSeries}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                                <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1A1A1B',
                                        border: 'none',
                                        borderRadius: '8px',
                                        color: '#fff'
                                    }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="assinantes"
                                    stroke="#4A2C6A"
                                    strokeWidth={3}
                                    dot={{ fill: '#4A2C6A', strokeWidth: 2 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-4">
                        <div className="bg-white rounded-2xl p-5 shadow-card">
                            <h3 className="text-sm font-semibold text-gray-900 mb-3">Indicadores</h3>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Assinantes atuais</span>
                                    <span className="font-semibold text-gray-900">{plan.subscriberCount}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Variação (4 semanas)</span>
                                    <span className="font-semibold text-[#45A049]">+18</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Receita estimada/mês</span>
                                    <span className="font-semibold text-[#4A2C6A]">
                                        R$ {estimatedMonthlyRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
