'use client'

import { useEffect, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { logoutAction } from '@/app/actions/auth-actions'

const INACTIVITY_TIMEOUT = 60 * 60 * 1000 // 1 hour in milliseconds

export function useAutoLogout() {
  const router = useRouter()
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const isLoggingOutRef = useRef(false)

  const handleLogout = useCallback(async () => {
    if (isLoggingOutRef.current) return
    
    isLoggingOutRef.current = true
    
    try {
      await logoutAction()
      router.push('/login?timeout=true')
    } catch (error) {
      console.error('Auto-logout failed:', error)
      isLoggingOutRef.current = false
    }
  }, [router])

  const resetTimer = useCallback(() => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Set new timeout
    timeoutRef.current = setTimeout(() => {
      handleLogout()
    }, INACTIVITY_TIMEOUT)
  }, [handleLogout])

  useEffect(() => {
    // Events that indicate user activity
    const events = [
      'mousedown',
      'mousemove',
      'keypress',
      'scroll',
      'touchstart',
      'click',
    ]

    // Reset timer on any user activity
    events.forEach(event => {
      document.addEventListener(event, resetTimer)
    })

    // Initialize timer
    resetTimer()

    // Cleanup
    return () => {
      events.forEach(event => {
        document.removeEventListener(event, resetTimer)
      })
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [resetTimer])
}
