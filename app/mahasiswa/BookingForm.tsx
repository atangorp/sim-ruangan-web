'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { CheckCircle, AlertCircle, Loader2, ArrowRight, Upload, X, Clock, Users, DoorOpen } from '@/app/components/Icons'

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

  const selectedRoom = rooms.find((r) => r.id === roomId)

  // ═══════════════════════════════════════════════════════════
  // FITUR 1: Cek konflik jadwal sebelum submit
  // ═══════════════════════════════════════════════════════════
  async function checkConflict(): Promise<boolean> {
    if (!roomId || !date || !startTime || !endTime) return false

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

    if (startTime >= endTime) {
      setMessage('Waktu selesai harus setelah waktu mulai.')
      setIsError(true)
      setSubmitting(false)
      return
    }

    const hasConflict = await checkConflict()
    if (hasConflict) {
      setSubmitting(false)
      return
    }

    try {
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
      <div className="text-center py-10 border border-dashed border-slate-200 rounded-2xl">
        <DoorOpen className="h-8 w-8 text-slate-300 mx-auto mb-3" />
        <p className="text-sm text-slate-500 font-medium">Belum ada ruangan terdaftar di fakultas Anda.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Room selector — card style */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Pilih Ruangan
        </label>
        <div className="grid grid-cols-1 gap-2 max-h-[200px] overflow-y-auto pr-1">
          {rooms.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => { setRoomId(r.id); setConflictWarning(null) }}
              className={`w-full text-left p-3 rounded-xl border transition-all duration-200 ${
                roomId === r.id
                  ? 'border-blue-500 bg-blue-50/60 ring-2 ring-blue-500/20'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${
                  roomId === r.id 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'bg-slate-100 text-slate-500'
                }`}>
                  <DoorOpen className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className={`text-sm font-semibold block ${roomId === r.id ? 'text-blue-800' : 'text-slate-800'}`}>
                    {r.name}
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="flex items-center gap-1 text-[11px] text-slate-500">
                      <Users className="h-3 w-3" /> {r.capacity} orang
                    </span>
                    {r.facilities?.length > 0 && (
                      <span className="text-[11px] text-slate-400 truncate">
                        • {r.facilities.slice(0, 2).join(', ')}{r.facilities.length > 2 ? ` +${r.facilities.length - 2}` : ''}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Date */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Tanggal Peminjaman
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => { setDate(e.target.value); setConflictWarning(null) }}
          min={new Date().toISOString().split('T')[0]}
          className="input-field"
          required
        />
      </div>

      {/* Time */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Waktu Mulai
          </label>
          <input
            type="time"
            value={startTime}
            onChange={(e) => { setStartTime(e.target.value); setConflictWarning(null) }}
            className="input-field"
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
            className="input-field"
            required
          />
        </div>
      </div>

      {/* Purpose */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Keperluan / Nama Kegiatan
        </label>
        <input
          type="text"
          placeholder="Rapat HMJ / Kuliah Pengganti Aljabar"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          className="input-field"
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
            className="flex items-center gap-3 w-full px-3.5 py-3 border-2 border-dashed border-slate-200 bg-slate-50/50 rounded-xl text-sm cursor-pointer hover:border-blue-300 hover:bg-blue-50/20 transition-all duration-200"
          >
            <div className="h-9 w-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
              <Upload className="h-4 w-4 text-blue-700" />
            </div>
            <div className="flex-1 min-w-0">
              {proposalFile ? (
                <span className="text-slate-800 font-medium truncate block">{proposalFile.name}</span>
              ) : (
                <span className="text-slate-400">Klik untuk pilih file PDF...</span>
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

      {/* Conflict Warning */}
      {conflictWarning && (
        <div className="p-4 rounded-xl border flex gap-2.5 items-start text-sm bg-amber-50 border-amber-200 text-amber-800 animate-fade-in-down">
          <Clock className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold mb-1">Jadwal Bertabrakan!</p>
            <p className="whitespace-pre-line text-amber-700">{conflictWarning}</p>
          </div>
        </div>
      )}

      {/* Feedback message */}
      {message && (
        <div className={`p-4 rounded-xl border flex gap-2.5 items-start text-sm animate-fade-in-down ${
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

      {/* Submit */}
      <button
        type="submit"
        disabled={submitting}
        className="btn btn-primary w-full btn-lg group"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Mengirim permohonan...
          </>
        ) : (
          <>
            Ajukan Peminjaman
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>
    </form>
  )
}
