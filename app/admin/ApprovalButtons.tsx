'use client'

import { useState, useTransition } from 'react'
import { updateReservationStatus } from './actions'
import { Check, X, Loader2 } from '@/app/components/Icons'
import ConfirmDialog from '@/app/components/ConfirmDialog'

export default function ApprovalButtons({ reservationId }: { reservationId: string }) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [confirmAction, setConfirmAction] = useState<'Approved' | 'Rejected' | null>(null)

  function handle(status: 'Approved' | 'Rejected') {
    setError(null)
    setConfirmAction(null)
    startTransition(async () => {
      const result = await updateReservationStatus(reservationId, status)
      if (!result.success) setError(result.message ?? 'Gagal memproses')
    })
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-2">
        <button
          onClick={() => setConfirmAction('Approved')}
          disabled={isPending}
          className="btn btn-sm bg-emerald-50 text-emerald-700 border border-emerald-200/50 hover:bg-emerald-100 cursor-pointer disabled:opacity-50"
        >
          {isPending ? <Loader2 className="h-3 w-3 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
          Setujui
        </button>
        <button
          onClick={() => setConfirmAction('Rejected')}
          disabled={isPending}
          className="btn btn-sm bg-rose-50 text-rose-700 border border-rose-200/50 hover:bg-rose-100 cursor-pointer disabled:opacity-50"
        >
          {isPending ? <Loader2 className="h-3 w-3 animate-spin" /> : <X className="h-3.5 w-3.5" />}
          Tolak
        </button>
        {error && <span className="text-xs font-medium text-red-600 self-center">{error}</span>}
      </div>

      {confirmAction && (
        <ConfirmDialog
          title={confirmAction === 'Approved' ? 'Setujui Peminjaman?' : 'Tolak Peminjaman?'}
          message={
            confirmAction === 'Approved'
              ? 'Peminjam akan mendapatkan notifikasi persetujuan via Telegram.'
              : 'Peminjam akan mendapatkan notifikasi penolakan via Telegram.'
          }
          confirmLabel={confirmAction === 'Approved' ? 'Ya, Setujui' : 'Ya, Tolak'}
          variant={confirmAction === 'Approved' ? 'primary' : 'danger'}
          onConfirm={() => handle(confirmAction)}
          onCancel={() => setConfirmAction(null)}
          loading={isPending}
        />
      )}
    </>
  )
}
