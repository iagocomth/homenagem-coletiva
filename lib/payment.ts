export type PaymentMode = 'simulated' | 'mercado_pago'

export function getPaymentMode(): PaymentMode {
  const hasCredentials =
    process.env.MERCADO_PAGO_ACCESS_TOKEN &&
    process.env.NEXT_PUBLIC_MERCADO_PAGO_PUBLIC_KEY &&
    process.env.NEXT_PUBLIC_PAYMENT_MODE === 'production'

  return hasCredentials ? 'mercado_pago' : 'simulated'
}

export interface PaymentIntent {
  mode: PaymentMode
  orderId: string
  amount: number
  description: string
  pixKey?: string
  pixKeyType?: string
  checkoutUrl?: string
}

const PIX_KEY = process.env.PIX_KEY || 'homenagem@exemplo.com.br'
const PIX_KEY_TYPE = process.env.PIX_KEY_TYPE || 'email'

export async function createPaymentIntent(
  orderId: string,
  amount: number,
  description: string
): Promise<PaymentIntent> {
  const mode = getPaymentMode()

  if (mode === 'simulated') {
    return {
      mode: 'simulated',
      orderId,
      amount,
      description,
      pixKey: PIX_KEY,
      pixKeyType: PIX_KEY_TYPE,
    }
  }

  // Estrutura preparada para Mercado Pago
  // Implemente aqui a integração real quando as credenciais estiverem disponíveis
  return {
    mode: 'mercado_pago',
    orderId,
    amount,
    description,
  }
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}
