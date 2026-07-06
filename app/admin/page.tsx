import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import ApprovalButtons from './ApprovalButtons'
import AccountButtons from './AccountButtons'
import LogoutButton from '@/app/components/LogoutButton'
import { User, ClipboardList, UserCheck, DoorOpen, Inbox, CheckSquare, Eye } from '@/app/components/Icons'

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

  // Akun belum aktif (Fitur 4)
  const { data: inactiveAccounts } = await supabase
    .from('profiles')
    .select('id, full_name, email, role, created_at')
    .eq('is_approved', false)
    .eq('role', 'mahasiswa')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      {/* Navbar */}
      <header className="border-b border-slate-100 bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-600 flex items-center justify-center text-white font-bold text-lg">
              A
            </div>
            <div>
              <span className="font-bold text-slate-800 tracking-tight block leading-tight">Dashboard Admin</span>
              <span className="text-xs text-slate-500 font-medium">SIM-RUANGAN</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/rooms"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200/50 rounded-lg hover:bg-amber-100 transition-colors"
            >
              <DoorOpen className="h-3.5 w-3.5" />
              Kelola Ruangan
            </Link>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100/80 text-slate-700 text-sm font-semibold">
              <User className="h-4 w-4 text-amber-600" />
              {profile?.full_name}
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 space-y-8">
        {/* Title area */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Persetujuan Peminjaman Ruangan</h1>
            <p className="text-slate-500 text-sm">
              Kelola pengajuan permohonan peminjaman ruangan kuliah dan fasilitas fakultas.
            </p>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center">
              <ClipboardList className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Menunggu Approval</span>
              <span className="text-2xl font-bold text-slate-950 block mt-0.5">{pending?.length ?? 0} Permohonan</span>
            </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center">
              <UserCheck className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Akun Belum Aktif</span>
              <span className="text-2xl font-bold text-slate-950 block mt-0.5">{inactiveAccounts?.length ?? 0} Akun</span>
            </div>
          </div>
        </div>

        {/* Pending Requests Card */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 overflow-hidden">
          <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
            <Inbox className="h-5 w-5 text-amber-600" />
            <h2 className="text-lg font-bold text-slate-900">Daftar Pengajuan Masuk</h2>
          </div>

          {pending && pending.length > 0 ? (
            <div className="overflow-x-auto -mx-6">
              <div className="inline-block min-w-full align-middle px-6">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead>
                    <tr>
                      <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Peminjam</th>
                      <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Ruangan</th>
                      <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Tanggal</th>
                      <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Waktu</th>
                      <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Keperluan</th>
                      <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Proposal</th>
                      <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {pending.map((r) => (
                      <tr key={r.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-4.5 px-4 text-sm">
                          <div className="font-semibold text-slate-900">{r.borrower_name}</div>
                        </td>
                        {/* @ts-expect-error -- relasi rooms via join, tipe disederhanakan untuk starter */}
                        <td className="py-4.5 px-4 text-sm text-slate-800 font-semibold">{r.rooms?.name}</td>
                        <td className="py-4.5 px-4 text-sm text-slate-600">{r.date}</td>
                        <td className="py-4.5 px-4 text-sm text-slate-600">
                          {r.start_time?.slice(0, 5)} - {r.end_time?.slice(0, 5)}
                        </td>
                        <td className="py-4.5 px-4 text-sm text-slate-600 max-w-xs truncate" title={r.organization_name ?? ''}>
                          {r.organization_name}
                        </td>
                        <td className="py-4.5 px-4 text-sm">
                          {r.proposal_url ? (
                            <a
                              href={r.proposal_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200/50 rounded-lg hover:bg-blue-100 transition-colors"
                            >
                              <Eye className="h-3 w-3" />
                              Lihat PDF
                            </a>
                          ) : (
                            <span className="text-xs text-slate-400 italic">Tidak ada</span>
                          )}
                        </td>
                        <td className="py-4.5 px-4 text-sm">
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
              <CheckSquare className="h-8 w-8 text-slate-400 mx-auto mb-3" />
              <p className="text-sm text-slate-500 font-medium">Tidak ada permohonan yang menunggu persetujuan.</p>
            </div>
          )}
        </div>

        {/* Account Activation Card (Fitur 4) */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 overflow-hidden">
          <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
            <UserCheck className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">Aktivasi Akun Mahasiswa</h2>
          </div>

          {inactiveAccounts && inactiveAccounts.length > 0 ? (
            <div className="overflow-x-auto -mx-6">
              <div className="inline-block min-w-full align-middle px-6">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead>
                    <tr>
                      <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Nama</th>
                      <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Email</th>
                      <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Tanggal Daftar</th>
                      <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {inactiveAccounts.map((acc) => (
                      <tr key={acc.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-4.5 px-4 text-sm font-semibold text-slate-900">{acc.full_name}</td>
                        <td className="py-4.5 px-4 text-sm text-slate-600">{acc.email}</td>
                        <td className="py-4.5 px-4 text-sm text-slate-600">
                          {acc.created_at ? new Date(acc.created_at).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          }) : '-'}
                        </td>
                        <td className="py-4.5 px-4 text-sm">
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
              <CheckSquare className="h-8 w-8 text-slate-400 mx-auto mb-3" />
              <p className="text-sm text-slate-500 font-medium">Semua akun mahasiswa sudah aktif.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
