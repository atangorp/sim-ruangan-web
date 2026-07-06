'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { CheckCircle, AlertCircle, Loader2, ArrowRight, Upload, X, Clock } from '@/app/components/Icons'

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
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [roomId, setRoomId] = useState(rooms[0]?.id ?? '')
  const [date, setDate] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [purpose, setPurpose] = useState('')
  const [proposalFile, setProposalFile] = useState<File | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [isError, setIsError] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [conflictWarning, setConflictWarning] = useState<string | null>(null)

  // ═══════════════════════════════════════════════════════════
  // FITUR 1: Cek konflik jadwal sebelum submit
  // Mengecek apakah ada reservasi "Approved" di ruangan + tanggal
  // yang sama dengan rentang waktu tumpang tindih (overlap).
  // ═══════════════════════════════════════════════════════════
  async function checkConflict(): Promise<boolean> {
    if (!roomId || !date || !startTime || !endTime) return false

    // Overlap condition: existing.start < new.end AND existing.end > new.start
    const { data: conflicts } = await supabase
      .from('reservations')
      .select('id, start_time, end_time, borrower_name')
      .eq('room_id', roomId)
      .eq('date', date)
      .eq('status', 'Approved')
      .lt('start_time', endTime)
      .gt('end_time', startTime)

    if (conflicts && conflicts.length > 0) {
      const conflictDetails = conflicts
        .map(
          (c) =>
            `• ${c.start_time?.slice(0, 5)} – ${c.end_time?.slice(0, 5)} (${c.borrower_name})`
        )
        .join('\n')

      setConflictWarning(
        `Ruangan sudah dipesan pada tanggal tersebut:\n${conflictDetails}`
      )
      return true
    }

    setConflictWarning(null)
    return false
  }

  // ═══════════════════════════════════════════════════════════
  // FITUR 5: Upload proposal PDF ke Supabase Storage
  // ═══════════════════════════════════════════════════════════
  async function uploadProposal(): Promise<string | null> {
    if (!proposalFile) return null

    const fileExt = proposalFile.name.split('.').pop()
    const filePath = `${userId}/${Date.now()}.${fileExt}`

    const { error } = await supabase.storage
      .from('proposals')
      .upload(filePath, proposalFile, {
        cacheControl: '3600',
        upsert: false,
      })

    if (error) {
      throw new Error(`Gagal mengunggah proposal: ${error.message}`)
    }

    const { data: urlData } = supabase.storage
      .from('proposals')
      .getPublicUrl(filePath)

    return urlData.publicUrl
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setMessage(null)
    setIsError(false)
    setConflictWarning(null)

    // Validasi waktu: end harus setelah start
    if (startTime >= endTime) {
      setMessage('Waktu selesai harus setelah waktu mulai.')
      setIsError(true)
      setSubmitting(false)
      return
    }

    // Cek konflik jadwal
    const hasConflict = await checkConflict()
    if (hasConflict) {
      setSubmitting(false)
      return
    }

    try {
      // Upload proposal jika ada
      let proposalUrl: string | null = null
      if (proposalFile) {
        proposalUrl = await uploadProposal()
      }

      const insertData: Record<string, unknown> = {
        room_id: roomId,
        user_id: userId,
        date,
        start_time: startTime,
        end_time: endTime,
        borrower_name: borrowerName,
        purpose_type: 'Kegiatan Mahasiswa',
        organization_name: purpose,
        status: 'Pending',
      }

      // Hanya tambahkan proposal_url jika ada file
      if (proposalUrl) {
        insertData.proposal_url = proposalUrl
      }

      const { error } = await supabase.from('reservations').insert(insertData)

      if (error) {
        setMessage(`Gagal mengajukan peminjaman: ${error.message}`)
        setIsError(true)
        setSubmitting(false)
        return
      }

      setMessage('Permohonan terkirim, menunggu persetujuan Admin.')
      setPurpose('')
      setDate('')
      setStartTime('')
      setEndTime('')
      setProposalFile(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
      router.refresh()
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Terjadi kesalahan.')
      setIsError(true)
    }

    setSubmitting(false)
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.type !== 'application/pdf') {
      setMessage('Hanya file PDF yang diperbolehkan.')
      setIsError(true)
      e.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage('Ukuran file maksimal 5MB.')
      setIsError(true)
      e.target.value = ''
      return
    }

    setProposalFile(file)
    setMessage(null)
    setIsError(false)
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
          onChange={(e) => { setRoomId(e.target.value); setConflictWarning(null) }}
          className="block w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 text-sm"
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
          onChange={(e) => { setDate(e.target.value); setConflictWarning(null) }}
          min={new Date().toISOString().split('T')[0]}
          className="block w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 text-sm"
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
            onChange={(e) => { setStartTime(e.target.value); setConflictWarning(null) }}
            className="block w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 text-sm"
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
            onChange={(e) => { setEndTime(e.target.value); setConflictWarning(null) }}
            className="block w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 text-sm"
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
          className="block w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 text-sm"
          required
        />
      </div>

      {/* Upload Proposal (Fitur 5) */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Upload Proposal <span className="font-normal text-slate-400">(opsional, PDF maks 5MB)</span>
        </label>
        <div className="relative">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
            id="proposal-upload"
          />
          <label
            htmlFor="proposal-upload"
            className="flex items-center gap-3 w-full px-3.5 py-3 border border-dashed border-slate-300 bg-slate-50/50 rounded-xl text-sm cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition-all duration-200"
          >
            <div className="h-9 w-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
              <Upload className="h-4 w-4 text-blue-700" />
            </div>
            <div className="flex-1 min-w-0">
              {proposalFile ? (
                <span className="text-slate-800 font-medium truncate block">{proposalFile.name}</span>
              ) : (
                <span className="text-slate-450">Klik untuk pilih file PDF...</span>
              )}
            </div>
            {proposalFile && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setProposalFile(null)
                  if (fileInputRef.current) fileInputRef.current.value = ''
                }}
                className="shrink-0 h-7 w-7 rounded-md bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
              >
                <X className="h-3.5 w-3.5 text-slate-500" />
              </button>
            )}
          </label>
        </div>
      </div>

      {/* Conflict Warning (Fitur 1) */}
      {conflictWarning && (
        <div className="p-4 rounded-xl border flex gap-2.5 items-start text-sm bg-amber-50 border-amber-200 text-amber-800">
          <Clock className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold mb-1">Jadwal Bertabrakan!</p>
            <p className="whitespace-pre-line text-amber-700">{conflictWarning}</p>
          </div>
        </div>
      )}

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
