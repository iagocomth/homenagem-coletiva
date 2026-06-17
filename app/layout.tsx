import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Homenagem Coletiva Express — Uma surpresa que a família inteira faz juntos',
  description:
    'Junte mensagens, fotos e áudios da família inteira em uma homenagem surpresa inesquecível. Página personalizada, QR Code e entrega pronta para emocionar quem você ama.',
  keywords: [
    'homenagem dia dos pais',
    'homenagem dia das mães',
    'presente personalizado',
    'homenagem surpresa',
    'mensagens da família',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-stone-50">{children}</body>
    </html>
  )
}
