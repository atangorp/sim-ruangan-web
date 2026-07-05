'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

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
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setMessage(null)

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
      // Kalau RLS menolak (mis. coba pinjam ruangan fakultas lain lewat cara
      // curang di DevTools), errornya akan muncul di sini -- proteksi tetap
      // berjalan walau ada yang mencoba melewati UI.
      setMessage(`Gagal: ${error.message}`)
      return
    }

    setMessage('Permohonan terkirim, menunggu persetujuan Admin.')
    router.refresh()
  }

  if (rooms.length === 0) {
    return <p>Belum ada ruangan terdaftar di fakultas kamu.</p>
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <select value={roomId} onChange={(e) => setRoomId(e.target.value)}>
        {rooms.map((r) => (
          <option key={r.id} value={r.id}>
            {r.name} (kap. {r.capacity})
          </option>
        ))}
      </select>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      <div style={{ display: 'flex', gap: 8 }}>
        <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} required />
        <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} required />
      </div>
      <input
        type="text"
        placeholder="Keperluan"
        value={purpose}
        onChange={(e) => setPurpose(e.target.value)}
        required
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Mengirim...' : 'Ajukan Peminjaman'}
      </button>
      {message && <p>{message}</p>}
    </form>
  )
}
