'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateReservationStatus(reservationId: string, status: 'Approved' | 'Rejected') {
  const supabase = await createClient()

  // Tidak perlu cek role manual di sini -- policy RLS "Admin dapat
  // memvalidasi reservasi fakultasnya" di schema.sql yang menegakkan ini.
  // Kalau yang menjalankan bukan admin/superadmin, query ini akan gagal diam
  // -- (0 baris ter-update) alih-alih meng-update data yang bukan wewenangnya.
  const { error } = await supabase.from('reservations').update({ status }).eq('id', reservationId)

  if (error) {
    return { success: false, message: error.message }
  }

  revalidatePath('/admin')
  return { success: true }
}
