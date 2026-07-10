'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Mail, Lock, AlertCircle, Loader2, ArrowRight, Eye, EyeOff, Building2, ShieldCheck, Bell } from '@/app/components/Icons'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const supabase = createClient()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    // Ambil role dari profiles untuk menentukan tujuan redirect.
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user?.id)
      .single()

    router.push(profile?.role === 'admin' || profile?.role === 'superadmin' ? '/admin' : '/mahasiswa')
    router.refresh()
  }

  return (
    <div className="min-h-screen flex">
      {/* ═══════════════════════════════════════════════════
          LEFT — Branding panel (hidden on mobile)
         ═══════════════════════════════════════════════════ */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 gradient-hero" />

        {/* Pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:3rem_3rem]" />

        {/* Decorative shapes */}
        <div className="absolute top-20 right-20 w-32 h-32 bg-white/5 rounded-3xl rotate-12 animate-float-slow" />
        <div className="absolute bottom-32 left-16 w-24 h-24 bg-white/5 rounded-2xl -rotate-12 animate-float delay-300" />
        <div className="absolute top-1/2 right-12 w-16 h-16 bg-amber-400/10 rounded-xl rotate-45 animate-float delay-500" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center p-16 max-w-lg">
          <div className="h-16 w-16 rounded-2xl bg-white p-2.5 flex items-center justify-center mb-8 shadow-xl">
            <img src="/logo-unesa.png" alt="UNESA Logo" className="h-full w-full object-contain drop-shadow-sm" />
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-4">
            SIM Peminjaman Ruangan
          </h2>
          <p className="text-blue-100/80 text-lg leading-relaxed mb-12">
            Sistem reservasi ruang kampus terintegrasi dengan notifikasi
            Telegram otomatis dan otomasi workflow n8n.
          </p>

          {/* Feature bullets */}
          <div className="space-y-4">
            {[
              { icon: <Building2 className="h-4 w-4" />, text: 'Pilih ruangan sesuai fakultas' },
              { icon: <ShieldCheck className="h-4 w-4" />, text: 'RBAC berlapis untuk keamanan' },
              { icon: <Bell className="h-4 w-4" />, text: 'Notifikasi real-time via Telegram' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-blue-100/90">
                <div className="h-8 w-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════
          RIGHT — Login Form
         ═══════════════════════════════════════════════════ */}
      <div className="flex-1 flex flex-col justify-center py-12 px-6 sm:px-12 lg:px-16 bg-white relative">
        <div className="absolute top-6 left-6 sm:top-8 sm:left-12 lg:left-16 z-20">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors group bg-white/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-slate-200/50 shadow-sm sm:shadow-none sm:border-transparent sm:bg-transparent sm:px-0 sm:py-0">
            <ArrowRight className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-1" />
            Kembali ke Beranda
          </Link>
        </div>

        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-50/40 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-50/30 rounded-full blur-3xl -z-10" />

        <div className="w-full max-w-md mx-auto">
          {/* Mobile logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <Link href="/" className="h-16 w-16 shrink-0 hover:scale-105 transition-transform">
            <img src="/logo-unesa.png" alt="UNESA Logo" className="h-full w-full object-contain drop-shadow-md" />
          </Link>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Masuk ke Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Gunakan email kampus yang terdaftar di sistem.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Email Kampus
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="nama@unesa.ac.id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4.5 w-4.5" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10 pr-10"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl bg-rose-50 border border-rose-100 p-4 animate-fade-in-down">
                <div className="flex gap-2.5">
                  <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
                  <div className="text-sm text-rose-700 font-medium">{error}</div>
                </div>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full btn-lg group"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4.5 w-4.5 animate-spin" />
                  Memproses...
                </>
              ) : (
                <>
                  Masuk Ke Dashboard
                  <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          {/* Register link */}
          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500">
              Belum punya akun?{' '}
              <Link href="/register" className="font-semibold text-blue-700 hover:text-blue-800 transition-colors">
                Daftar di sini
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
