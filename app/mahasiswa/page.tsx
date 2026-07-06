import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import BookingForm from './BookingForm'
import LogoutButton from '@/app/components/LogoutButton'
import WeeklyCalendar from '@/app/components/WeeklyCalendar'
import { User, Calendar, History, ShieldAlert, BadgeInfo, Clock } from '@/app/components/Icons'

export default async function MahasiswaPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, faculty_id, is_approved')
    .eq('id', user.id)
    .single()

  const { data: rooms } = await supabase
    .from('rooms')
    .select('id, name, capacity, facilities')
    .eq('faculty_id', profile?.faculty_id)
    .order('name')

  const { data: myReservations } = await supabase
    .from('reservations')
    .select('id, date, start_time, end_time, status, rooms(name)')
    .eq('user_id', user.id)
    .order('date', { ascending: false })

  if (!profile?.is_approved) {
    return (
      <div className="min-h-screen bg-slate-50/50 flex flex-col justify-center items-center p-6">
        <div className="max-w-md w-full bg-white border border-slate-100 rounded-2xl shadow-xl p-8 text-center">
          <div className="mx-auto h-16 w-16 bg-amber-50 text-amber-600 border border-amber-100 rounded-2xl flex items-center justify-center mb-6">
            <ShieldAlert className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-3">Akun Belum Aktif</h1>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            Halo, <strong className="text-slate-800">{profile?.full_name ?? 'Mahasiswa'}</strong>. Akun Anda belum diaktifkan oleh Admin Fakultas. Silakan hubungi Admin untuk mengaktifkan akun sebelum Anda dapat mengajukan peminjaman ruangan.
          </p>
          <div className="flex justify-center">
            <LogoutButton />
          </div>
        </div>
      </div>
    )
  }

  // Buat room list sederhana untuk WeeklyCalendar
  const calendarRooms = (rooms ?? []).map((r) => ({ id: r.id, name: r.name }))

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      {/* Navbar */}
      <header className="border-b border-slate-100 bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-900 flex items-center justify-center text-white font-bold text-lg">
              U
            </div>
            <div>
              <span className="font-bold text-slate-800 tracking-tight block leading-tight">Portal Mahasiswa</span>
              <span className="text-xs text-slate-500 font-medium">SIM-RUANGAN</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100/80 text-slate-700 text-sm font-semibold">
              <User className="h-4 w-4 text-blue-900" />
              {profile?.full_name}
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 space-y-8">
        {/* Top Row: Form + History */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Column: Form */}
          <section className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                <Calendar className="h-5 w-5 text-blue-900" />
                <h2 className="text-lg font-bold text-slate-900">Ajukan Peminjaman</h2>
              </div>
              <BookingForm rooms={rooms ?? []} userId={user.id} borrowerName={profile?.full_name ?? ''} />
            </div>
          </section>

          {/* Right Column: History */}
          <section className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 overflow-hidden">
              <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                <History className="h-5 w-5 text-blue-900" />
                <h2 className="text-lg font-bold text-slate-900">Riwayat Peminjaman</h2>
              </div>

              {myReservations && myReservations.length > 0 ? (
                <div className="overflow-x-auto -mx-6">
                  <div className="inline-block min-w-full align-middle px-6">
                    <table className="min-w-full divide-y divide-slate-100">
                      <thead>
                        <tr>
                          <th className="py-3 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Ruangan</th>
                          <th className="py-3 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Tanggal</th>
                          <th className="py-3 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Waktu</th>
                          <th className="py-3 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100/60">
                        {myReservations.map((r) => {
                          let badgeClass = "bg-amber-50 text-amber-700 border-amber-200/50"
                          if (r.status === 'Approved') {
                            badgeClass = "bg-emerald-50 text-emerald-700 border-emerald-200/50"
                          } else if (r.status === 'Rejected') {
                            badgeClass = "bg-rose-50 text-rose-700 border-rose-200/50"
                          }
                          
                          return (
                            <tr key={r.id} className="hover:bg-slate-50/50 transition-colors">
                              {/* @ts-expect-error -- relasi rooms via join, tipe disederhanakan untuk starter */}
                              <td className="py-4 px-4 text-sm font-semibold text-slate-900">{r.rooms?.name}</td>
                              <td className="py-4 px-4 text-sm text-slate-600">{r.date}</td>
                              <td className="py-4 px-4 text-sm text-slate-600">
                                {r.start_time?.slice(0, 5)} - {r.end_time?.slice(0, 5)}
                              </td>
                              <td className="py-4 px-4 text-sm">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badgeClass}`}>
                                  {r.status}
                                </span>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 border border-dashed border-slate-200 rounded-2xl">
                  <BadgeInfo className="h-8 w-8 text-slate-400 mx-auto mb-3" />
                  <p className="text-sm text-slate-500 font-medium">Belum ada riwayat peminjaman.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Bottom Row: Weekly Calendar (Fitur 2) */}
        <section>
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
              <Clock className="h-5 w-5 text-blue-900" />
              <h2 className="text-lg font-bold text-slate-900">Jadwal Ketersediaan Ruangan</h2>
            </div>
            <WeeklyCalendar rooms={calendarRooms} />
          </div>
        </section>
      </main>
    </div>
  )
}
