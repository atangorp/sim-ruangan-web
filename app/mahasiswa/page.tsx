import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import BookingForm from './BookingForm'
import LogoutButton from '@/app/components/LogoutButton'
import WeeklyCalendar from '@/app/components/WeeklyCalendar'
import StatusBadge from '@/app/components/StatusBadge'
import Link from 'next/link'
import { User, Calendar, History, ShieldAlert, Clock, ClipboardList, CheckCircle, DoorOpen, Settings } from '@/app/components/Icons'

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 11) return 'Selamat Pagi'
  if (hour < 15) return 'Selamat Siang'
  if (hour < 18) return 'Selamat Sore'
  return 'Selamat Malam'
}

export default async function MahasiswaPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, faculty_id, is_approved, telegram_chat_id')
    .eq('id', user.id)
    .single()

  const { data: rooms } = await supabase
    .from('rooms')
    .select('id, name, capacity, facilities')
    .eq('faculty_id', profile?.faculty_id)
    .order('name')

  const { data: myReservations } = await supabase
    .from('reservations')
    .select('id, date, start_time, end_time, status, purpose_type, organization_name, rooms(name)')
    .eq('user_id', user.id)
    .order('date', { ascending: false })

  // Hitung stats
  const totalBookings = myReservations?.length ?? 0
  const pendingCount = myReservations?.filter((r) => r.status === 'Pending').length ?? 0
  const approvedCount = myReservations?.filter((r) => r.status === 'Approved').length ?? 0

  if (!profile?.is_approved) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center p-6 bg-slate-50/50 relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl -z-10" />

        <div className="max-w-md w-full card p-8 text-center animate-scale-in">
          <div className="mx-auto h-16 w-16 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center mb-6">
            <ShieldAlert className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-3">Akun Belum Aktif</h1>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            Halo, <strong className="text-slate-800">{profile?.full_name ?? 'Mahasiswa'}</strong>. Akun Anda belum diaktifkan oleh Admin Fakultas. Silakan hubungi Admin untuk mengaktifkan akun sebelum Anda dapat mengajukan peminjaman ruangan.
          </p>
          <LogoutButton />
        </div>
      </div>
    )
  }

  const calendarRooms = (rooms ?? []).map((r) => ({ id: r.id, name: r.name }))

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      {/* ═══════════════════════════════════════════════════
          NAVBAR
         ═══════════════════════════════════════════════════ */}
      <header className="navbar bg-white/90 backdrop-blur-lg shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 shrink-0">
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Logo_UNESA_%28Universitas_Negeri_Surabaya%29.png" alt="UNESA Logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <span className="font-bold text-slate-800 tracking-tight block leading-tight">Portal Mahasiswa</span>
              <span className="text-[11px] text-slate-500 font-medium">SIM-RUANGAN</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/mahasiswa/profil"
              className="hide-mobile btn btn-sm btn-ghost text-slate-600"
            >
              <Settings className="h-3.5 w-3.5" />
              Profil
            </Link>
            <div className="hide-mobile flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100/80 text-slate-700 text-sm font-semibold">
              <User className="h-4 w-4 text-blue-700" />
              {profile?.full_name}
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════
          MAIN CONTENT
         ═══════════════════════════════════════════════════ */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 space-y-8">
        {/* Welcome banner */}
        <div className="animate-fade-in-up fill-mode-both">
          <h1 className="text-2xl font-bold text-slate-900">
            {getGreeting()}, {profile?.full_name?.split(' ')[0] ?? 'Mahasiswa'} 👋
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Kelola peminjaman ruangan kampus Anda dari sini.
            {!profile?.telegram_chat_id && (
              <Link href="/mahasiswa/profil" className="ml-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                Hubungkan Telegram →
              </Link>
            )}
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-3 gap-4 animate-fade-in-up fill-mode-both delay-100">
          <div className="card p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
              <ClipboardList className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Total</span>
              <span className="text-xl font-bold text-slate-900">{totalBookings}</span>
            </div>
          </div>
          <div className="card p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Pending</span>
              <span className="text-xl font-bold text-slate-900">{pendingCount}</span>
            </div>
          </div>
          <div className="card p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Disetujui</span>
              <span className="text-xl font-bold text-slate-900">{approvedCount}</span>
            </div>
          </div>
        </div>

        {/* Two-column: Form + History */}
        <div className="grid lg:grid-cols-12 gap-8 animate-fade-in-up fill-mode-both delay-200">
          {/* Left: Form */}
          <section className="lg:col-span-5 space-y-6">
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                <Calendar className="h-5 w-5 text-blue-700" />
                <h2 className="text-lg font-bold text-slate-900">Ajukan Peminjaman</h2>
              </div>
              <BookingForm rooms={rooms ?? []} userId={user.id} borrowerName={profile?.full_name ?? ''} />
            </div>
          </section>

          {/* Right: History */}
          <section className="lg:col-span-7 space-y-6">
            <div className="card p-6 overflow-hidden">
              <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                <History className="h-5 w-5 text-blue-700" />
                <h2 className="text-lg font-bold text-slate-900">Riwayat Peminjaman</h2>
              </div>

              {myReservations && myReservations.length > 0 ? (
                <div className="overflow-x-auto -mx-6">
                  <div className="inline-block min-w-full align-middle px-6">
                    <table className="min-w-full">
                      <thead>
                        <tr>
                          <th className="table-header">Ruangan</th>
                          <th className="table-header">Tanggal</th>
                          <th className="table-header">Waktu</th>
                          <th className="table-header">Keperluan</th>
                          <th className="table-header">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {myReservations.map((r) => (
                          <tr key={r.id} className="table-row">
                            {/* @ts-expect-error -- relasi rooms via join, tipe disederhanakan untuk starter */}
                            <td className="table-cell font-semibold text-slate-900">{r.rooms?.name}</td>
                            <td className="table-cell">{r.date}</td>
                            <td className="table-cell">
                              {r.start_time?.slice(0, 5)} – {r.end_time?.slice(0, 5)}
                            </td>
                            <td className="table-cell max-w-[140px] truncate" title={r.organization_name ?? r.purpose_type}>
                              {r.organization_name || r.purpose_type}
                            </td>
                            <td className="table-cell">
                              <StatusBadge status={r.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 border border-dashed border-slate-200 rounded-2xl">
                  <DoorOpen className="h-8 w-8 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-500 font-medium">Belum ada riwayat peminjaman.</p>
                  <p className="text-xs text-slate-400 mt-1">Ajukan peminjaman pertama Anda di sebelah kiri.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Weekly Calendar */}
        <section className="animate-fade-in-up fill-mode-both delay-300">
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
              <Calendar className="h-5 w-5 text-blue-700" />
              <h2 className="text-lg font-bold text-slate-900">Jadwal Ketersediaan Ruangan</h2>
            </div>
            <WeeklyCalendar rooms={calendarRooms} />
          </div>
        </section>
      </main>
    </div>
  )
}
