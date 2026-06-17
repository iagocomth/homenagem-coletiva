import { createServerSupabaseClient, isSupabaseConfigured } from './supabase'
import { generateInviteToken, generatePublicId, generateSlug } from './tokens'
import type { Order, Contribution, PaymentStatus, ProductionStatus } from '@/types'
import { PLANS, URGENT_DELIVERY_PRICE } from '@/types'

// In-memory store for development when Supabase is not configured
const memoryStore: {
  orders: Order[]
  contributions: Contribution[]
} = {
  orders: [],
  contributions: [],
}

function isMemoryMode(): boolean {
  return !isSupabaseConfigured()
}

export async function createOrder(data: {
  buyer_name: string
  buyer_whatsapp: string
  buyer_email?: string
  honoree_name: string
  relationship: string
  occasion: string
  desired_delivery_date: string
  selected_plan: string
  tone: string
  notes?: string
  urgent_delivery: boolean
}): Promise<Order> {
  const plan = PLANS.find((p) => p.id === data.selected_plan)
  const basePrice = plan?.price ?? 0
  const total = basePrice + (data.urgent_delivery ? URGENT_DELIVERY_PRICE : 0)

  const publicId = generatePublicId()
  const inviteToken = generateInviteToken()

  const now = new Date().toISOString()

  const order: Order = {
    id: crypto.randomUUID(),
    public_id: publicId,
    invite_token: inviteToken,
    final_slug: null,
    buyer_name: data.buyer_name,
    buyer_whatsapp: data.buyer_whatsapp,
    buyer_email: data.buyer_email || null,
    honoree_name: data.honoree_name,
    relationship: data.relationship,
    occasion: data.occasion as Order['occasion'],
    desired_delivery_date: data.desired_delivery_date,
    selected_plan: data.selected_plan as Order['selected_plan'],
    tone: data.tone as Order['tone'],
    notes: data.notes || null,
    payment_status: 'pending',
    production_status: 'new',
    total_amount: total,
    urgent_delivery: data.urgent_delivery,
    final_title: null,
    final_intro: null,
    final_message: null,
    final_template: 'classico',
    final_published_at: null,
    created_at: now,
    updated_at: now,
  }

  if (isMemoryMode()) {
    memoryStore.orders.push(order)
    return order
  }

  const db = createServerSupabaseClient()
  const { data: inserted, error } = await db
    .from('orders')
    .insert(order)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return inserted
}

export async function getOrderById(id: string): Promise<Order | null> {
  if (isMemoryMode()) {
    return memoryStore.orders.find((o) => o.id === id) ?? null
  }
  const db = createServerSupabaseClient()
  const { data, error } = await db.from('orders').select('*').eq('id', id).single()
  if (error) return null
  return data
}

export async function getOrderByToken(token: string): Promise<Order | null> {
  if (isMemoryMode()) {
    return memoryStore.orders.find((o) => o.invite_token === token) ?? null
  }
  const db = createServerSupabaseClient()
  const { data, error } = await db.from('orders').select('*').eq('invite_token', token).single()
  if (error) return null
  return data
}

export async function getOrderBySlug(slug: string): Promise<Order | null> {
  if (isMemoryMode()) {
    return memoryStore.orders.find((o) => o.final_slug === slug) ?? null
  }
  const db = createServerSupabaseClient()
  const { data, error } = await db.from('orders').select('*').eq('final_slug', slug).single()
  if (error) return null
  return data
}

export async function updateOrderPaymentStatus(
  id: string,
  status: PaymentStatus
): Promise<void> {
  if (isMemoryMode()) {
    const order = memoryStore.orders.find((o) => o.id === id)
    if (order) {
      order.payment_status = status
      order.updated_at = new Date().toISOString()
      if (status === 'paid' || status === 'simulated_paid') {
        order.production_status = 'collecting'
      }
    }
    return
  }
  const db = createServerSupabaseClient()
  const updates: Partial<Order> = {
    payment_status: status,
    updated_at: new Date().toISOString(),
  }
  if (status === 'paid' || status === 'simulated_paid') {
    updates.production_status = 'collecting'
  }
  await db.from('orders').update(updates).eq('id', id)
}

export async function updateOrderProductionStatus(
  id: string,
  status: ProductionStatus
): Promise<void> {
  if (isMemoryMode()) {
    const order = memoryStore.orders.find((o) => o.id === id)
    if (order) {
      order.production_status = status
      order.updated_at = new Date().toISOString()
    }
    return
  }
  const db = createServerSupabaseClient()
  await db
    .from('orders')
    .update({ production_status: status, updated_at: new Date().toISOString() })
    .eq('id', id)
}

export async function publishOrder(
  id: string,
  finalData: {
    final_title: string
    final_intro: string
    final_message: string
    final_template: string
  }
): Promise<Order> {
  const order = await getOrderById(id)
  if (!order) throw new Error('Pedido não encontrado')

  const slug = generateSlug(order.honoree_name, order.public_id)
  const now = new Date().toISOString()

  if (isMemoryMode()) {
    Object.assign(order, {
      ...finalData,
      final_template: finalData.final_template as Order['final_template'],
      final_slug: slug,
      production_status: 'published' as ProductionStatus,
      final_published_at: now,
      updated_at: now,
    })
    return order
  }

  const db = createServerSupabaseClient()
  const { data, error } = await db
    .from('orders')
    .update({
      ...finalData,
      final_slug: slug,
      production_status: 'published',
      final_published_at: now,
      updated_at: now,
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function getAllOrders(): Promise<Order[]> {
  if (isMemoryMode()) {
    return [...memoryStore.orders].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
  }
  const db = createServerSupabaseClient()
  const { data, error } = await db
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return data
}

export async function createContribution(data: {
  order_id: string
  contributor_name: string
  contributor_relationship: string
  message: string
  memory?: string
  quality?: string
  photo_url?: string
  audio_url?: string
  video_url?: string
  consent: boolean
}): Promise<Contribution> {
  const contribution: Contribution = {
    id: crypto.randomUUID(),
    order_id: data.order_id,
    contributor_name: data.contributor_name,
    contributor_relationship: data.contributor_relationship,
    message: data.message,
    memory: data.memory || null,
    quality: data.quality || null,
    photo_url: data.photo_url || null,
    audio_url: data.audio_url || null,
    video_url: data.video_url || null,
    consent: data.consent,
    created_at: new Date().toISOString(),
  }

  if (isMemoryMode()) {
    memoryStore.contributions.push(contribution)
    return contribution
  }

  const db = createServerSupabaseClient()
  const { data: inserted, error } = await db
    .from('contributions')
    .insert(contribution)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return inserted
}

export async function getContributionsByOrderId(orderId: string): Promise<Contribution[]> {
  if (isMemoryMode()) {
    return memoryStore.contributions.filter((c) => c.order_id === orderId)
  }
  const db = createServerSupabaseClient()
  const { data, error } = await db
    .from('contributions')
    .select('*')
    .eq('order_id', orderId)
    .order('created_at', { ascending: true })
  if (error) throw new Error(error.message)
  return data
}
