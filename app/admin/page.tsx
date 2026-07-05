import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import ApprovalButtons from './ApprovalButtons'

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

  // RLS policy "Lihat reservasi sendiri atau sesuai wewenang admin" otomatis
  // membatasi hasil ini cuma ke reservasi ruangan di fakultas admin ini
  // (kecuali superadmin, yang melihat semua).
  const { data: pending } = await supabase
    .from('reservations')
    .select('id, date, start_time, end_time, borrower_name, organization_name, status, rooms(name)')
    .eq('status', 'Pending')
    .order('date')

  return (
    <main style={{ maxWidth: 720, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Dashboard Admin — {profile?.full_name}</h1>
      <h2>Permohonan Menunggu Persetujuan</h2>

      {pending && pending.length > 0 ? (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th align="left">Peminjam</th>
              <th align="left">Ruangan</th>
              <th align="left">Tanggal</th>
              <th align="left">Waktu</th>
              <th align="left">Keperluan</th>
              <th align="left">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {pending.map((r) => (
              <tr key={r.id}>
                <td>{r.borrower_name}</td>
                {/* @ts-expect-error -- relasi rooms via join, tipe disederhanakan untuk starter */}
                <td>{r.rooms?.name}</td>
                <td>{r.date}</td>
                <td>
                  {r.start_time?.slice(0, 5)} - {r.end_time?.slice(0, 5)}
                </td>
                <td>{r.organization_name}</td>
                <td>
                  <ApprovalButtons reservationId={r.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Tidak ada permohonan yang menunggu.</p>
      )}
    </main>
  )
}
