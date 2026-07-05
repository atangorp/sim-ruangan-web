import Link from "next/link";
import { Calendar, ShieldCheck, ArrowRight, Building2 } from "@/app/components/Icons";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between">
      {/* Header */}
      <header className="border-b border-slate-100 bg-white/95 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-900 flex items-center justify-center text-white shadow-md shadow-blue-900/10 font-bold text-lg">
              U
            </div>
            <div>
              <span className="font-bold text-slate-800 tracking-tight block leading-tight">SIM-RUANGAN</span>
              <span className="text-xs text-slate-500 font-medium">Universitas Negeri Surabaya</span>
            </div>
          </div>
          <Link
            href="/login"
            className="inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-white bg-blue-900 hover:bg-blue-800 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
          >
            Masuk Ke Sistem
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden py-24 sm:py-32">
          {/* Decorative background grid */}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60" />
          
          <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-100 mb-8 animate-fade-in">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />
              Sistem Informasi Peminjaman Ruangan Terintegrasi
            </span>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 max-w-4xl leading-tight">
              Kemudahan Reservasi Ruang & Fasilitas Kampus dalam Satu Portal
            </h1>
            
            <p className="mt-6 text-lg text-slate-500 max-w-2xl leading-relaxed">
              Ajukan permohonan peminjaman ruangan kuliah, auditorium, aula, dan laboratorium di lingkungan Universitas Negeri Surabaya secara cepat, transparan, dan terpantau.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-blue-900 hover:bg-blue-800 rounded-xl transition-all duration-200 shadow-lg shadow-blue-900/10 cursor-pointer gap-2 group"
              >
                Mulai Pinjam Ruangan
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#fitur"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all duration-200 cursor-pointer"
              >
                Pelajari Fitur
              </a>
            </div>
          </div>
        </section>

        {/* Feature Section */}
        <section id="fitur" className="py-20 bg-slate-50/50 border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">Alur Peminjaman Praktis & Efisien</h2>
              <p className="mt-4 text-slate-550">Proses peminjaman ruangan disederhanakan agar kegiatan akademik dan kemahasiswaan tetap berjalan lancar.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center mb-6">
                  <Building2 className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">Pilih Ruangan</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Cari dan pilih ruangan yang tersedia di fakultas Anda lengkap dengan informasi kapasitas dan fasilitas penunjang.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center mb-6">
                  <Calendar className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">Ajukan Reservasi</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Isi tanggal, waktu peminjaman, organisasi, serta tujuan peminjaman secara lengkap langsung melalui dashboard Mahasiswa.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center mb-6">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">Persetujuan Admin</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Admin fakultas akan meninjau pengajuan dan memberikan keputusan persetujuan secara real-time demi ketertiban penggunaan ruang.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Universitas Negeri Surabaya. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <span className="font-semibold text-slate-600">SIM-RUANGAN v1.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
