'use client'

import { useState, useTransition } from 'react'
import { updateReservationStatus } from './actions'
import { Check, X, Loader2 } from '@/app/components/Icons'

export default function ApprovalButtons({ reservationId }: { reservationId: string }) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  function handle(status: 'Approved' | 'Rejected') {
    setError(null)
    startTransition(async () => {
      const result = await updateReservationStatus(reservationId, status)
      if (!result.success) setError(result.message ?? 'Gagal memproses')
    })
  }

  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <button
        onClick={() => handle('Approved')}
        disabled={isPending}
        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/30 border border-emerald-200/50 dark:border-emerald-900/50 rounded-lg transition-all duration-150 cursor-pointer disabled:opacity-50"
      >
        {isPending ? <Loader2 className="h-3 w-3 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
        Setujui
      </button>
      <button
        onClick={() => handle('Rejected')}
        disabled={isPending}
        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/30 border border-rose-200/50 dark:border-rose-900/50 rounded-lg transition-all duration-150 cursor-pointer disabled:opacity-50"
      >
        {isPending ? <Loader2 className="h-3 w-3 animate-spin" /> : <X className="h-3.5 w-3.5" />}
        Tolak
      </button>
      {error && <span className="text-xs font-medium text-red-600 self-center">{error}</span>}
    </div>
  )
}

