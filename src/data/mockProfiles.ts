// Dados mockados para o Eros Hub
import {
    Profile,
    City,
    ProfileCardData,
    MassageSpecialty,
    ProfessionalType,
    DigitalSubscriptionPlan,
    DigitalPost
} from '@/types/profile';

// Fotos placeholder (usando picsum.photos para imagens de demonstração)
const generatePhotos = (id: number, count: number = 6): string[] => {
    return Array.from({ length: count }, (_, i) =>
        `https://picsum.photos/seed/${id}${i}/400/600`
    );
};

// ===========================================
// PERFIS DE ACOMPANHANTES
// ===========================================

export const mockProfiles: Profile[] = [
    {
        id: '1',
        slug: 'brenda-marinho',
        name: 'Brenda Marinho',
        age: 27,
        city: 'Recife',
        state: 'PE',
        neighborhood: 'Boa Viagem',
        professionalType: 'acompanhante',
        photos: generatePhotos(1, 8),
        videos: [],
        verified: true,
        online: true,
        featured: true,
        premium: true,
        rating: 4.9,
        reviewCount: 23,
        pricePerHour: 350,
        priceHalfHour: 200,
        priceOvernight: 1800,
        tagline: 'Acompanhante de luxo para momentos especiais',
        description: 'Acompanhante de luxo, discreta e sofisticada. Formada em administração, fluente em inglês. Atendo em hotéis de alto padrão e residências. Experiência internacional, viajo para todo o Brasil mediante contato prévio. Sigilo absoluto garantido.',
        characteristics: {
            height: '1.74m',
            weight: '65kg',
            ethnicity: 'morena',
            hairColor: 'Castanho',
            hairLength: 'Longo',
            eyeColor: 'Castanhos',
            silicone: true,
            tattoos: false,
            piercings: false,
            shoeSize: 38
        },
        services: ['Acompanhante eventos', 'Jantar', 'Viagem', 'Pernoite', 'Beijo grego recebe'],
        restrictions: ['Sem preservativo', 'Beijo na boca', 'Filmagens', 'Grupos'],
        paymentMethods: ['dinheiro', 'pix', 'credito'],
        schedule: {
            segunda: '10:00 - 22:00',
            terca: '10:00 - 22:00',
            quarta: '10:00 - 22:00',
            quinta: '10:00 - 22:00',
            sexta: '10:00 - 02:00',
            sabado: '12:00 - 02:00',
            domingo: '14:00 - 20:00'
        },
        locations: ['local_proprio', 'hotel', 'motel', 'viagem'],
        reviews: [
            {
                id: 'r1',
                profileId: '1',
                rating: 5,
                title: 'Experiência incrível',
                comment: 'Brenda é educada, pontual e linda. Local impecável. Superou todas as expectativas. Recomendo muito!',
                authorName: 'Cliente Verificado',
                verified: true,
                helpful: 12,
                createdAt: '2024-12-20',
                categories: { punctuality: 5, accuracy: 5, friendliness: 5, hygiene: 5, overall: 5 }
            },
            {
                id: 'r2',
                profileId: '1',
                rating: 5,
                title: 'Top demais',
                comment: 'Muito simpática e atenciosa. As fotos são reais. Vale cada centavo.',
                authorName: 'João M.',
                verified: true,
                helpful: 8,
                createdAt: '2024-12-15',
                categories: { punctuality: 5, accuracy: 5, friendliness: 5, hygiene: 5, overall: 5 }
            }
        ],
        questions: [
            {
                id: 'q1',
                profileId: '1',
                question: 'Aceita cartão de crédito?',
                answer: 'Sim! Aceito Visa, Master e Elo. Me chame no WhatsApp!',
                authorName: 'Interessado',
                createdAt: '2024-12-18',
                answeredAt: '2024-12-18'
            }
        ],
        createdAt: '2021-01-15',
        lastActive: '2024-12-23'
    },
    {
        id: '2',
        slug: 'amanda-ferrari',
        name: 'Amanda Ferrari',
        age: 24,
        city: 'Recife',
        state: 'PE',
        neighborhood: 'Piedade',
        professionalType: 'acompanhante',
        photos: generatePhotos(2, 6),
        videos: [],
        verified: true,
        online: false,
        featured: true,
        premium: false,
        rating: 4.7,
        reviewCount: 15,
        pricePerHour: 280,
        priceHalfHour: 180,
        tagline: 'Carinhosa e atenciosa',
        description: 'Morena de olhos claros, carinhosa e atenciosa. Adoro proporcionar momentos especiais e inesquecíveis. Ambiente climatizado e discreto no Piedade.',
        characteristics: {
            height: '1.68m',
            weight: '58kg',
            ethnicity: 'morena',
            hairColor: 'Preto',
            hairLength: 'Médio',
            eyeColor: 'Verdes',
            silicone: false,
            tattoos: true,
            piercings: true,
            shoeSize: 36
        },
        services: ['Acompanhante', 'Massagem', 'Jantar', 'Beijo na boca'],
        restrictions: ['Sem preservativo', 'Filmagens', 'Anal'],
        paymentMethods: ['dinheiro', 'pix'],
        schedule: {
            segunda: '14:00 - 22:00',
            terca: '14:00 - 22:00',
            quarta: '14:00 - 22:00',
            quinta: '14:00 - 22:00',
            sexta: '14:00 - 00:00',
            sabado: '16:00 - 00:00',
            domingo: 'Não atende'
        },
        locations: ['local_proprio', 'motel'],
        reviews: [
            {
                id: 'r3',
                profileId: '2',
                rating: 5,
                title: 'Maravilhosa!',
                comment: 'Amanda é muito gata e super simpática. Ambiente limpo e aconchegante.',
                authorName: 'Pedro S.',
                verified: true,
                helpful: 6,
                createdAt: '2024-12-19',
                categories: { punctuality: 5, accuracy: 5, friendliness: 5, hygiene: 5, overall: 5 }
            }
        ],
        questions: [],
        createdAt: '2023-06-10',
        lastActive: '2024-12-22'
    },
    {
        id: '3',
        slug: 'julia-santana',
        name: 'Julia Santana',
        age: 29,
        city: 'Recife',
        state: 'PE',
        neighborhood: 'Casa Forte',
        professionalType: 'acompanhante',
        photos: generatePhotos(3, 7),
        videos: [],
        verified: true,
        online: true,
        featured: false,
        premium: true,
        rating: 4.8,
        reviewCount: 31,
        pricePerHour: 400,
        priceHalfHour: 250,
        priceOvernight: 2200,
        tagline: 'Atendimento VIP',
        description: 'Loira de corpo esculpido, ex-modelo fitness. Atendimento VIP para clientes exigentes. Disponível para viagens nacionais e internacionais.',
        characteristics: {
            height: '1.72m',
            weight: '60kg',
            ethnicity: 'branca',
            hairColor: 'Loiro',
            hairLength: 'Longo',
            eyeColor: 'Azuis',
            silicone: true,
            tattoos: false,
            piercings: false,
            shoeSize: 37
        },
        services: ['Acompanhante eventos', 'Jantar', 'Viagem', 'Pernoite', 'Dominação leve'],
        restrictions: ['Sem preservativo', 'Grupos', 'Filmagens'],
        paymentMethods: ['dinheiro', 'pix', 'credito', 'debito'],
        schedule: {
            segunda: '12:00 - 22:00',
            terca: '12:00 - 22:00',
            quarta: '12:00 - 22:00',
            quinta: '12:00 - 22:00',
            sexta: '12:00 - 00:00',
            sabado: '14:00 - 00:00',
            domingo: '16:00 - 22:00'
        },
        locations: ['hotel', 'residencia_cliente', 'eventos', 'viagem'],
        reviews: [],
        questions: [],
        createdAt: '2020-08-20',
        lastActive: '2024-12-23'
    },
    {
        id: '5',
        slug: 'fernanda-lima',
        name: 'Fernanda Lima',
        age: 26,
        city: 'Recife',
        state: 'PE',
        neighborhood: 'Derby',
        professionalType: 'acompanhante',
        photos: generatePhotos(5, 8),
        videos: [],
        verified: true,
        online: true,
        featured: true,
        premium: true,
        rating: 5.0,
        reviewCount: 42,
        pricePerHour: 450,
        priceHalfHour: 280,
        priceOvernight: 2500,
        tagline: 'A melhor experiência da sua vida',
        description: 'A melhor experiência da sua vida! Ruiva natural, corpo escultural, 1.70m de pura sedução. Atendimento diferenciado para homens de bom gosto.',
        characteristics: {
            height: '1.70m',
            weight: '55kg',
            ethnicity: 'branca',
            hairColor: 'Ruivo',
            hairLength: 'Longo',
            eyeColor: 'Verdes',
            silicone: true,
            tattoos: true,
            piercings: true,
            shoeSize: 36
        },
        services: ['Acompanhante eventos', 'Jantar', 'Viagem', 'Pernoite', 'Beijo na boca', 'GFE'],
        restrictions: ['Sem preservativo', 'Filmagens'],
        paymentMethods: ['dinheiro', 'pix', 'credito'],
        schedule: {
            segunda: '10:00 - 22:00',
            terca: '10:00 - 22:00',
            quarta: '10:00 - 22:00',
            quinta: '10:00 - 22:00',
            sexta: '10:00 - 04:00',
            sabado: '12:00 - 04:00',
            domingo: '14:00 - 22:00'
        },
        locations: ['local_proprio', 'hotel', 'motel', 'residencia_cliente', 'viagem'],
        reviews: [
            {
                id: 'r4',
                profileId: '5',
                rating: 5,
                title: 'Perfeita!',
                comment: 'Fernanda é simplesmente perfeita. Fotos 100% reais, atendimento impecável. Já agendei novo encontro.',
                authorName: 'Ricardo B.',
                verified: true,
                helpful: 18,
                createdAt: '2024-12-22',
                categories: { punctuality: 5, accuracy: 5, friendliness: 5, hygiene: 5, overall: 5 }
            }
        ],
        questions: [],
        createdAt: '2021-11-08',
        lastActive: '2024-12-23'
    },
    {
        id: '6',
        slug: 'patricia-costa',
        name: 'Patrícia Costa',
        age: 30,
        city: 'Jaboatão',
        state: 'PE',
        neighborhood: 'Piedade',
        professionalType: 'acompanhante',
        photos: generatePhotos(6, 6),
        videos: [],
        verified: true,
        online: false,
        featured: false,
        premium: false,
        rating: 4.6,
        reviewCount: 12,
        pricePerHour: 250,
        priceHalfHour: 160,
        tagline: 'Simpatia e desenvoltura',
        description: 'Negra de corpo violão, simpatia e desenvoltura. Adoro homens educados e generosos. Local próprio com estacionamento.',
        characteristics: {
            height: '1.66m',
            weight: '68kg',
            ethnicity: 'negra',
            hairColor: 'Preto',
            hairLength: 'Médio',
            eyeColor: 'Castanhos',
            silicone: false,
            tattoos: false,
            piercings: true,
            shoeSize: 37
        },
        services: ['Acompanhante', 'Massagem', 'Beijo na boca'],
        restrictions: ['Sem preservativo', 'Anal', 'Filmagens', 'Grupos'],
        paymentMethods: ['dinheiro', 'pix'],
        schedule: {
            segunda: '13:00 - 21:00',
            terca: '13:00 - 21:00',
            quarta: '13:00 - 21:00',
            quinta: '13:00 - 21:00',
            sexta: '13:00 - 23:00',
            sabado: '14:00 - 23:00',
            domingo: 'Não atende'
        },
        locations: ['local_proprio', 'motel'],
        reviews: [],
        questions: [],
        createdAt: '2023-02-20',
        lastActive: '2024-12-20'
    },

    // ===========================================
    // PERFIS DE MASSAGISTAS/TERAPEUTAS
    // ===========================================

    {
        id: '7',
        slug: 'cintia-ferrari',
        name: 'Cintia Ferrari',
        age: 32,
        city: 'Recife',
        state: 'PE',
        neighborhood: 'Boa Viagem',
        professionalType: 'massagista',
        photos: generatePhotos(7, 8),
        videos: [],
        verified: true,
        online: true,
        featured: true,
        premium: true,
        rating: 4.9,
        reviewCount: 28,
        pricePerHour: 600, // Preço base da massagem tântrica 60min
        tagline: 'Transformação Consciente através do Toque Sagrado',
        description: 'Especialista em Massagem Tântrica & Terapias de Despertar. Trabalho com bem-estar integral: sexual, espiritual e emocional. Minha jornada começou quando percebi que a maioria das pessoas busca transformação de forma integrada - não é só massagem, é despertar, reconexão e transformação.',
        approach: 'Abordagem holística que combina técnicas milenares com metodologias modernas. Cada sessão é única e personalizada para suas necessidades.',
        characteristics: {
            height: '1.68m',
            weight: '62kg',
            ethnicity: 'morena',
            hairColor: 'Castanho',
            hairLength: 'Longo',
            eyeColor: 'Castanhos',
            silicone: false,
            tattoos: false,
            piercings: false,
            shoeSize: 37
        },
        services: [],
        specialties: ['tantrica', 'kundalini', 'nuru', 'holistico', 'constelacao', 'registros_akashicos'],
        highlightSpecialty: 'tantrica',
        massageServices: [
            { id: 'ms1', name: 'Massagem Tântrica', category: 'tantrica', duration: 60, price: 600, isHighlight: true, description: 'Massagem integral sensorial focada em bem-estar' },
            { id: 'ms2', name: 'Massagem Tântrica Completa', category: 'tantrica', duration: 90, price: 850, description: 'Sessão completa com todos os protocolos' },
            { id: 'ms3', name: 'Massagem Tântrica Premium', category: 'tantrica', duration: 120, price: 1100, description: 'Sessão premium com terapias complementares' },
            { id: 'ms4', name: 'Kundalini Despertamento', category: 'kundalini', duration: 60, price: 500, description: 'Ativação energética dos chakras' },
            { id: 'ms5', name: 'Massagem Nuru', category: 'nuru', duration: 90, price: 900, description: 'Massagem corporal com gel especial' },
            { id: 'ms6', name: 'Constelações Sistêmicas', category: 'constelacao', duration: 60, price: 400, description: 'Trabalho terapêutico de resolução de bloqueios' },
            { id: 'ms7', name: 'Registros Akáshicos', category: 'registros_akashicos', duration: 60, price: 400, description: 'Leitura e limpeza energética' },
            { id: 'ms8', name: 'Pacote Transformação', category: 'tantrica', duration: 240, price: 2200, isPackage: true, sessions: 4, description: '4 sessões de Massagem Tântrica (10% desconto)' },
        ],
        certifications: [
            'Formação em Massoterapia - SENAC',
            'Especialização em Tantra - Instituto Shakti',
            'Terapias Energéticas - Certificação Internacional',
            'Constelações Sistêmicas - Instituto Hellinger'
        ],
        hasOwnSpace: true,
        spaceName: 'Espaço Enchantée',
        spaceDescription: 'Ambiente zen, climatizado e preparado para sua transformação. Localizado em Boa Viagem com estacionamento.',
        spacePhotos: generatePhotos(70, 4),
        sessionDurations: [60, 90, 120],
        restrictions: [],
        paymentMethods: ['dinheiro', 'pix'],
        schedule: {
            segunda: '10:00 - 20:00',
            terca: '10:00 - 20:00',
            quarta: '10:00 - 20:00',
            quinta: '10:00 - 20:00',
            sexta: '10:00 - 20:00',
            sabado: '10:00 - 18:00',
            domingo: 'Não atende'
        },
        locations: ['local_proprio'],
        reviews: [
            {
                id: 'r5',
                profileId: '7',
                rating: 5,
                title: 'Experiência transformadora',
                comment: 'Cintia é uma profissional incrível. O ambiente é perfeito e a técnica impecável. Saí renovado!',
                authorName: 'Victor M.',
                verified: true,
                helpful: 15,
                createdAt: '2024-12-18',
                categories: { punctuality: 5, accuracy: 5, friendliness: 5, hygiene: 5, overall: 5 },
                response: 'Obrigada pelo carinho, Victor! Foi um prazer te receber. Até a próxima! ❤️',
                respondedAt: '2024-12-19'
            },
            {
                id: 'r6',
                profileId: '7',
                rating: 5,
                title: 'Recomendo demais',
                comment: 'Já fiz várias sessões e cada uma é melhor que a anterior. Cintia é uma verdadeira mestra.',
                authorName: 'André L.',
                verified: true,
                helpful: 12,
                createdAt: '2024-12-10',
                categories: { punctuality: 5, accuracy: 5, friendliness: 5, hygiene: 5, overall: 5 }
            }
        ],
        questions: [
            {
                id: 'q2',
                profileId: '7',
                question: 'Preciso tirar toda a roupa?',
                answer: 'Você fica do jeito que se sentir confortável. O importante é relaxar e aproveitar a experiência.',
                authorName: 'Curioso',
                createdAt: '2024-12-15',
                answeredAt: '2024-12-15'
            },
            {
                id: 'q3',
                profileId: '7',
                question: 'O que é massagem tântrica?',
                answer: 'É uma massagem que trabalha a energia vital através do toque consciente, promovendo bem-estar físico, emocional e espiritual. Não é um serviço sexual.',
                authorName: 'Primeiro contato',
                createdAt: '2024-12-12',
                answeredAt: '2024-12-12'
            }
        ],
        createdAt: '2020-05-10',
        lastActive: '2024-12-23'
    },
    {
        id: '8',
        slug: 'marina-holistic',
        name: 'Marina Santos',
        age: 35,
        city: 'Recife',
        state: 'PE',
        neighborhood: 'Casa Forte',
        professionalType: 'terapeuta',
        photos: generatePhotos(8, 6),
        videos: [],
        verified: true,
        online: false,
        featured: false,
        premium: true,
        rating: 4.8,
        reviewCount: 19,
        pricePerHour: 450,
        tagline: 'Terapia Holística para Corpo e Alma',
        description: 'Terapeuta holística com mais de 10 anos de experiência. Especializada em Kundalini, Ayurveda e técnicas de respiração. Trabalho com reconexão energética e desbloqueio emocional.',
        approach: 'Cada sessão é um mergulho em si mesmo. Combinamos técnicas orientais milenares com abordagens contemporâneas.',
        characteristics: {
            height: '1.62m',
            weight: '58kg',
            ethnicity: 'branca',
            hairColor: 'Castanho',
            hairLength: 'Médio',
            eyeColor: 'Castanhos',
            silicone: false,
            tattoos: false,
            piercings: false,
            shoeSize: 36
        },
        services: [],
        specialties: ['kundalini', 'ayurvedica', 'terapia_respiratoria', 'holistico'],
        highlightSpecialty: 'kundalini',
        massageServices: [
            { id: 'ms9', name: 'Kundalini Ativação', category: 'kundalini', duration: 60, price: 450, isHighlight: true },
            { id: 'ms10', name: 'Massagem Ayurvédica', category: 'ayurvedica', duration: 90, price: 550 },
            { id: 'ms11', name: 'Terapia Respiratória', category: 'terapia_respiratoria', duration: 60, price: 350 },
            { id: 'ms12', name: 'Holística Transcendental', category: 'holistico', duration: 120, price: 700 },
        ],
        certifications: [
            'Formação em Yoga e Meditação - Índia',
            'Especialização em Ayurveda',
            'Terapeuta Respiratória'
        ],
        hasOwnSpace: true,
        spaceName: 'Espaço Luz Interior',
        sessionDurations: [60, 90, 120],
        restrictions: [],
        paymentMethods: ['dinheiro', 'pix', 'credito'],
        schedule: {
            segunda: '08:00 - 18:00',
            terca: '08:00 - 18:00',
            quarta: '08:00 - 18:00',
            quinta: '08:00 - 18:00',
            sexta: '08:00 - 18:00',
            sabado: '09:00 - 14:00',
            domingo: 'Não atende'
        },
        locations: ['local_proprio'],
        reviews: [],
        questions: [],
        createdAt: '2019-03-15',
        lastActive: '2024-12-22'
    },
    {
        id: '9',
        slug: 'luana-sensorial',
        name: 'Luana Melo',
        age: 28,
        city: 'Olinda',
        state: 'PE',
        neighborhood: 'Casa Caiada',
        professionalType: 'massagista',
        photos: generatePhotos(9, 7),
        videos: [],
        verified: true,
        online: true,
        featured: false,
        premium: false,
        rating: 4.7,
        reviewCount: 14,
        pricePerHour: 400,
        tagline: 'Sensorial & Relaxante',
        description: 'Massagista especializada em técnicas sensoriais e relaxantes. Ambiente acolhedor em Olinda, próximo à praia. Ideal para quem busca relaxamento profundo e reconexão.',
        characteristics: {
            height: '1.70m',
            weight: '60kg',
            ethnicity: 'morena',
            hairColor: 'Preto',
            hairLength: 'Longo',
            eyeColor: 'Castanhos',
            silicone: false,
            tattoos: true,
            piercings: false,
            shoeSize: 38
        },
        services: [],
        specialties: ['sensorial', 'relaxante', 'tantrica', 'lingam_yoni'],
        highlightSpecialty: 'sensorial',
        massageServices: [
            { id: 'ms13', name: 'Massagem Sensorial', category: 'sensorial', duration: 60, price: 400, isHighlight: true },
            { id: 'ms14', name: 'Relaxante Profunda', category: 'relaxante', duration: 90, price: 500 },
            { id: 'ms15', name: 'Tântrica Essencial', category: 'tantrica', duration: 60, price: 450 },
            { id: 'ms16', name: 'Lingam/Yoni', category: 'lingam_yoni', duration: 90, price: 600 },
        ],
        certifications: ['Formação em Massoterapia', 'Curso de Massagem Sensorial'],
        hasOwnSpace: true,
        spaceName: 'Studio Sensorial',
        sessionDurations: [60, 90],
        restrictions: [],
        paymentMethods: ['dinheiro', 'pix'],
        schedule: {
            segunda: '12:00 - 20:00',
            terca: '12:00 - 20:00',
            quarta: '12:00 - 20:00',
            quinta: '12:00 - 20:00',
            sexta: '12:00 - 22:00',
            sabado: '14:00 - 20:00',
            domingo: 'Não atende'
        },
        locations: ['local_proprio'],
        reviews: [],
        questions: [],
        createdAt: '2022-08-10',
        lastActive: '2024-12-23'
    }
];

