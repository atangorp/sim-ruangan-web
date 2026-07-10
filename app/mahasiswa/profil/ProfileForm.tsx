'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { CheckCircle, AlertCircle, Loader2, MessageCircle } from '@/app/components/Icons'

export default function ProfileForm({
  userId,
  currentTelegramId,
}: {
  userId: string
  currentTelegramId: string
}) {
  const router = useRouter()
  const supabase = createClient()
  const [telegramId, setTelegramId] = useState(currentTelegramId)
  const [message, setMessage] = useState<string | null>(null)
  const [isError, setIsError] = useState(false)
  const [saving, setSaving] = useState(false)

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setMessage(null)
    setIsError(false)

    const { error } = await supabase
      .from('profiles')
      .update({ telegram_chat_id: telegramId.trim() || null })
      .eq('id', userId)

    if (error) {
      setMessage(`Gagal menyimpan: ${error.message}`)
      setIsError(true)
    } else {
      setMessage('Telegram Chat ID berhasil disimpan!')
      setIsError(false)
      router.refresh()
    }

    setSaving(false)
  }

  return (
    <form onSubmit={handleSave} className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Telegram Chat ID
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <MessageCircle className="h-4 w-4" />
          </div>
          <input
            type="text"
            placeholder="Contoh: 1029384756"
            value={telegramId}
            onChange={(e) => setTelegramId(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <p className="text-xs text-slate-400 mt-1.5">
          Angka dari @userinfobot. Simpan sebagai teks, bukan angka.
        </p>
      </div>

      {message && (
        <div className={`p-3 rounded-xl border flex gap-2 items-center text-sm animate-fade-in-down ${
          isError
            ? 'bg-rose-50 border-rose-100 text-rose-700'
            : 'bg-emerald-50 border-emerald-100 text-emerald-700'
        }`}>
          {isError ? (
            <AlertCircle className="h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={saving}
        className="btn btn-primary w-full"
      >
        {saving ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Menyimpan...
          </>
        ) : (
          'Simpan Telegram ID'
        )}
      </button>
    </form>
  )
}
