'use client'

import { useState, useTransition } from 'react'
import { activateAccount, rejectAccount } from './actions'
import { UserCheck, UserX, Loader2 } from '@/app/components/Icons'
import ConfirmDialog from '@/app/components/ConfirmDialog'

export default function AccountButtons({ profileId }: { profileId: string }) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [action, setAction] = useState<'activate' | 'reject' | null>(null)
  const [confirmAction, setConfirmAction] = useState<'activate' | 'reject' | null>(null)

  function handle(type: 'activate' | 'reject') {
    setError(null)
    setAction(type)
    setConfirmAction(null)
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
    <>
      <div className="flex flex-col sm:flex-row gap-2">
        <button
          onClick={() => setConfirmAction('activate')}
          disabled={isPending}
          className="btn btn-sm bg-emerald-50 text-emerald-700 border border-emerald-200/50 hover:bg-emerald-100 cursor-pointer disabled:opacity-50"
        >
          {isPending && action === 'activate' ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : (
            <UserCheck className="h-3.5 w-3.5" />
          )}
          Aktifkan
        </button>
        <button
          onClick={() => setConfirmAction('reject')}
          disabled={isPending}
          className="btn btn-sm bg-rose-50 text-rose-700 border border-rose-200/50 hover:bg-rose-100 cursor-pointer disabled:opacity-50"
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

      {confirmAction && (
        <ConfirmDialog
          title={confirmAction === 'activate' ? 'Aktifkan Akun?' : 'Tolak Akun?'}
          message={
            confirmAction === 'activate'
              ? 'Mahasiswa ini akan dapat mengajukan peminjaman ruangan setelah diaktifkan.'
              : 'Profil mahasiswa ini akan dihapus dari sistem. Auth record tetap ada.'
          }
          confirmLabel={confirmAction === 'activate' ? 'Ya, Aktifkan' : 'Ya, Tolak'}
          variant={confirmAction === 'activate' ? 'primary' : 'danger'}
          onConfirm={() => handle(confirmAction)}
          onCancel={() => setConfirmAction(null)}
          loading={isPending}
        />
      )}
    </>
  )
}
