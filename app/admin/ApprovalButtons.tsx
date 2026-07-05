'use client'

import { useState, useTransition } from 'react'
import { updateReservationStatus } from './actions'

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
    <div style={{ display: 'flex', gap: 6 }}>
      <button onClick={() => handle('Approved')} disabled={isPending}>
        Setujui
      </button>
      <button onClick={() => handle('Rejected')} disabled={isPending}>
        Tolak
      </button>
      {error && <span style={{ color: 'red', fontSize: 12 }}>{error}</span>}
    </div>
  )
}
