import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import RoomList from './RoomList'
import LogoutButton from '@/app/components/LogoutButton'
import { User, ArrowRight } from '@/app/components/Icons'

export default async function RoomsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, full_name, faculty_id')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin' && profile?.role !== 'superadmin') {
    redirect('/mahasiswa')
  }

  const { data: rooms } = await supabase
    .from('rooms')
    .select('id, name, capacity, facilities')
    .eq('faculty_id', profile?.faculty_id)
    .order('name')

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
              <span className="font-bold text-slate-800 tracking-tight block leading-tight">Manajemen Ruangan</span>
              <span className="text-xs text-slate-500 font-medium">SIM-RUANGAN</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200/50 rounded-lg hover:bg-amber-100 transition-colors"
            >
              <ArrowRight className="h-3.5 w-3.5 rotate-180" />
              Dashboard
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
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10">
        <RoomList rooms={rooms ?? []} facultyId={profile?.faculty_id ?? ''} />
      </main>
    </div>
  )
}