// ===========================================
// HELPERS E DADOS DERIVADOS
// ===========================================

// Dados para cards (versão simplificada)
export const mockProfileCards: ProfileCardData[] = mockProfiles.map(p => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    age: p.age,
    city: p.city,
    neighborhood: p.neighborhood,
    photo: p.photos[0],
    verified: p.verified,
    online: p.online,
    featured: p.featured,
    rating: p.rating,
    reviewCount: p.reviewCount,
    pricePerHour: p.pricePerHour,
    professionalType: p.professionalType,
    highlightSpecialty: p.highlightSpecialty,
    tagline: p.tagline,
    hasOwnSpace: p.hasOwnSpace,
    spaceName: p.spaceName
}));

export const mockDigitalSubscriptionPlans: Record<string, DigitalSubscriptionPlan> = {
    'brenda-marinho': {
        profileSlug: 'brenda-marinho',
        name: 'Clube VIP',
        description: 'Acesso a fotos e vídeos exclusivos publicados toda semana.',
        priceMonthly: 49.9,
        currency: 'BRL',
        active: true,
        subscriberCount: 128,
        updatedAt: '2026-03-16T00:00:00.000Z'
    },
    'amanda-ferrari': {
        profileSlug: 'amanda-ferrari',
        name: 'Conteúdo Soft Premium',
        description: 'Bastidores, ensaios semanais e interações privadas.',
        priceMonthly: 39.9,
        currency: 'BRL',
        active: false,
        subscriberCount: 34,
        updatedAt: '2026-03-16T00:00:00.000Z'
    },
    'julia-santana': {
        profileSlug: 'julia-santana',
        name: 'Conteúdo Premium',
        description: 'Bastidores, ensaios exclusivos e atualizações frequentes.',
        priceMonthly: 59.9,
        currency: 'BRL',
        active: true,
        subscriberCount: 94,
        updatedAt: '2026-03-16T00:00:00.000Z'
    },
    'fernanda-lima': {
        profileSlug: 'fernanda-lima',
        name: 'Assinatura Gold',
        description: 'Conteúdos exclusivos, com acesso antecipado a novos ensaios.',
        priceMonthly: 69.9,
        currency: 'BRL',
        active: true,
        subscriberCount: 167,
        updatedAt: '2026-03-16T00:00:00.000Z'
    },
    'cintia-ferrari': {
        profileSlug: 'cintia-ferrari',
        name: 'Clube Terapia Sensorial',
        description: 'Conteúdo educativo e sensorial para assinantes recorrentes.',
        priceMonthly: 79.9,
        currency: 'BRL',
        active: true,
        subscriberCount: 72,
        updatedAt: '2026-03-16T00:00:00.000Z'
    },
    'marina-holistic': {
        profileSlug: 'marina-holistic',
        name: 'Assinatura Holística',
        description: 'Publicações sobre bem-estar, rituais e sessões guiadas.',
        priceMonthly: 54.9,
        currency: 'BRL',
        active: true,
        subscriberCount: 51,
        updatedAt: '2026-03-16T00:00:00.000Z'
    },
    'luana-sensorial': {
        profileSlug: 'luana-sensorial',
        name: 'Conteúdo Sensorial',
        description: 'Prévias sensoriais e conteúdos especiais com atualização semanal.',
        priceMonthly: 44.9,
        currency: 'BRL',
        active: false,
        subscriberCount: 22,
        updatedAt: '2026-03-16T00:00:00.000Z'
    }
};

