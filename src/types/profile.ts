// Tipos TypeScript para o Eros Hub

// ===========================================
// TIPOS DE PROFISSIONAL
// ===========================================

export type ProfessionalType =
  | 'acompanhante'      // Acompanhante tradicional
  | 'massagista'        // Massagista sensual
  | 'terapeuta'         // Terapeuta holística
  | 'dominatrix'        // BDSM/Fetiche
  | 'dupla'             // Duplas/casais
  | 'trans';            // Profissionais trans

// ===========================================
// ESPECIALIDADES DE MASSAGEM/TERAPIA
// ===========================================

export type MassageSpecialty =
  | 'tantrica'              // Massagem tântrica
  | 'nuru'                  // Massagem nuru (gel)
  | 'ayurvedica'            // Ayurvédica
  | 'relaxante'             // Relaxante clássica
  | 'sensorial'             // Sensorial sistêmica
  | 'kundalini'             // Ativação kundalini
  | 'holistico'             // Holística transcendental
  | 'bioenergetico'         // Bioenergética
  | 'terapia_respiratoria'  // Respiratória integrada
  | 'constelacao'           // Constelações sistêmicas
  | 'registros_akashicos'   // Registros akáshicos
  | 'lingam_yoni'           // Lingam/Yoni
  | 'casal';                // Massagem para casais

// Labels para exibição
export const SPECIALTY_LABELS: Record<MassageSpecialty, string> = {
  tantrica: 'Massagem Tântrica',
  nuru: 'Massagem Nuru',
  ayurvedica: 'Massagem Ayurvédica',
  relaxante: 'Massagem Relaxante',
  sensorial: 'Massagem Sensorial',
  kundalini: 'Kundalini',
  holistico: 'Holística',
  bioenergetico: 'Bioenergética',
  terapia_respiratoria: 'Terapia Respiratória',
  constelacao: 'Constelações Sistêmicas',
  registros_akashicos: 'Registros Akáshicos',
  lingam_yoni: 'Lingam/Yoni',
  casal: 'Massagem para Casais',
};

// ===========================================
// SERVIÇOS DE MASSAGEM/TERAPIA
// ===========================================

export interface MassageService {
  id: string;
  name: string;
  category: MassageSpecialty;
  description?: string;
  duration: number;       // minutos: 60, 90, 120
  price: number;
  isHighlight?: boolean;  // Serviço destaque
  isPackage?: boolean;    // É um pacote de sessões
  sessions?: number;      // Número de sessões (para pacotes)
}

// ===========================================
// PERFIL PRINCIPAL
// ===========================================

export interface Profile {
  id: string;
  slug: string;
  name: string;
  age: number;
  city: string;
  state: string;
  neighborhood: string;

  // Tipo de profissional
  professionalType: ProfessionalType;

  // Mídia
  photos: string[];
  videos: string[];

  // Status
  verified: boolean;
  online: boolean;
  featured: boolean;
  premium: boolean;
  rating: number;
  reviewCount: number;

  // Preços (para acompanhantes)
  pricePerHour: number;
  priceHalfHour?: number;
  priceOvernight?: number;

  // Descrição
  description: string;
  tagline?: string;           // Frase de destaque
  approach?: string;          // Abordagem/filosofia (para terapeutas)

  // Características físicas
  characteristics: ProfileCharacteristics;

  // Serviços (para acompanhantes - strings simples)
  services: string[];

  // Serviços de massagem (para massagistas/terapeutas)
  massageServices?: MassageService[];

  // Especialidades (para massagistas)
  specialties?: MassageSpecialty[];
  highlightSpecialty?: MassageSpecialty;

  // Certificações (para terapeutas)
  certifications?: string[];

  // Espaço próprio
  hasOwnSpace?: boolean;
  spaceName?: string;         // Ex: "Espaço Enchantée"
  spaceDescription?: string;
  spacePhotos?: string[];

  // Restrições e pagamentos
  restrictions: string[];
  paymentMethods: PaymentMethod[];

  // Agenda
  schedule: WeekSchedule;
  sessionDurations?: number[]; // Durações disponíveis: [60, 90, 120]

  // Atendimento
  locations: LocationType[];

  // Avaliações e perguntas
  reviews: Review[];
  questions: Question[];

  // Timestamps
  createdAt: string;
  lastActive: string;
}

