'use client'

import { useState, useTransition } from 'react'
import { createRoom, updateRoom } from './actions'
import { Loader2, X, CheckCircle, AlertCircle } from '@/app/components/Icons'

type Room = {
  id: string
  name: string
  capacity: number
  facilities: string[]
}

export default function RoomForm({
  room,
  facultyId,
  onClose,
}: {
  room?: Room | null
  facultyId: string
  onClose: () => void
}) {
  const isEdit = !!room
  const [name, setName] = useState(room?.name ?? '')
  const [capacity, setCapacity] = useState(room?.capacity ?? 30)
  const [facilitiesStr, setFacilitiesStr] = useState(
    room?.facilities?.join(', ') ?? ''
  )
  const [isPending, startTransition] = useTransition()
  const [message, setMessage] = useState<string | null>(null)
  const [isError, setIsError] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setMessage(null)
    setIsError(false)

    const facilities = facilitiesStr
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean)

    startTransition(async () => {
      let result
      if (isEdit && room) {
        result = await updateRoom(room.id, { name, capacity, facilities })
      } else {
        result = await createRoom({
          name,
          capacity,
          facilities,
          faculty_id: facultyId,
        })
      }

      if (result.success) {
        setMessage(isEdit ? 'Ruangan berhasil diperbarui.' : 'Ruangan berhasil ditambahkan.')
        setIsError(false)
        setTimeout(() => onClose(), 800)
      } else {
        setMessage(result.message ?? 'Gagal menyimpan.')
        setIsError(true)
      }
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900">
            {isEdit ? 'Edit Ruangan' : 'Tambah Ruangan Baru'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors"
          >
            <X className="h-4 w-4 text-slate-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Nama Ruangan
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ruang Seminar Lt.3"
              className="block w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Kapasitas (orang)
            </label>
            <input
              type="number"
              min={1}
              value={capacity}
              onChange={(e) => setCapacity(Number(e.target.value))}
              className="block w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Fasilitas <span className="font-normal text-slate-400">(pisahkan dengan koma)</span>
            </label>
            <input
              type="text"
              value={facilitiesStr}
              onChange={(e) => setFacilitiesStr(e.target.value)}
              placeholder="Proyektor, AC, Whiteboard, Sound System"
              className="block w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          {message && (
            <div
              className={`p-3 rounded-xl border flex gap-2 items-center text-sm ${
                isError
                  ? 'bg-rose-50 border-rose-100 text-rose-700'
                  : 'bg-emerald-50 border-emerald-100 text-emerald-700'
              }`}
            >
              {isError ? (
                <AlertCircle className="h-4 w-4 shrink-0" />
              ) : (
                <CheckCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{message}</span>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-4 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 py-2.5 px-4 border border-transparent rounded-xl shadow-md text-sm font-semibold text-white bg-amber-600 hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-600 disabled:opacity-50 transition-all duration-200 flex items-center justify-center gap-2"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Menyimpan...
                </>
              ) : (
                isEdit ? 'Simpan Perubahan' : 'Tambah Ruangan'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
