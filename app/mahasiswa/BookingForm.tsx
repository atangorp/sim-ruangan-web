'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { CheckCircle, AlertCircle, Loader2, ArrowRight } from '@/app/components/Icons'

type Room = { id: string; name: string; capacity: number; facilities: string[] }

export default function BookingForm({
  rooms,
  userId,
  borrowerName,
}: {
  rooms: Room[]
  userId: string
  borrowerName: string
}) {
  const router = useRouter()
  const supabase = createClient()
  const [roomId, setRoomId] = useState(rooms[0]?.id ?? '')
  const [date, setDate] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [purpose, setPurpose] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [isError, setIsError] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setMessage(null)
    setIsError(false)

    const { error } = await supabase.from('reservations').insert({
      room_id: roomId,
      user_id: userId,
      date,
      start_time: startTime,
      end_time: endTime,
      borrower_name: borrowerName,
      purpose_type: 'Kegiatan Mahasiswa',
      organization_name: purpose,
      status: 'Pending',
    })

    setSubmitting(false)

    if (error) {
      setMessage(`Gagal mengajukan peminjaman: ${error.message}`)
      setIsError(true)
      return
    }

    setMessage('Permohonan terkirim, menunggu persetujuan Admin.')
    setPurpose('')
    setDate('')
    setStartTime('')
    setEndTime('')
    router.refresh()
  }

  if (rooms.length === 0) {
    return (
      <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 text-center text-slate-500 dark:text-slate-400">
        Belum ada ruangan terdaftar di fakultas Anda.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Pilih Ruangan
        </label>
        <select
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          className="block w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-955 text-sm"
        >
          {rooms.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name} (Kapasitas: {r.capacity} mhs)
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Tanggal Peminjaman
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="block w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-955 text-sm"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Waktu Mulai
          </label>
          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="block w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-955 text-sm"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Waktu Selesai
          </label>
          <input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="block w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-955 text-sm"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Keperluan / Nama Kegiatan
        </label>
        <input
          type="text"
          placeholder="Rapat HMJ / Kuliah Pengganti Aljabar"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          className="block w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 placeholder-slate-450 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-955 text-sm"
          required
        />
      </div>

      {message && (
        <div className={`p-4 rounded-xl border flex gap-2.5 items-start text-sm ${
          isError 
            ? 'bg-rose-50 border-rose-100 text-rose-700' 
            : 'bg-emerald-50 border-emerald-100 text-emerald-700'
        }`}>
          {isError ? (
            <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          )}
          <span>{message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-md text-sm font-semibold text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-900 disabled:opacity-50 transition-all duration-200 cursor-pointer items-center gap-2"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Mengirim permohonan...
          </>
        ) : (
          <>
            Ajukan Peminjaman
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  )
}

