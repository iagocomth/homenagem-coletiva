'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'

export default function AdminLoginPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (!res.ok) throw new Error('Senha incorreta')
      router.push('/admin/pedidos')
    } catch {
      setError('Senha incorreta. Verifique e tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-8 w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="text-4xl block mb-3">💛</span>
          <h1 className="text-xl font-bold text-stone-900">Painel Admin</h1>
          <p className="text-stone-500 text-sm mt-1">Homenagem Coletiva Express</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            label="Senha de acesso"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && (
            <p className="text-sm text-red-500 bg-red-50 p-3 rounded-xl">{error}</p>
          )}
          <Button type="submit" fullWidth loading={loading} size="lg">
            Entrar no painel
          </Button>
        </form>
      </div>
    </div>
  )
}