export const mockDigitalPosts: Record<string, DigitalPost[]> = {
    'brenda-marinho': [
        {
            id: 'post-1',
            profileSlug: 'brenda-marinho',
            title: 'Ensaio exclusivo de fim de semana',
            mediaType: 'foto',
            mediaUrl: 'https://picsum.photos/seed/digital-post-1/800/1200',
            tag: 'sensual',
            subscribersOnly: true,
            active: true,
            publishedAt: '2026-03-10T20:00:00.000Z'
        },
        {
            id: 'post-2',
            profileSlug: 'brenda-marinho',
            title: 'Bastidores privados',
            mediaType: 'video',
            mediaUrl: 'https://picsum.photos/seed/digital-post-2/1280/720',
            tag: 'nudez_explicita',
            subscribersOnly: true,
            active: true,
            publishedAt: '2026-03-12T21:30:00.000Z'
        },
        {
            id: 'post-11',
            profileSlug: 'brenda-marinho',
            title: 'Prévia gratuita da semana',
            mediaType: 'foto',
            mediaUrl: 'https://picsum.photos/seed/digital-post-11/800/1200',
            tag: 'sensual',
            subscribersOnly: false,
            active: true,
            publishedAt: '2026-03-15T20:30:00.000Z'
        }
    ],
    'amanda-ferrari': [
        {
            id: 'post-4',
            profileSlug: 'amanda-ferrari',
            title: 'Bastidores do estúdio',
            mediaType: 'foto',
            mediaUrl: 'https://picsum.photos/seed/digital-post-4/800/1200',
            tag: 'sensual',
            subscribersOnly: false,
            active: true,
            publishedAt: '2026-03-10T19:00:00.000Z'
        }
    ],
    'julia-santana': [
        {
            id: 'post-3',
            profileSlug: 'julia-santana',
            title: 'Set premium noturno',
            mediaType: 'foto',
            mediaUrl: 'https://picsum.photos/seed/digital-post-3/800/1200',
            tag: 'sensual',
            subscribersOnly: true,
            active: true,
            publishedAt: '2026-03-14T22:00:00.000Z'
        },
        {
            id: 'post-5',
            profileSlug: 'julia-santana',
            title: 'Vídeo exclusivo para fãs',
            mediaType: 'video',
            mediaUrl: 'https://picsum.photos/seed/digital-post-5/1280/720',
            tag: 'fetichista',
            subscribersOnly: true,
            active: true,
            publishedAt: '2026-03-15T22:00:00.000Z'
        }
    ],
    'fernanda-lima': [
        {
            id: 'post-6',
            profileSlug: 'fernanda-lima',
            title: 'Coleção premium da noite',
            mediaType: 'foto',
            mediaUrl: 'https://picsum.photos/seed/digital-post-6/800/1200',
            tag: 'nudez_explicita',
            subscribersOnly: true,
            active: true,
            publishedAt: '2026-03-14T23:10:00.000Z'
        },
        {
            id: 'post-7',
            profileSlug: 'fernanda-lima',
            title: 'Teaser público',
            mediaType: 'foto',
            mediaUrl: 'https://picsum.photos/seed/digital-post-7/800/1200',
            tag: 'sensual',
            subscribersOnly: false,
            active: true,
            publishedAt: '2026-03-16T13:00:00.000Z'
        }
    ],
    'cintia-ferrari': [
        {
            id: 'post-8',
            profileSlug: 'cintia-ferrari',
            title: 'Conteúdo terapêutico exclusivo',
            mediaType: 'video',
            mediaUrl: 'https://picsum.photos/seed/digital-post-8/1280/720',
            tag: 'sensual',
            subscribersOnly: true,
            active: true,
            publishedAt: '2026-03-13T17:45:00.000Z'
        }
    ],
    'marina-holistic': [
        {
            id: 'post-9',
            profileSlug: 'marina-holistic',
            title: 'Rotina holística guiada',
            mediaType: 'video',
            mediaUrl: 'https://picsum.photos/seed/digital-post-9/1280/720',
            tag: 'sensual',
            subscribersOnly: false,
            active: true,
            publishedAt: '2026-03-11T08:30:00.000Z'
        }
    ],
    'luana-sensorial': [
        {
            id: 'post-10',
            profileSlug: 'luana-sensorial',
            title: 'Prévia sensorial',
            mediaType: 'foto',
            mediaUrl: 'https://picsum.photos/seed/digital-post-10/800/1200',
            tag: 'sensual',
            subscribersOnly: false,
            active: false,
            publishedAt: '2026-03-09T18:00:00.000Z'
        }
    ]
};

