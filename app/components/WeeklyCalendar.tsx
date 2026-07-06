'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { ChevronLeft, ChevronRight, Clock, Loader2 } from '@/app/components/Icons'

type Room = { id: string; name: string }

type Reservation = {
  id: string
  date: string
  start_time: string
  end_time: string
  borrower_name: string
  status: string
}

const HOURS = Array.from({ length: 15 }, (_, i) => i + 7) // 07:00 – 21:00
const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

function getWeekDates(offset: number): Date[] {
  const now = new Date()
  const dayOfWeek = now.getDay()
  // Senin = 1 di getDay(), shift supaya Senin = index 0
  const monday = new Date(now)
  monday.setDate(now.getDate() - ((dayOfWeek === 0 ? 7 : dayOfWeek) - 1) + offset * 7)
  monday.setHours(0, 0, 0, 0)

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    return d
  })
}

function formatDateISO(d: Date): string {
  return d.toISOString().split('T')[0]
}

function formatDateShort(d: Date): string {
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
}

export default function WeeklyCalendar({ rooms }: { rooms: Room[] }) {
  const supabase = createClient()
  const [selectedRoomId, setSelectedRoomId] = useState(rooms[0]?.id ?? '')
  const [weekOffset, setWeekOffset] = useState(0)
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(false)

  const weekDates = getWeekDates(weekOffset)
  const weekStart = formatDateISO(weekDates[0])
  const weekEnd = formatDateISO(weekDates[6])

  const fetchReservations = useCallback(async () => {
    if (!selectedRoomId) return
    setLoading(true)

    const { data } = await supabase
      .from('reservations')
      .select('id, date, start_time, end_time, borrower_name, status')
      .eq('room_id', selectedRoomId)
      .eq('status', 'Approved')
      .gte('date', weekStart)
      .lte('date', weekEnd)
      .order('start_time')

    setReservations(data ?? [])
    setLoading(false)
  }, [selectedRoomId, weekStart, weekEnd, supabase])

  useEffect(() => {
    fetchReservations()
  }, [fetchReservations])

  // Cek apakah suatu jam tumpang tindih dengan reservasi
  function getReservationsForSlot(dateStr: string, hour: number): Reservation[] {
    const slotStart = `${String(hour).padStart(2, '0')}:00:00`
    const slotEnd = `${String(hour + 1).padStart(2, '0')}:00:00`

    return reservations.filter(
      (r) =>
        r.date === dateStr &&
        r.start_time < slotEnd &&
        r.end_time > slotStart
    )
  }

  const isToday = (d: Date) => formatDateISO(d) === formatDateISO(new Date())

  if (rooms.length === 0) return null

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <select
          value={selectedRoomId}
          onChange={(e) => setSelectedRoomId(e.target.value)}
          className="px-3 py-2 border border-slate-200 bg-slate-50/50 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900"
        >
          {rooms.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setWeekOffset((w) => w - 1)}
            className="h-8 w-8 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="h-4 w-4 text-slate-600" />
          </button>
          <button
            type="button"
            onClick={() => setWeekOffset(0)}
            className="px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200/50 rounded-lg hover:bg-blue-100 transition-colors"
          >
            Minggu Ini
          </button>
          <button
            type="button"
            onClick={() => setWeekOffset((w) => w + 1)}
            className="h-8 w-8 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center transition-colors"
          >
            <ChevronRight className="h-4 w-4 text-slate-600" />
          </button>
        </div>
      </div>

      {/* Week label */}
      <p className="text-xs font-medium text-slate-500">
        {formatDateShort(weekDates[0])} — {formatDateShort(weekDates[6])}
      </p>

      {/* Calendar Grid */}
      <div className="relative overflow-x-auto rounded-xl border border-slate-200">
        {loading && (
          <div className="absolute inset-0 bg-white/70 z-10 flex items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-blue-900" />
          </div>
        )}

        <table className="w-full text-xs border-collapse min-w-[600px]">
          <thead>
            <tr>
              <th className="sticky left-0 z-[5] bg-slate-50 border-b border-r border-slate-200 px-2 py-2.5 text-left text-slate-500 font-semibold w-16">
                <Clock className="h-3.5 w-3.5 inline mr-1" />
                Jam
              </th>
              {weekDates.map((d, i) => (
                <th
                  key={i}
                  className={`border-b border-slate-200 px-1 py-2.5 text-center font-semibold min-w-[80px] ${
                    isToday(d)
                      ? 'bg-blue-50 text-blue-800'
                      : 'bg-slate-50 text-slate-600'
                  }`}
                >
                  <span className="block">{DAYS[i]}</span>
                  <span className={`block text-[10px] mt-0.5 ${isToday(d) ? 'text-blue-600' : 'text-slate-400'}`}>
                    {formatDateShort(d)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HOURS.map((hour) => (
              <tr key={hour}>
                <td className="sticky left-0 z-[5] bg-white border-r border-b border-slate-100 px-2 py-2 text-slate-500 font-medium whitespace-nowrap">
                  {String(hour).padStart(2, '0')}:00
                </td>
                {weekDates.map((d, dayIdx) => {
                  const dateStr = formatDateISO(d)
                  const slotReservations = getReservationsForSlot(dateStr, hour)
                  const isOccupied = slotReservations.length > 0

                  return (
                    <td
                      key={dayIdx}
                      className={`border-b border-slate-100 px-1 py-1.5 text-center align-top ${
                        isToday(d) ? 'bg-blue-50/30' : ''
                      }`}
                    >
                      {isOccupied ? (
                        <div className="bg-rose-50 border border-rose-200/60 rounded-md px-1.5 py-1 text-[10px] text-rose-700 font-medium leading-tight truncate" title={slotReservations.map((r) => `${r.borrower_name} (${r.start_time?.slice(0, 5)}-${r.end_time?.slice(0, 5)})`).join(', ')}>
                          {slotReservations[0].borrower_name.split(' ')[0]}
                        </div>
                      ) : (
                        <div className="h-5 rounded-md bg-emerald-50/50 border border-emerald-100/40" title="Tersedia" />
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-emerald-50 border border-emerald-100" />
          Tersedia
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-rose-50 border border-rose-200/60" />
          Terpakai
        </span>
      </div>
    </div>
  )
}
