import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import BookingForm from './BookingForm'

export default async function MahasiswaPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  // RLS di database otomatis membatasi: query "rooms" cuma perlu filter
  // faculty_id di sisi query untuk UX, tapi proteksi sesungguhnya (mahasiswa
  // tidak bisa INSERT reservasi di fakultas lain) sudah ditegakkan oleh
  // policy "User dapat mengajukan reservasi di fakultas sendiri" di schema.sql.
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
      <main style={{ maxWidth: 480, margin: '80px auto', fontFamily: 'sans-serif' }}>
        <h1>Halo, {profile?.full_name ?? 'Mahasiswa'}</h1>
        <p>
          Akun kamu belum diaktifkan oleh Admin Fakultas. Silakan hubungi
          Admin untuk mengaktifkan akun sebelum bisa meminjam ruangan.
        </p>
      </main>
    )
  }

  return (
    <main style={{ maxWidth: 640, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Halo, {profile?.full_name}</h1>

      <section style={{ marginTop: 32 }}>
        <h2>Ajukan Peminjaman Ruangan</h2>
        <BookingForm rooms={rooms ?? []} userId={user.id} borrowerName={profile?.full_name ?? ''} />
      </section>

      <section style={{ marginTop: 40 }}>
        <h2>Riwayat Peminjaman Saya</h2>
        {myReservations && myReservations.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th align="left">Ruangan</th>
                <th align="left">Tanggal</th>
                <th align="left">Waktu</th>
                <th align="left">Status</th>
              </tr>
            </thead>
            <tbody>
              {myReservations.map((r) => (
                <tr key={r.id}>
                  {/* @ts-expect-error -- relasi rooms via join, tipe disederhanakan untuk starter */}
                  <td>{r.rooms?.name}</td>
                  <td>{r.date}</td>
                  <td>
                    {r.start_time?.slice(0, 5)} - {r.end_time?.slice(0, 5)}
                  </td>
                  <td>{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>Belum ada riwayat peminjaman.</p>
        )}
      </section>
    </main>
  )
}
