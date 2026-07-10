import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import ApprovalButtons from './ApprovalButtons'
import AccountButtons from './AccountButtons'
import LogoutButton from '@/app/components/LogoutButton'
import StatusBadge from '@/app/components/StatusBadge'
import { User, ClipboardList, UserCheck, DoorOpen, Inbox, CheckSquare, Eye, BarChart3, History } from '@/app/components/Icons'

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('role, full_name').eq('id', user.id).single()

  if (profile?.role !== 'admin' && profile?.role !== 'superadmin') {
    redirect('/mahasiswa')
  }

  // Reservasi pending
  const { data: pending } = await supabase
    .from('reservations')
    .select('id, date, start_time, end_time, borrower_name, organization_name, status, proposal_url, rooms(name)')
    .eq('status', 'Pending')
    .order('date')

  // Reservasi terbaru (semua status, untuk tab riwayat)
  const { data: recentReservations } = await supabase
    .from('reservations')
    .select('id, date, start_time, end_time, borrower_name, organization_name, status, rooms(name)')
    .neq('status', 'Pending')
    .order('date', { ascending: false })
    .limit(20)

  // Akun belum aktif
  const { data: inactiveAccounts } = await supabase
    .from('profiles')
    .select('id, full_name, email, role, created_at')
    .eq('is_approved', false)
    .eq('role', 'mahasiswa')
    .order('created_at', { ascending: false })

  const pendingCount = pending?.length ?? 0
  const inactiveCount = inactiveAccounts?.length ?? 0
  const recentCount = recentReservations?.length ?? 0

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
              <span className="font-bold text-slate-800 tracking-tight block leading-tight">Dashboard Admin</span>
              <span className="text-[11px] text-slate-500 font-medium">SIM-RUANGAN</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/rooms"
              className="hide-mobile btn btn-sm bg-amber-50 text-amber-700 border border-amber-200/50 hover:bg-amber-100"
            >
              <DoorOpen className="h-3.5 w-3.5" />
              Kelola Ruangan
            </Link>
            <div className="hide-mobile flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100/80 text-slate-700 text-sm font-semibold">
              <User className="h-4 w-4 text-amber-600" />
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
        {/* Title */}
        <div className="animate-fade-in-up fill-mode-both">
          <h1 className="text-2xl font-bold text-slate-900">Persetujuan Peminjaman Ruangan</h1>
          <p className="text-slate-500 text-sm mt-1">
            Kelola pengajuan permohonan peminjaman ruangan kuliah dan fasilitas fakultas.
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid sm:grid-cols-3 gap-5 animate-fade-in-up fill-mode-both delay-100">
          <div className="card p-5 flex items-center gap-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-100/60 to-transparent rounded-bl-full" />
            <div className="h-12 w-12 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center relative z-10">
              <ClipboardList className="h-6 w-6" />
            </div>
            <div className="relative z-10">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Menunggu Approval</span>
              <span className="text-2xl font-bold text-slate-900 block mt-0.5">{pendingCount}</span>
            </div>
          </div>
          <div className="card p-5 flex items-center gap-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-100/60 to-transparent rounded-bl-full" />
            <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center relative z-10">
              <UserCheck className="h-6 w-6" />
            </div>
            <div className="relative z-10">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Akun Belum Aktif</span>
              <span className="text-2xl font-bold text-slate-900 block mt-0.5">{inactiveCount}</span>
            </div>
          </div>
          <div className="card p-5 flex items-center gap-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-100/60 to-transparent rounded-bl-full" />
            <div className="h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center relative z-10">
              <BarChart3 className="h-6 w-6" />
            </div>
            <div className="relative z-10">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Sudah Diproses</span>
              <span className="text-2xl font-bold text-slate-900 block mt-0.5">{recentCount}</span>
            </div>
          </div>
        </div>

        {/* Pending Requests Card */}
        <div className="card p-6 overflow-hidden animate-fade-in-up fill-mode-both delay-200">
          <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
            <Inbox className="h-5 w-5 text-amber-600" />
            <h2 className="text-lg font-bold text-slate-900">Daftar Pengajuan Masuk</h2>
            {pendingCount > 0 && (
              <span className="ml-auto badge badge-pending">{pendingCount} menunggu</span>
            )}
          </div>

          {pending && pending.length > 0 ? (
            <div className="overflow-x-auto -mx-6">
              <div className="inline-block min-w-full align-middle px-6">
                <table className="min-w-full">
                  <thead>
                    <tr>
                      <th className="table-header">Peminjam</th>
                      <th className="table-header">Ruangan</th>
                      <th className="table-header">Tanggal</th>
                      <th className="table-header">Waktu</th>
                      <th className="table-header">Keperluan</th>
                      <th className="table-header">Proposal</th>
                      <th className="table-header">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pending.map((r) => (
                      <tr key={r.id} className="table-row">
                        <td className="table-cell">
                          <span className="font-semibold text-slate-900">{r.borrower_name}</span>
                        </td>
                        {/* @ts-expect-error -- relasi rooms via join, tipe disederhanakan untuk starter */}
                        <td className="table-cell font-semibold text-slate-800">{r.rooms?.name}</td>
                        <td className="table-cell">{r.date}</td>
                        <td className="table-cell">
                          {r.start_time?.slice(0, 5)} – {r.end_time?.slice(0, 5)}
                        </td>
                        <td className="table-cell max-w-[140px] truncate" title={r.organization_name ?? ''}>
                          {r.organization_name}
                        </td>
                        <td className="table-cell">
                          {r.proposal_url ? (
                            <a
                              href={r.proposal_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm bg-blue-50 text-blue-700 border border-blue-200/50 hover:bg-blue-100"
                            >
                              <Eye className="h-3 w-3" />
                              PDF
                            </a>
                          ) : (
                            <span className="text-xs text-slate-400 italic">—</span>
                          )}
                        </td>
                        <td className="table-cell">
                          <ApprovalButtons reservationId={r.id} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 border border-dashed border-slate-200 rounded-2xl">
              <CheckSquare className="h-8 w-8 text-slate-300 mx-auto mb-3" />
              <p className="text-sm text-slate-500 font-medium">Tidak ada permohonan yang menunggu persetujuan.</p>
            </div>
          )}
        </div>

        {/* Recent Reservations (processed) */}
        {recentReservations && recentReservations.length > 0 && (
          <div className="card p-6 overflow-hidden animate-fade-in-up fill-mode-both delay-300">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
              <History className="h-5 w-5 text-blue-700" />
              <h2 className="text-lg font-bold text-slate-900">Riwayat Diproses</h2>
            </div>

            <div className="overflow-x-auto -mx-6">
              <div className="inline-block min-w-full align-middle px-6">
                <table className="min-w-full">
                  <thead>
                    <tr>
                      <th className="table-header">Peminjam</th>
                      <th className="table-header">Ruangan</th>
                      <th className="table-header">Tanggal</th>
                      <th className="table-header">Waktu</th>
                      <th className="table-header">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentReservations.map((r) => (
                      <tr key={r.id} className="table-row">
                        <td className="table-cell font-semibold text-slate-900">{r.borrower_name}</td>
                        {/* @ts-expect-error -- relasi rooms via join */}
                        <td className="table-cell text-slate-800">{r.rooms?.name}</td>
                        <td className="table-cell">{r.date}</td>
                        <td className="table-cell">
                          {r.start_time?.slice(0, 5)} – {r.end_time?.slice(0, 5)}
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
          </div>
        )}

        {/* Account Activation Card */}
        <div className="card p-6 overflow-hidden animate-fade-in-up fill-mode-both delay-400">
          <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
            <UserCheck className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">Aktivasi Akun Mahasiswa</h2>
            {inactiveCount > 0 && (
              <span className="ml-auto badge badge-pending">{inactiveCount} menunggu</span>
            )}
          </div>

          {inactiveAccounts && inactiveAccounts.length > 0 ? (
            <div className="overflow-x-auto -mx-6">
              <div className="inline-block min-w-full align-middle px-6">
                <table className="min-w-full">
                  <thead>
                    <tr>
                      <th className="table-header">Nama</th>
                      <th className="table-header">Email</th>
                      <th className="table-header">Tanggal Daftar</th>
                      <th className="table-header">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inactiveAccounts.map((acc) => (
                      <tr key={acc.id} className="table-row">
                        <td className="table-cell font-semibold text-slate-900">{acc.full_name || '-'}</td>
                        <td className="table-cell">{acc.email}</td>
                        <td className="table-cell">
                          {acc.created_at ? new Date(acc.created_at).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          }) : '-'}
                        </td>
                        <td className="table-cell">
                          <AccountButtons profileId={acc.id} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 border border-dashed border-slate-200 rounded-2xl">
              <CheckSquare className="h-8 w-8 text-slate-300 mx-auto mb-3" />
              <p className="text-sm text-slate-500 font-medium">Semua akun mahasiswa sudah aktif.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
