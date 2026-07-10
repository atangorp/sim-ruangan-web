'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { LogOut } from '@/app/components/Icons'
import { useState } from 'react'

export default function LogoutButton() {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)

  async function handleLogout() {
    setLoading(true)
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="btn btn-sm text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/50 cursor-pointer"
      style={{ fontSize: '0.8125rem' }}
    >
      <LogOut className="h-3.5 w-3.5" />
      <span>{loading ? 'Keluar...' : 'Keluar'}</span>
    </button>
  )
}
