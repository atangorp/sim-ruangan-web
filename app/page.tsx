import Link from "next/link";
import {
  Calendar,
  ShieldCheck,
  ArrowRight,
  Building2,
  Zap,
  Bell,
  Bot,
  Send,
  Sparkles,
  Workflow,
  GraduationCap,
  DoorOpen,
  Users,
  Clock,
  CheckCircle,
} from "@/app/components/Icons";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* ═══════════════════════════════════════════════════════
          NAVBAR — Glassmorphism sticky
         ═══════════════════════════════════════════════════════ */}
      <header className="navbar bg-white/80 backdrop-blur-lg border-b border-slate-100/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 shrink-0">
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Logo_UNESA_%28Universitas_Negeri_Surabaya%29.png" alt="UNESA Logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <span className="font-bold text-slate-800 tracking-tight block leading-tight">
                SIM-RUANGAN
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                Universitas Negeri Surabaya
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/register"
              className="btn btn-secondary btn-sm hide-mobile"
            >
              Daftar Akun
            </Link>
            <Link href="/login" className="btn btn-primary btn-sm">
              Masuk
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* ═══════════════════════════════════════════════════════
            HERO SECTION
           ═══════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden py-20 sm:py-28 lg:py-36">
          {/* Background decorations */}
          <div className="absolute inset-0 -z-10">
            {/* Grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40" />
            {/* Gradient orbs */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-blue-100/60 to-indigo-200/40 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-amber-100/40 to-orange-100/30 rounded-full blur-3xl" />
          </div>

          {/* Floating geometric decorations */}
          <div className="absolute top-20 right-[15%] w-16 h-16 bg-gradient-to-br from-blue-200/40 to-indigo-300/30 rounded-2xl rotate-12 animate-float-slow hide-mobile" />
          <div className="absolute bottom-24 left-[10%] w-12 h-12 bg-gradient-to-br from-amber-200/50 to-yellow-200/40 rounded-xl -rotate-6 animate-float delay-300 hide-mobile" />
          <div className="absolute top-40 left-[8%] w-8 h-8 bg-gradient-to-br from-emerald-200/40 to-teal-200/30 rounded-lg rotate-45 animate-float delay-500 hide-mobile" />

          <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
            {/* Tag badge */}
            <span className="animate-fade-in-down inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-blue-50/80 text-blue-700 border border-blue-100 mb-8 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
              Sistem Terintegrasi Telegram Bot & Otomasi n8n
            </span>

            {/* Headline */}
            <h1 className="animate-fade-in-up fill-mode-both text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl leading-[1.1]">
              <span className="text-slate-900">Reservasi Ruang Kampus </span>
              <span className="gradient-text">dalam Satu Portal</span>
            </h1>

            {/* Subtitle */}
            <p className="animate-fade-in-up fill-mode-both delay-200 mt-6 text-lg sm:text-xl text-slate-500 max-w-2xl leading-relaxed">
              Ajukan peminjaman ruangan kuliah, laboratorium, dan aula di
              lingkungan UNESA secara{" "}
              <strong className="text-slate-700">cepat</strong>,{" "}
              <strong className="text-slate-700">transparan</strong>, dan{" "}
              <strong className="text-slate-700">real-time</strong>.
            </p>

            {/* CTA buttons */}
            <div className="animate-fade-in-up fill-mode-both delay-300 mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
              <Link href="/login" className="btn btn-primary btn-lg group w-full sm:w-auto">
                Mulai Pinjam Ruangan
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="https://t.me/simruangan_unesa_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-lg w-full sm:w-auto"
              >
                <Bot className="h-5 w-5" />
                Coba Telegram Bot
              </a>
            </div>

            {/* Social proof strip */}
            <div className="animate-fade-in fill-mode-both delay-500 mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <DoorOpen className="h-4 w-4" />
                <span>
                  <strong className="text-slate-600">10+</strong> Ruangan
                </span>
              </div>
              <div className="h-4 w-px bg-slate-200 hide-mobile" />
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>
                  <strong className="text-slate-600">2</strong> Fakultas
                </span>
              </div>
              <div className="h-4 w-px bg-slate-200 hide-mobile" />
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                <span>
                  Notifikasi <strong className="text-slate-600">&lt; 2s</strong>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            HOW IT WORKS — 3-step visual flow
           ═══════════════════════════════════════════════════════ */}
        <section id="fitur" className="py-20 lg:py-28 bg-slate-50/70 border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 mb-4">
                <Sparkles className="h-3 w-3" />
                Alur Sederhana
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Tiga Langkah, Ruangan Siap
              </h2>
              <p className="mt-4 text-slate-500 text-lg">
                Proses peminjaman disederhanakan agar kegiatan akademik tetap
                berjalan lancar.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {/* Step 1 */}
              <div className="animate-fade-in-up fill-mode-both group card p-8 text-center relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 h-7 w-7 rounded-full gradient-primary text-white text-xs font-bold flex items-center justify-center shadow-md">
                  1
                </div>
                <div className="mx-auto h-14 w-14 rounded-2xl bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Building2 className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-slate-900">
                  Pilih Ruangan
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Cari dan pilih ruangan yang tersedia di fakultas Anda lengkap
                  dengan informasi kapasitas dan fasilitas.
                </p>
              </div>

              {/* Step 2 */}
              <div className="animate-fade-in-up fill-mode-both delay-200 group card p-8 text-center relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 h-7 w-7 rounded-full gradient-primary text-white text-xs font-bold flex items-center justify-center shadow-md">
                  2
                </div>
                <div className="mx-auto h-14 w-14 rounded-2xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Calendar className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-slate-900">
                  Ajukan Reservasi
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Isi tanggal, waktu, dan tujuan peminjaman — via dashboard web
                  atau langsung dari Telegram Bot.
                </p>
              </div>

              {/* Step 3 */}
              <div className="animate-fade-in-up fill-mode-both delay-400 group card p-8 text-center relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 h-7 w-7 rounded-full gradient-primary text-white text-xs font-bold flex items-center justify-center shadow-md">
                  3
                </div>
                <div className="mx-auto h-14 w-14 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <ShieldCheck className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-slate-900">
                  Persetujuan Real-time
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Admin meninjau pengajuan dan memberikan keputusan — notifikasi
                  otomatis terkirim ke Telegram Anda.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            FEATURE HIGHLIGHT — Keunggulan Sistem
           ═══════════════════════════════════════════════════════ */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-100 mb-4">
                <Zap className="h-3 w-3" />
                Fitur Unggulan
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Bukan Sekadar Formulir Online
              </h2>
              <p className="mt-4 text-slate-500 text-lg">
                Didukung otomasi cerdas dan keamanan berlapis untuk pengalaman
                peminjaman yang sesungguhnya efisien.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Feature cards */}
              {[
                {
                  icon: <Bot className="h-6 w-6" />,
                  iconBg: "bg-violet-50 border-violet-100 text-violet-600",
                  title: "Telegram Bot",
                  desc: "Booking dan cek ketersediaan ruangan langsung dari chat Telegram — tanpa perlu buka browser.",
                },
                {
                  icon: <Bell className="h-6 w-6" />,
                  iconBg: "bg-blue-50 border-blue-100 text-blue-600",
                  title: "Notifikasi Real-time",
                  desc: "Setiap keputusan admin langsung terkirim ke Telegram — approve maupun reject, dalam hitungan detik.",
                },
                {
                  icon: <Clock className="h-6 w-6" />,
                  iconBg: "bg-amber-50 border-amber-100 text-amber-600",
                  title: "Auto-release Jadwal",
                  desc: "Jadwal rutin yang tidak dikonfirmasi dosen otomatis dilepas menjadi slot kosong untuk mahasiswa lain.",
                },
                {
                  icon: <ShieldCheck className="h-6 w-6" />,
                  iconBg: "bg-emerald-50 border-emerald-100 text-emerald-600",
                  title: "RBAC Berlapis",
                  desc: "Row Level Security di database + middleware — proteksi ganda yang tidak bisa dilewati dari frontend.",
                },
                {
                  icon: <Workflow className="h-6 w-6" />,
                  iconBg: "bg-rose-50 border-rose-100 text-rose-600",
                  title: "Otomasi n8n",
                  desc: "Webhook Supabase + n8n mengorkestrasikan seluruh alur notifikasi tanpa satu baris kode backend tambahan.",
                },
                {
                  icon: <GraduationCap className="h-6 w-6" />,
                  iconBg: "bg-teal-50 border-teal-100 text-teal-600",
                  title: "Multi-Fakultas",
                  desc: "Setiap admin hanya mengelola ruangan fakultasnya — Superadmin mengawasi seluruh universitas.",
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="card-interactive p-6 group"
                >
                  <div
                    className={`h-12 w-12 rounded-xl border flex items-center justify-center mb-4 ${feature.iconBg} group-hover:scale-110 transition-transform duration-300`}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-base font-bold mb-2 text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            INTEGRATION HIGHLIGHT — Telegram + n8n
           ═══════════════════════════════════════════════════════ */}
        <section className="py-20 lg:py-28 bg-slate-50/70 border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left: Text */}
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-violet-50 text-violet-700 border border-violet-100 mb-6">
                  <Send className="h-3 w-3" />
                  Integrasi
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-6">
                  Booking dari{" "}
                  <span className="gradient-text">Telegram</span>,{" "}
                  Diproses oleh{" "}
                  <span className="gradient-text-accent">n8n</span>
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed mb-8">
                  Mahasiswa cukup kirim perintah sederhana ke bot Telegram.
                  Di balik layar, workflow n8n memvalidasi akun, mencatat
                  reservasi ke database, dan mengirim notifikasi — semuanya
                  otomatis.
                </p>

                <div className="space-y-4">
                  {[
                    {
                      cmd: "/cekruangan",
                      desc: "Cek ketersediaan ruangan berdasarkan tanggal & jam",
                    },
                    {
                      cmd: "/booking",
                      desc: "Lihat daftar ruangan yang bisa dipesan",
                    },
                    {
                      cmd: "BOOKING ...",
                      desc: "Ajukan peminjaman langsung dari chat",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-100 shadow-sm"
                    >
                      <div className="shrink-0 h-8 w-8 rounded-lg bg-violet-50 border border-violet-100 text-violet-600 flex items-center justify-center">
                        <CheckCircle className="h-4 w-4" />
                      </div>
                      <div>
                        <code className="text-sm font-bold text-slate-800">
                          {item.cmd}
                        </code>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Visual mockup */}
              <div className="relative">
                {/* Decorative glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-200/30 to-blue-200/30 rounded-3xl blur-2xl" />

                {/* Mock chat window */}
                <div className="relative bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
                  {/* Chat header */}
                  <div className="px-5 py-3.5 bg-gradient-to-r from-blue-600 to-violet-600 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center">
                      <Bot className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">SIM Ruangan Bot</p>
                      <p className="text-[10px] text-white/70">online</p>
                    </div>
                  </div>

                  {/* Chat messages */}
                  <div className="p-4 space-y-3 bg-slate-50/50 min-h-[260px]">
                    {/* User message */}
                    <div className="flex justify-end">
                      <div className="bg-blue-600 text-white rounded-2xl rounded-br-md px-4 py-2.5 text-sm max-w-[75%] shadow-sm">
                        /cekruangan 2026-07-10 09:00 11:00
                      </div>
                    </div>
                    {/* Bot reply */}
                    <div className="flex justify-start">
                      <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 text-sm max-w-[85%] shadow-sm border border-slate-100">
                        <p className="font-semibold text-slate-800 mb-2">
                          🏠 Ruangan Tersedia
                        </p>
                        <p className="text-slate-600 text-xs leading-relaxed">
                          📅 10 Juli 2026 | 09:00–11:00
                        </p>
                        <div className="mt-2 space-y-1">
                          <p className="text-xs text-slate-700">
                            ✅ Lab Komputer A (40 orang)
                          </p>
                          <p className="text-xs text-slate-700">
                            ✅ Aula FT (200 orang)
                          </p>
                        </div>
                      </div>
                    </div>
                    {/* User booking */}
                    <div className="flex justify-end">
                      <div className="bg-blue-600 text-white rounded-2xl rounded-br-md px-4 py-2.5 text-sm max-w-[85%] shadow-sm">
                        BOOKING Lab Komputer A 2026-07-10 09:00 11:00 Rapat HIMA
                      </div>
                    </div>
                    {/* Bot confirm */}
                    <div className="flex justify-start">
                      <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 text-sm max-w-[80%] shadow-sm border border-emerald-100">
                        <p className="text-emerald-700 font-semibold">
                          ✅ Booking berhasil!
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          Status: Menunggu Persetujuan Admin
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            CTA BOTTOM
           ═══════════════════════════════════════════════════════ */}
        <section className="py-20 lg:py-28">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              Siap Meminjam Ruangan?
            </h2>
            <p className="text-slate-500 text-lg mb-10 max-w-2xl mx-auto">
              Daftar dengan email kampus Anda dan mulai ajukan peminjaman
              dalam hitungan menit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <Link
                href="/register"
                className="btn btn-primary btn-lg group w-full sm:w-auto"
              >
                Daftar Sekarang
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/login"
                className="btn btn-secondary btn-lg w-full sm:w-auto"
              >
                Sudah Punya Akun? Masuk
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ═══════════════════════════════════════════════════════
          FOOTER
         ═══════════════════════════════════════════════════════ */}
      <footer className="border-t border-slate-100 bg-white py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 shrink-0">
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Logo_UNESA_%28Universitas_Negeri_Surabaya%29.png" alt="UNESA Logo" className="h-full w-full object-contain" />
            </div>
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} Universitas Negeri Surabaya
            </p>
          </div>
          <div className="flex gap-6 text-sm text-slate-400">
            <span className="font-semibold text-slate-500">
              SIM-RUANGAN v1.0
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
