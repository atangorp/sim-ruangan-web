import { createBrowserClient } from '@supabase/ssr'

// Dipakai di Client Component ('use client'). Aman dipanggil berkali-kali,
// @supabase/ssr menangani reuse instance di balik layar.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    // Nama variabel ini menerima DUA jenis nilai (transisi penamaan Supabase 2026):
    // - project lama: isi dengan "anon key"
    // - project baru: isi dengan "publishable key" (sb_publishable_...)
    // Cek Settings > API Keys di dashboard Supabase kamu untuk tahu yang mana.
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  )
}
