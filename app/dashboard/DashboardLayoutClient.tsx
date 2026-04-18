'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { logoutAction } from '@/app/actions/auth-actions'
import { getRoleLabel, getRoleBadgeColor } from '@/lib/role-utils'
import { useAutoLogout } from '@/hooks/useAutoLogout'

interface DashboardLayoutClientProps {
  children: React.ReactNode
  session: {
    email: string
    role: string
    name?: string
    isWaliKelas?: boolean
    fotoProfil?: string | null
  }
}

export default function DashboardLayoutClient({ children, session }: DashboardLayoutClientProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false)
  const pathname = usePathname()
  
  // Enable auto-logout after 1 hour of inactivity
  useAutoLogout()

  const isActive = (path: string) => {
    // Exact match for dashboard home
    if (path === '/dashboard') {
      return pathname === path
    }
    
    // For perwalian routes, be more specific
    if (path === '/dashboard/perwalian') {
      return pathname === '/dashboard/perwalian'
    }
    
    if (path === '/dashboard/perwalian/catatan') {
      return pathname.startsWith('/dashboard/perwalian/catatan')
    }
    
    // For other routes, use startsWith
    return pathname.startsWith(path)
  }

  const getLinkClass = (path: string) => {
    const baseClass = "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 relative group text-sm font-medium"
    if (isActive(path)) {
      return `${baseClass} bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30`
    }
    return `${baseClass} text-slate-300 hover:bg-slate-700/50 hover:text-white`
  }

  const getLinkStyle = (path: string) => {
    return {}
  }

  const NavLink = ({ href, children, icon }: { href: string; children: React.ReactNode; icon: React.ReactNode }) => (
    <a
      href={href}
      className={getLinkClass(href)}
      style={getLinkStyle(href)}
      onClick={() => setSidebarOpen(false)}
    >
      {isActive(href) && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-yellow-400 rounded-r-full shadow-lg"></div>
      )}
      <div className={`${isActive(href) ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'} transition-colors`}>
        {icon}
      </div>
      <span>{children}</span>
      {isActive(href) && (
        <div className="ml-auto">
          <div className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></div>
        </div>
      )}
    </a>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex h-screen">
        {/* Sidebar */}
        <aside
          className={`
            fixed lg:static top-0 bottom-0 left-0 z-30 w-64 shadow-2xl
            transform transition-transform duration-300 ease-in-out
            bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}
        >
          {/* Sidebar Header */}
          <div className="h-20 px-4 flex items-center border-b border-slate-700/50 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 backdrop-blur-sm">
            <div className="flex items-center gap-3 w-full">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-2 shadow-lg">
                <img src="/logo.png" alt="Elfan AI Academy" className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h1 className="text-sm font-bold text-white leading-tight">Elfan AI Academy</h1>
                <p className="text-xs text-blue-300 font-medium">Sistem Informasi</p>
              </div>
            </div>
          </div>
          
          <nav className="p-3 space-y-1 h-full overflow-y-auto pb-20" style={{ height: 'calc(100vh - 5rem)' }}>
            <NavLink 
              href="/dashboard"
              icon={
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              }
            >
              Beranda
            </NavLink>
            
            {(session.role === 'GURU' || session.role === 'ADMIN') && (
              <NavLink 
                href="/dashboard/profile"
                icon={
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                }
              >
                Profil
              </NavLink>
            )}

            {session.role === 'GURU' && (
              <>
                <NavLink 
                  href="/dashboard/makul-ajar"
                  icon={
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                  }
                >
                  Makul Ajar
                </NavLink>
                
                {session.isWaliKelas && (
                  <>
                    {/* Divider */}
                    <div className="px-3 py-4 mt-2">
                      <div className="border-t border-slate-700/50"></div>
                      <div className="text-xs font-bold text-blue-400 mt-4 mb-2 uppercase tracking-widest flex items-center gap-2">
                        <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                        Menu Perwalian
                      </div>
                    </div>
                    
                    <NavLink 
                      href="/dashboard/perwalian"
                      icon={
                        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                      }
                    >
                      Dashboard Perwalian
                    </NavLink>
                    
                    <NavLink 
                      href="/dashboard/perwalian/catatan"
                      icon={
                        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      }
                    >
                      Catatan Mahasiswa
                    </NavLink>
                    
                    {/* Temporarily disabled */}
                    {/* <NavLink 
                      href="/dashboard/laporan/statistik"
                      icon={
                        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      }
                    >
                      Laporan & Statistik
                    </NavLink> */}
                  </>
                )}
              </>
            )}
            
            {session.role === 'ADMIN' && (
              <>
                <NavLink 
                  href="/dashboard/users"
                  icon={
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  }
                >
                  Manajemen Pengguna
                </NavLink>
                
                {/* Divider - Perwalian Section */}
                <div className="px-3 py-4 mt-2">
                  <div className="border-t border-slate-700/50"></div>
                  <div className="text-xs font-bold text-blue-400 mt-4 mb-2 uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                    Perwalian
                  </div>
                </div>
                
                <NavLink 
                  href="/dashboard/manajemen-perwalian"
                  icon={
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                  }
                >
                  Manajemen Perwalian
                </NavLink>
                
                {/* Divider - Akademik Section */}
                <div className="px-3 py-4 mt-2">
                  <div className="border-t border-slate-700/50"></div>
                  <div className="text-xs font-bold text-blue-400 mt-4 mb-2 uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                    Akademik
                  </div>
                </div>
                
                <NavLink 
                  href="/dashboard/angkatan"
                  icon={
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  }
                >
                  Angkatan
                </NavLink>
                
                <NavLink 
                  href="/dashboard/prodi"
                  icon={
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  }
                >
                  Program Studi
                </NavLink>
                
                <NavLink 
                  href="/dashboard/matakuliah"
                  icon={
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  }
                >
                  Mata Kuliah
                </NavLink>
                
                <NavLink 
                  href="/dashboard/ruang-kelas"
                  icon={
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  }
                >
                  Ruang Kelas
                </NavLink>
              </>
            )}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto w-full lg:w-auto flex flex-col">
          {/* Top Bar - Only in main content area */}
          <div className="bg-gradient-to-r from-white via-blue-50/50 to-indigo-50/50 border-b border-slate-200/50 shadow-sm h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-10 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              {/* Mobile menu button */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-3 hover:bg-slate-100 rounded-xl p-2 transition-all duration-200 group"
                >
                  <div className="hidden md:flex flex-col items-end">
                    <span className="text-sm font-semibold text-slate-900">
                      {session.name || session.email.split('@')[0]}
                    </span>
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${getRoleBadgeColor(session.role)}`}>
                      {getRoleLabel(session.role)}
                    </span>
                  </div>
                  {session.fotoProfil ? (
                    <img 
                      src={session.fotoProfil} 
                      alt="Profile" 
                      className="w-10 h-10 rounded-full object-cover shadow-md border-2 border-blue-300 group-hover:border-blue-500 transition-all"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md group-hover:shadow-lg transition-all">
                      {(session.name || session.email).charAt(0).toUpperCase()}
                    </div>
                  )}
                  <svg 
                    className={`w-4 h-4 text-slate-600 transition-transform duration-200 ${profileDropdownOpen ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {profileDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setProfileDropdownOpen(false)}
                    />
                    <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-20 animate-in fade-in slide-in-from-top-2">
                      {/* Header with email */}
                      <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200">
                        <p className="text-sm text-slate-600 text-center truncate font-medium">
                          {session.email}
                        </p>
                      </div>

                      {/* User Info Section */}
                      <div className="px-6 py-8 text-center">
                        <div className="flex justify-center mb-4">
                          {session.fotoProfil ? (
                            <img 
                              src={session.fotoProfil} 
                              alt="Profile" 
                              className="w-20 h-20 rounded-full object-cover shadow-lg border-4 border-blue-100"
                            />
                          ) : (
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-3xl shadow-lg">
                              {(session.name || session.email).charAt(0).toUpperCase()}
                            </div>
                          )}
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">
                          Hi, {session.name || session.email.split('@')[0]}!
                        </h3>
                        <p className={`text-xs px-3 py-1.5 rounded-full font-bold inline-block ${getRoleBadgeColor(session.role)}`}>
                          {getRoleLabel(session.role)}
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="px-6 pb-6 space-y-3">
                        <a
                          href="/dashboard/profile"
                          className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold text-blue-600 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 rounded-xl transition-all duration-200 border border-blue-200 hover:border-blue-300"
                          onClick={() => setProfileDropdownOpen(false)}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          <span>Manage Profile</span>
                        </a>
                        
                        <form action={logoutAction} className="w-full">
                          <button
                            type="submit"
                            className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all duration-200"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            <span>Sign out</span>
                          </button>
                        </form>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex-1 p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
