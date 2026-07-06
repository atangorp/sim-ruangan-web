'use client'

import { useState, useTransition } from 'react'
import { activateAccount, rejectAccount } from './actions'
import { UserCheck, UserX, Loader2 } from '@/app/components/Icons'

export default function AccountButtons({ profileId }: { profileId: string }) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [action, setAction] = useState<'activate' | 'reject' | null>(null)

  function handle(type: 'activate' | 'reject') {
    setError(null)
    setAction(type)
    startTransition(async () => {
      const result =
        type === 'activate'
          ? await activateAccount(profileId)
          : await rejectAccount(profileId)
      if (!result.success) setError(result.message ?? 'Gagal memproses')
      setAction(null)
    })
  }

  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <button
        onClick={() => handle('activate')}
        disabled={isPending}
        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/50 rounded-lg transition-all duration-150 cursor-pointer disabled:opacity-50"
      >
        {isPending && action === 'activate' ? (
          <Loader2 className="h-3 w-3 animate-spin" />
        ) : (
          <UserCheck className="h-3.5 w-3.5" />
        )}
        Aktifkan
      </button>
      <button
        onClick={() => handle('reject')}
        disabled={isPending}
        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200/50 rounded-lg transition-all duration-150 cursor-pointer disabled:opacity-50"
      >
        {isPending && action === 'reject' ? (
          <Loader2 className="h-3 w-3 animate-spin" />
        ) : (
          <UserX className="h-3.5 w-3.5" />
        )}
        Tolak
      </button>
      {error && (
        <span className="text-xs font-medium text-red-600 self-center">{error}</span>
      )}
    </div>
  )
}
