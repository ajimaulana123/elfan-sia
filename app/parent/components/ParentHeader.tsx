'use client';

import { useRouter, usePathname } from 'next/navigation';

export default function ParentHeader() {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute inset-0 bg-white rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <img src="/logo.png" alt="Elfan AI Academy" className="w-14 h-14 relative z-10 bg-white rounded-xl p-2 shadow-lg" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-wide">ELFAN AI ACADEMY</h1>
              <p className="text-sm text-blue-100 flex items-center gap-2 mt-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Parent Portal
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sessionStorage.clear();
              router.push('/parent/login');
            }}
            className="px-6 py-2.5 bg-white text-red-600 hover:bg-red-50 rounded-lg text-sm font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>
        <nav className="flex gap-2 border-t border-white/20 pt-4">
          <button 
            onClick={() => router.push('/parent/dashboard')}
            className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
              isActive('/parent/dashboard')
                ? 'bg-white text-blue-600 shadow-lg'
                : 'text-white hover:bg-white/10'
            }`}
          >
            Profil
          </button>
          <button 
            onClick={() => router.push('/parent/nilai')}
            className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
              isActive('/parent/nilai')
                ? 'bg-white text-blue-600 shadow-lg'
                : 'text-white hover:bg-white/10'
            }`}
          >
            KHS
          </button>
          <button 
            onClick={() => router.push('/parent/presensi')}
            className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
              isActive('/parent/presensi')
                ? 'bg-white text-blue-600 shadow-lg'
                : 'text-white hover:bg-white/10'
            }`}
          >
            Presensi
          </button>
          <button 
            onClick={() => router.push('/parent/transkrip')}
            className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
              isActive('/parent/transkrip')
                ? 'bg-white text-blue-600 shadow-lg'
                : 'text-white hover:bg-white/10'
            }`}
          >
            Transkrip
          </button>
        </nav>
      </div>
    </div>
  );
}
