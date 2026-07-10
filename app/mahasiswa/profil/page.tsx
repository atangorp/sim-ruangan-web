import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import ProfileForm from './ProfileForm'
import LogoutButton from '@/app/components/LogoutButton'
import Link from 'next/link'
import { User, ArrowRight, Settings } from '@/app/components/Icons'

export default async function ProfilPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, email, identifier_code, role, faculty_id, telegram_chat_id, is_approved')
    .eq('id', user.id)
    .single()

  // Ambil nama fakultas
  let facultyName = '-'
  if (profile?.faculty_id) {
    const { data: faculty } = await supabase
      .from('faculties')
      .select('name')
      .eq('id', profile.faculty_id)
      .single()
    facultyName = faculty?.name ?? '-'
  }

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      {/* Navbar */}
      <header className="navbar bg-white/90 backdrop-blur-lg shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 shrink-0">
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Logo_UNESA_%28Universitas_Negeri_Surabaya%29.png" alt="UNESA Logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <span className="font-bold text-slate-800 tracking-tight block leading-tight">Profil Saya</span>
              <span className="text-[11px] text-slate-500 font-medium">SIM-RUANGAN</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/mahasiswa"
              className="btn btn-sm btn-secondary"
            >
              <ArrowRight className="h-3.5 w-3.5 rotate-180" />
              Dashboard
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-6 py-10 space-y-8">
        {/* Profile info card */}
        <div className="card p-6 animate-fade-in-up fill-mode-both">
          <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
            <User className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">Informasi Profil</h2>
          </div>

          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">Nama Lengkap</label>
                <p className="text-sm font-semibold text-slate-900">{profile?.full_name || '-'}</p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">Email</label>
                <p className="text-sm text-slate-700">{profile?.email || user.email}</p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">NIM / Identifier</label>
                <p className="text-sm text-slate-700">{profile?.identifier_code || '-'}</p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">Fakultas</label>
                <p className="text-sm text-slate-700">{facultyName}</p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">Role</label>
                <p className="text-sm text-slate-700 capitalize">{profile?.role}</p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">Status</label>
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  profile?.is_approved
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50'
                    : 'bg-amber-50 text-amber-700 border border-amber-200/50'
                }`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${profile?.is_approved ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                  {profile?.is_approved ? 'Aktif' : 'Belum Diaktifkan'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Telegram integration card */}
        <div className="card p-6 animate-fade-in-up fill-mode-both delay-200">
          <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
            <Settings className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">Hubungkan Telegram</h2>
          </div>

          <div className="rounded-xl bg-blue-50/60 border border-blue-100 p-4 mb-6">
            <p className="text-sm text-blue-800 leading-relaxed">
              <strong>Kenapa perlu menghubungkan Telegram?</strong><br />
              Agar Anda menerima notifikasi otomatis saat pengajuan peminjaman disetujui atau ditolak oleh Admin, dan bisa melakukan booking langsung dari chat <a href="https://t.me/simruangan_unesa_bot" target="_blank" rel="noopener noreferrer" className="font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 transition-colors">@simruangan_unesa_bot</a>.
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 mb-6">
            <p className="text-sm text-slate-700 font-semibold mb-2">Cara mendapatkan Chat ID:</p>
            <ol className="text-sm text-slate-600 space-y-1.5 list-decimal list-inside">
              <li>Buka Telegram, cari <strong>@userinfobot</strong></li>
              <li>Klik <strong>Start</strong></li>
              <li>Bot akan membalas — cari baris <strong>Id:</strong></li>
              <li>Copy angka tersebut dan paste di form di bawah</li>
            </ol>
          </div>

          <ProfileForm
            userId={user.id}
            currentTelegramId={profile?.telegram_chat_id ?? ''}
          />
        </div>
      </main>
    </div>
  )
}
