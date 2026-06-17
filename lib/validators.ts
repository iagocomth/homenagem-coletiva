import { z } from 'zod'

export const createOrderSchema = z.object({
  buyer_name: z.string().min(2, 'Nome deve ter ao menos 2 caracteres'),
  buyer_whatsapp: z
    .string()
    .min(10, 'WhatsApp inválido')
    .regex(/^\d+$/, 'Apenas números'),
  buyer_email: z.string().email('E-mail inválido').optional().or(z.literal('')),
  honoree_name: z.string().min(2, 'Nome deve ter ao menos 2 caracteres'),
  relationship: z.string().min(2, 'Informe a relação'),
  occasion: z.enum([
    'dia_dos_pais',
    'dia_das_maes',
    'dia_dos_namorados',
    'aniversario',
    'natal',
    'aposentadoria',
    'formatura',
    'outro',
  ]),
  desired_delivery_date: z.string().min(1, 'Informe a data de entrega'),
  selected_plan: z.enum(['basico', 'familia', 'premium']),
  tone: z.enum([
    'emocionante',
    'divertido',
    'elegante',
    'religioso',
    'simples_carinhoso',
  ]),
  notes: z.string().optional(),
  urgent_delivery: z.coerce.boolean(),
  terms_accepted: z.boolean().refine((v) => v === true, {
    message: 'Você precisa aceitar os termos',
  }),
})

export const contributionSchema = z.object({
  contributor_name: z.string().min(2, 'Informe seu nome'),
  contributor_relationship: z.string().min(2, 'Informe sua relação'),
  message: z
    .string()
    .min(10, 'Mensagem muito curta')
    .max(1000, 'Mensagem muito longa'),
  memory: z.string().max(500).optional(),
  quality: z.string().max(200).optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: 'Você precisa confirmar o consentimento',
  }),
})

export type CreateOrderInput = z.infer<typeof createOrderSchema>
export type ContributionInput = z.infer<typeof contributionSchema>
