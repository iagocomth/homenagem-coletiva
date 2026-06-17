'use client'

import { useRef } from 'react'
import QRCode from 'react-qr-code'

interface QRCodeDisplayProps {
  url: string
  size?: number
}

export default function QRCodeDisplay({ url, size = 160 }: QRCodeDisplayProps) {
  const qrRef = useRef<HTMLDivElement>(null)

  function downloadQR() {
    const svg = qrRef.current?.querySelector('svg')
    if (!svg) return

    const serializer = new XMLSerializer()
    const svgStr = serializer.serializeToString(svg)
    const canvas = document.createElement('canvas')
    canvas.width = size * 2
    canvas.height = size * 2
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' })
    const url2 = URL.createObjectURL(svgBlob)
    img.onload = () => {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url2)
      const a = document.createElement('a')
      a.download = 'qrcode-homenagem.png'
      a.href = canvas.toDataURL('image/png')
      a.click()
    }
    img.src = url2
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        ref={qrRef}
        className="bg-white p-4 rounded-2xl shadow-sm border border-stone-100"
      >
        <QRCode value={url} size={size} />
      </div>
      <button
        onClick={downloadQR}
        className="text-sm text-amber-600 hover:underline"
      >
        ⬇ Baixar QR Code
      </button>
    </div>
  )
}
