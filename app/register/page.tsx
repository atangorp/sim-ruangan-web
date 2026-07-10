'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Mail, Lock, User, Hash, AlertCircle, Loader2, ArrowRight, Eye, EyeOff, CheckCircle, UserPlus } from '@/app/components/Icons'
import Link from 'next/link'

export default function RegisterPage() {
  const router = useRouter()
  const supabase = createClient()
  const [fullName, setFullName] = useState('')
  const [identifierCode, setIdentifierCode] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (password !== confirmPassword) {
      setError('Kata sandi dan konfirmasi tidak cocok.')
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setError('Kata sandi minimal 6 karakter.')
      setLoading(false)
      return
    }

    // 1. Sign up ke Supabase Auth — trigger handle_new_user() otomatis
    //    membuat baris di profiles dengan role=mahasiswa & is_approved=false
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    })

    if (signUpError) {
      setError(signUpError.message)
      setLoading(false)
      return
    }

    // 2. Update profil dengan nama & NIM
    if (signUpData.user) {
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          full_name: fullName,
          identifier_code: identifierCode || null,
        })
        .eq('id', signUpData.user.id)

      if (profileError) {
        // Bukan fatal — akun sudah terbuat, profil bisa diisi nanti
        console.warn('Gagal update profil:', profileError.message)
      }
    }

    setSuccess(true)
    setLoading(false)
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50/50 relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl -z-10" />

        <div className="max-w-md w-full card p-8 text-center animate-scale-in">
          <div className="mx-auto h-16 w-16 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
            <CheckCircle className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-3">
            Pendaftaran Berhasil!
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed mb-8">
            Akun Anda telah terdaftar. Silakan tunggu hingga{' '}
            <strong className="text-slate-700">Admin Fakultas</strong>{' '}
            mengaktifkan akun Anda sebelum dapat mengajukan peminjaman ruangan.
          </p>
          <Link href="/login" className="btn btn-primary btn-lg w-full group">
            Ke Halaman Login
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-6 bg-white relative overflow-hidden">
      <div className="absolute top-6 left-6 md:top-8 md:left-8 z-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors group bg-white/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-slate-200/50 shadow-sm md:shadow-none md:border-transparent md:bg-transparent md:px-0 md:py-0">
          <ArrowRight className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-1" />
          Kembali ke Beranda
        </Link>
      </div>

      {/* Background decorations */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-blue-100/40 to-indigo-200/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-gradient-to-br from-amber-100/30 to-orange-100/20 rounded-full blur-3xl -z-10" />

      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Link href="/" className="h-16 w-16 shrink-0 hover:scale-105 transition-transform">
            <img src="/logo-unesa.png" alt="UNESA Logo" className="h-full w-full object-contain drop-shadow-md" />
          </Link>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Daftar Akun Baru
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Gunakan email kampus Anda untuk mendaftar.
          </p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleRegister} className="space-y-4">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Nama Lengkap
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="h-4 w-4" />
                </div>
                <input
                  id="fullName"
                  type="text"
                  placeholder="Nama lengkap Anda"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="input-field pl-10"
                  required
                />
              </div>
            </div>

            {/* NIM */}
            <div>
              <label htmlFor="nim" className="block text-sm font-semibold text-slate-700 mb-1.5">
                NIM <span className="font-normal text-slate-400">(opsional)</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Hash className="h-4 w-4" />
                </div>
                <input
                  id="nim"
                  type="text"
                  placeholder="22051204xxx"
                  value={identifierCode}
                  onChange={(e) => setIdentifierCode(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Email Kampus
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-4 w-4" />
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
              <label htmlFor="registerPassword" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  id="registerPassword"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Minimal 6 karakter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10 pr-10"
                  required
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Konfirmasi Kata Sandi
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  id="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Ulangi kata sandi"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="input-field pl-10"
                  required
                  autoComplete="new-password"
                />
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
              className="btn btn-primary w-full btn-lg group mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4.5 w-4.5 animate-spin" />
                  Mendaftarkan...
                </>
              ) : (
                <>
                  <UserPlus className="h-4.5 w-4.5" />
                  Daftar Akun
                </>
              )}
            </button>
          </form>
        </div>

        {/* Login link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-500">
            Sudah punya akun?{' '}
            <Link href="/login" className="font-semibold text-blue-700 hover:text-blue-800 transition-colors">
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
