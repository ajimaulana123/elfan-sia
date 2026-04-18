'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export function GlobalLoading() {
  const pathname = usePathname()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Set loading to false when route changes
    setLoading(false)
  }, [pathname])

  useEffect(() => {
    // Detect navigation by intercepting link clicks and form submissions
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const link = target.closest('a')
      const button = target.closest('button')
      
      // Check for link navigation
      if (link && link.href && !link.target && !link.download && !link.getAttribute('data-no-loading')) {
        const url = new URL(link.href)
        // Only show loading for internal navigation to different pages
        if (url.origin === window.location.origin && url.pathname !== pathname) {
          setLoading(true)
          
          // Fallback: hide loading after 10 seconds
          setTimeout(() => setLoading(false), 10000)
        }
      }
      
      // Check for button that might trigger navigation (like router.push)
      if (button && button.type === 'submit') {
        // Small delay to show loading for form submissions that navigate
        setTimeout(() => {
          const currentPath = window.location.pathname
          if (currentPath !== pathname) {
            setLoading(true)
            setTimeout(() => setLoading(false), 10000)
          }
        }, 100)
      }
    }

    document.addEventListener('click', handleClick, true)

    return () => {
      document.removeEventListener('click', handleClick, true)
    }
  }, [pathname])

  if (!loading) return null

  return (
    <>
      {/* Loading Bar at Top */}
      <div className="fixed top-0 left-0 right-0 z-[9999] h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 animate-loading-bar shadow-lg"></div>
      
      {/* Full Screen Loading Overlay */}
      <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-white/80 backdrop-blur-sm">
        <div className="flex flex-col items-center gap-4 animate-fade-in">
          {/* Spinner */}
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-r-indigo-600 rounded-full animate-spin-reverse"></div>
          </div>
          
          {/* Loading Text */}
          <div className="text-center space-y-1">
            <p className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Loading
            </p>
            <p className="text-sm text-gray-500">Please wait...</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          to { transform: rotate(-360deg); }
        }
        @keyframes loading-bar {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin-reverse 1.5s linear infinite;
        }
        .animate-loading-bar {
          animation: loading-bar 1.5s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
      `}</style>
    </>
  )
}