// Cidades mockadas
export const mockCities: City[] = [
    { id: '1', slug: 'recife', name: 'Recife', state: 'PE', profileCount: 156 },
    { id: '2', slug: 'olinda', name: 'Olinda', state: 'PE', profileCount: 42 },
    { id: '3', slug: 'jaboatao', name: 'Jaboatão dos Guararapes', state: 'PE', profileCount: 38 },
    { id: '4', slug: 'paulista', name: 'Paulista', state: 'PE', profileCount: 24 },
    { id: '5', slug: 'caruaru', name: 'Caruaru', state: 'PE', profileCount: 31 },
    { id: '6', slug: 'petrolina', name: 'Petrolina', state: 'PE', profileCount: 19 },
    { id: '7', slug: 'joao-pessoa', name: 'João Pessoa', state: 'PB', profileCount: 87 },
    { id: '8', slug: 'natal', name: 'Natal', state: 'RN', profileCount: 95 },
    { id: '9', slug: 'fortaleza', name: 'Fortaleza', state: 'CE', profileCount: 142 },
    { id: '10', slug: 'maceio', name: 'Maceió', state: 'AL', profileCount: 68 }
];

// Serviços disponíveis para filtros
export const availableServices = [
    'Acompanhante',
    'Acompanhante eventos',
    'Massagem',
    'Massagem tântrica',
    'Massagem relaxante',
    'Jantar',
    'Viagem',
    'Pernoite',
    'Beijo na boca',
    'Beijo grego recebe',
    'GFE',
    'Dominação leve',
    'Dominação'
];

