export type PaymentStatus =
  | 'pending'
  | 'awaiting_manual_confirmation'
  | 'simulated_paid'
  | 'paid'
  | 'failed'
  | 'refunded'

export type ProductionStatus =
  | 'new'
  | 'collecting'
  | 'ready_to_produce'
  | 'in_production'
  | 'final_review'
  | 'published'
  | 'delivered'
  | 'cancelled'

export type Occasion =
  | 'dia_dos_pais'
  | 'dia_das_maes'
  | 'dia_dos_namorados'
  | 'aniversario'
  | 'natal'
  | 'aposentadoria'
  | 'formatura'
  | 'outro'

export type Tone =
  | 'emocionante'
  | 'divertido'
  | 'elegante'
  | 'religioso'
  | 'simples_carinhoso'

export type Plan = 'basico' | 'familia' | 'premium'

export type FinalTemplate = 'classico' | 'afetivo'

export interface Order {
  id: string
  public_id: string
  invite_token: string
  final_slug: string | null
  buyer_name: string
  buyer_whatsapp: string
  buyer_email: string | null
  honoree_name: string
  relationship: string
  occasion: Occasion
  desired_delivery_date: string
  selected_plan: Plan
  tone: Tone
  notes: string | null
  payment_status: PaymentStatus
  production_status: ProductionStatus
  total_amount: number
  urgent_delivery: boolean
  final_title: string | null
  final_intro: string | null
  final_message: string | null
  final_template: FinalTemplate
  final_published_at: string | null
  created_at: string
  updated_at: string
}

export interface Contribution {
  id: string
  order_id: string
  contributor_name: string
  contributor_relationship: string
  message: string
  memory: string | null
  quality: string | null
  photo_url: string | null
  audio_url: string | null
  video_url: string | null
  consent: boolean
  created_at: string
}

export interface OrderEvent {
  id: string
  order_id: string
  event_type: string
  description: string
  metadata: Record<string, unknown> | null
  created_at: string
}

export interface PlanConfig {
  id: Plan
  name: string
  price: number
  features: string[]
  maxMessages: number
  includesPhotos: boolean
  includesAudio: boolean
  includesVideo: boolean
  deliveryHours: number
  highlight?: boolean
}

export const PLANS: PlanConfig[] = [
  {
    id: 'basico',
    name: 'Plano Básico',
    price: 39.90,
    features: [
      'Página personalizada',
      'QR Code exclusivo',
      'Até 5 mensagens',
      'Entrega em até 48h',
    ],
    maxMessages: 5,
    includesPhotos: false,
    includesAudio: false,
    includesVideo: false,
    deliveryHours: 48,
  },
  {
    id: 'familia',
    name: 'Plano Família',
    price: 69.90,
    features: [
      'Página personalizada',
      'QR Code exclusivo',
      'Até 15 mensagens',
      'Fotos incluídas',
      'Entrega em até 48h',
    ],
    maxMessages: 15,
    includesPhotos: true,
    includesAudio: false,
    includesVideo: false,
    deliveryHours: 48,
    highlight: true,
  },
  {
    id: 'premium',
    name: 'Plano Premium',
    price: 97.00,
    features: [
      'Página personalizada',
      'QR Code exclusivo',
      'Mensagens, fotos, áudios e vídeos',
      'Versão especial para WhatsApp',
      'Entrega prioritária',
    ],
    maxMessages: 999,
    includesPhotos: true,
    includesAudio: true,
    includesVideo: true,
    deliveryHours: 24,
  },
]

export const URGENT_DELIVERY_PRICE = 30.00

export const OCCASION_LABELS: Record<Occasion, string> = {
  dia_dos_pais: 'Dia dos Pais',
  dia_das_maes: 'Dia das Mães',
  dia_dos_namorados: 'Dia dos Namorados',
  aniversario: 'Aniversário',
  natal: 'Natal',
  aposentadoria: 'Aposentadoria',
  formatura: 'Formatura',
  outro: 'Outro',
}

export const TONE_LABELS: Record<Tone, string> = {
  emocionante: 'Emocionante',
  divertido: 'Divertido',
  elegante: 'Elegante',
  religioso: 'Religioso',
  simples_carinhoso: 'Simples e carinhoso',
}

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  pending: 'Aguardando pagamento',
  awaiting_manual_confirmation: 'Confirmação manual pendente',
  simulated_paid: 'Pago (simulado)',
  paid: 'Pago',
  failed: 'Falhou',
  refunded: 'Reembolsado',
}

export const PRODUCTION_STATUS_LABELS: Record<ProductionStatus, string> = {
  new: 'Novo',
  collecting: 'Coletando mensagens',
  ready_to_produce: 'Pronto para produção',
  in_production: 'Em produção',
  final_review: 'Revisão final',
  published: 'Publicado',
  delivered: 'Entregue',
  cancelled: 'Cancelado',
}