export interface DigitalSubscriptionPlan {
  profileSlug: string;
  name: string;
  description: string;
  priceMonthly: number;
  currency: 'BRL';
  active: boolean;
  subscriberCount: number;
  updatedAt: string;
}

export type DigitalMediaType = 'foto' | 'video';

export type DigitalContentTag = 'sensual' | 'nudez_explicita' | 'fetichista';

export interface DigitalPost {
  id: string;
  profileSlug: string;
  title: string;
  mediaType: DigitalMediaType;
  mediaUrl: string;
  tag: DigitalContentTag;
  subscribersOnly: boolean;
  active: boolean;
  publishedAt: string;
}

// ===========================================
// CARACTERÍSTICAS FÍSICAS
// ===========================================

export interface ProfileCharacteristics {
  height: string;
  weight: string;
  ethnicity: Ethnicity;
  hairColor: string;
  hairLength: string;
  eyeColor: string;
  silicone: boolean;
  tattoos: boolean;
  piercings: boolean;
  shoeSize?: number;
}

export type Ethnicity = 'branca' | 'morena' | 'negra' | 'oriental' | 'indigena' | 'outra';

// ===========================================
// PAGAMENTO E LOCAL
// ===========================================

export type PaymentMethod = 'dinheiro' | 'pix' | 'credito' | 'debito';

export type LocationType =
  | 'local_proprio'
  | 'hotel'
  | 'motel'
  | 'residencia_cliente'
  | 'eventos'
  | 'viagem';

// ===========================================
// AGENDA SEMANAL
// ===========================================

export interface WeekSchedule {
  segunda: string;
  terca: string;
  quarta: string;
  quinta: string;
  sexta: string;
  sabado: string;
  domingo: string;
}

// ===========================================
// AVALIAÇÕES
// ===========================================

export interface Review {
  id: string;
  profileId: string;
  rating: number;
  title: string;
  comment: string;
  authorName: string;
  verified: boolean;
  helpful: number;
  createdAt: string;
  categories: ReviewCategories;
  response?: string;        // Resposta da profissional
  respondedAt?: string;
}

export interface ReviewCategories {
  punctuality: number;
  accuracy: number;
  friendliness: number;
  hygiene: number;
  overall: number;
}

// ===========================================
// PERGUNTAS
// ===========================================

export interface Question {
  id: string;
  profileId: string;
  question: string;
  answer?: string;
  authorName: string;
  createdAt: string;
  answeredAt?: string;
}

// ===========================================
// CIDADE
// ===========================================

export interface City {
  id: string;
  slug: string;
  name: string;
  state: string;
  profileCount: number;
}

// ===========================================
// FILTROS DE BUSCA
// ===========================================

export interface SearchFilters {
  // Tipo de profissional
  professionalType?: ProfessionalType;

  // Localização
  city?: string;

  // Idade
  minAge?: number;
  maxAge?: number;

  // Preço
  minPrice?: number;
  maxPrice?: number;

  // Status
  verified?: boolean;
  online?: boolean;

  // Serviços
  services?: string[];

  // Especialidades (massagistas)
  specialties?: MassageSpecialty[];

  // Duração da sessão
  sessionDuration?: number;

  // Características
  ethnicity?: Ethnicity;
  hasVideo?: boolean;
  showsFace?: boolean;

  // Local
  hasOwnSpace?: boolean;
}

// ===========================================
// CARD DE PERFIL (Lista)
// ===========================================

export interface ProfileCardData {
  id: string;
  slug: string;
  name: string;
  age: number;
  city: string;
  neighborhood: string;
  photo: string;
  verified: boolean;
  online: boolean;
  featured: boolean;
  rating: number;
  reviewCount: number;
  pricePerHour: number;

  // Novos campos
  professionalType: ProfessionalType;
  highlightSpecialty?: MassageSpecialty;
  tagline?: string;
  hasOwnSpace?: boolean;
  spaceName?: string;
}

// ===========================================
// HELPERS
// ===========================================

export const PROFESSIONAL_TYPE_LABELS: Record<ProfessionalType, string> = {
  acompanhante: 'Acompanhante',
  massagista: 'Massagista',
  terapeuta: 'Terapeuta',
  dominatrix: 'Dominatrix',
  dupla: 'Dupla',
  trans: 'Trans',
};

export const formatDuration = (minutes: number): string => {
  if (minutes < 60) return `${minutes}min`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h${mins}min` : `${hours}h`;
};

export const formatPrice = (price: number): string => {
  return price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
  });
};
