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
    isWaliKelas?: boolean
  }
}

export default function DashboardLayoutClient({ children, session }: DashboardLayoutClientProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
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
    const baseClass = "flex items-center gap-3 px-4 py-2 rounded-lg transition-colors relative"
    if (isActive(path)) {
      return `${baseClass} text-white font-medium`
    }
    return `${baseClass} text-gray-100`
  }

  const getLinkStyle = (path: string) => {
    if (isActive(path)) {
      return { backgroundColor: '#2d4a6f' }
    }
    return {}
  }

  const NavLink = ({ href, children, icon }: { href: string; children: React.ReactNode; icon: React.ReactNode }) => (
    <a
      href={href}
      className={getLinkClass(href)}
      style={getLinkStyle(href)}
      onMouseEnter={(e) => {
        if (!isActive(href)) {
          e.currentTarget.style.backgroundColor = '#2d4a6f'
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive(href)) {
          e.currentTarget.style.backgroundColor = 'transparent'
        }
      }}
      onClick={() => setSidebarOpen(false)}
    >
      {isActive(href) && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-400 rounded-r"></div>
      )}
      {icon}
      <span>{children}</span>
    </a>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b fixed top-0 left-0 right-0 z-30 h-16">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              {/* Mobile menu button */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {sidebarOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
              <div className="flex items-center gap-2">
                <img src="/logo.png" alt="Elfan AI Academy" className="w-8 h-8" />
                <h1 className="text-lg sm:text-xl font-semibold hidden sm:block">Elfan AI Academy</h1>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <span className="text-xs sm:text-sm text-gray-600 truncate max-w-[100px] sm:max-w-none">
                {session.email}
              </span>
              <span className={`text-xs px-2 py-1 rounded whitespace-nowrap ${getRoleBadgeColor(session.role)}`}>
                {getRoleLabel(session.role)}
              </span>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="text-xs sm:text-sm text-red-600 hover:text-red-700 whitespace-nowrap"
                >
                  Logout
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex h-screen pt-16">
        {/* Sidebar */}
        <aside
          className={`
            fixed lg:static top-16 bottom-0 left-0 z-20 w-64 border-r border-navy-800
            transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}
          style={{ backgroundColor: '#1e3a5f' }}
        >
          <div className="p-4 border-b border-navy-700" style={{ borderColor: '#3d5a7f' }}>
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Elfan AI Academy" className="w-10 h-10" />
              <div className="flex flex-col">
                <span className="text-white font-bold text-sm">Elfan AI Academy</span>
                <span className="text-gray-300 text-xs">Sistem Informasi Akademik</span>
              </div>
            </div>
          </div>
          <nav className="p-4 space-y-2 h-full overflow-y-auto">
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
                    <div className="px-4 py-2">
                      <div className="border-t border-navy-700" style={{ borderColor: '#3d5a7f' }}></div>
                      <p className="text-xs font-semibold text-gray-300 mt-3 mb-1 uppercase tracking-wider">
                        Menu Perwalian
                      </p>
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
                <div className="px-4 py-2">
                  <div className="border-t border-navy-700" style={{ borderColor: '#3d5a7f' }}></div>
                  <p className="text-xs font-semibold text-gray-300 mt-3 mb-1 uppercase tracking-wider">
                    Perwalian
                  </p>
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
                <div className="px-4 py-2">
                  <div className="border-t border-navy-700" style={{ borderColor: '#3d5a7f' }}></div>
                  <p className="text-xs font-semibold text-gray-300 mt-3 mb-1 uppercase tracking-wider">
                    Akademik
                  </p>
                </div>
                
                <NavLink 
                  href="/dashboard/tahun-ajaran"
                  icon={
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  }
                >
                  Tahun Ajaran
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
        <main className="flex-1 overflow-auto w-full lg:w-auto">
          <div className="p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