// Especialidades de massagem para filtros
export const availableSpecialties: MassageSpecialty[] = [
    'tantrica',
    'nuru',
    'ayurvedica',
    'relaxante',
    'sensorial',
    'kundalini',
    'holistico',
    'lingam_yoni',
    'casal'
];

// Helper para buscar perfil por slug
export const getProfileBySlug = (slug: string): Profile | undefined => {
    return mockProfiles.find(p => p.slug === slug);
};

export const getDigitalSubscriptionPlanBySlug = (slug: string): DigitalSubscriptionPlan | undefined => {
    return mockDigitalSubscriptionPlans[slug];
};

export const getDigitalPostsBySlug = (slug: string): DigitalPost[] => {
    return mockDigitalPosts[slug] ?? [];
};

export const getAllDigitalPosts = (): DigitalPost[] => {
    return Object.values(mockDigitalPosts).flat();
};

// Helper para filtrar perfis
export const filterProfiles = (filters: {
    city?: string;
    minPrice?: number;
    maxPrice?: number;
    verified?: boolean;
    online?: boolean;
    professionalType?: ProfessionalType;
    specialty?: MassageSpecialty;
}): ProfileCardData[] => {
    return mockProfileCards.filter(p => {
        if (filters.city && p.city.toLowerCase() !== filters.city.toLowerCase()) return false;
        if (filters.minPrice && p.pricePerHour < filters.minPrice) return false;
        if (filters.maxPrice && p.pricePerHour > filters.maxPrice) return false;
        if (filters.verified && !p.verified) return false;
        if (filters.online && !p.online) return false;
        if (filters.professionalType && p.professionalType !== filters.professionalType) return false;
        if (filters.specialty && p.highlightSpecialty !== filters.specialty) return false;
        return true;
    });
};

// Perfis em destaque
export const getFeaturedProfiles = (): ProfileCardData[] => {
    return mockProfileCards.filter(p => p.featured);
};

// Perfis online
export const getOnlineProfiles = (): ProfileCardData[] => {
    return mockProfileCards.filter(p => p.online);
};

// Perfis por tipo
export const getProfilesByType = (type: ProfessionalType): ProfileCardData[] => {
    return mockProfileCards.filter(p => p.professionalType === type);
};

// Massagistas
export const getMassagistas = (): ProfileCardData[] => {
    return mockProfileCards.filter(p =>
        p.professionalType === 'massagista' || p.professionalType === 'terapeuta'
    );
};

// Acompanhantes
export const getAcompanhantes = (): ProfileCardData[] => {
    return mockProfileCards.filter(p => p.professionalType === 'acompanhante');
};
