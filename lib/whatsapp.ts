export function buildWhatsAppLink(phone: string, message: string): string {
  const cleaned = phone.replace(/\D/g, '')
  const number = cleaned.startsWith('55') ? cleaned : `55${cleaned}`
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function buildInviteShareMessage(
  honoree_name: string,
  inviteUrl: string
): string {
  return `Oi! Estou preparando uma homenagem surpresa para ${honoree_name}. Você pode deixar uma mensagem, foto ou lembrança por este link? Leva menos de 2 minutos 💛\n\n${inviteUrl}`
}

export function buildFinalShareMessage(
  honoree_name: string,
  finalUrl: string
): string {
  return `Criamos uma homenagem especial para ${honoree_name}. Acesse aqui 💛\n\n${finalUrl}`
}

export function buildAdminContactMessage(
  buyer_name: string,
  public_id: string
): string {
  return `Olá ${buyer_name}! Sua homenagem (pedido #${public_id}) está sendo preparada com carinho. Em breve você receberá o link final 💛`
}
