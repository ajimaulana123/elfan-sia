/**
 * Utility functions for handling profile data display
 * Handles NIM for students and NIP for staff/teachers
 */

type UserRole = 'MAHASISWA' | 'GURU' | 'KARYAWAN' | 'ADMIN'

type ProfileData = {
  nip?: string | null
  nim?: string | null
}

type UserWithProfile = {
  role: UserRole
  profile?: ProfileData | null
}

/**
 * Get the appropriate ID number based on user role
 * - MAHASISWA: returns NIM
 * - GURU/KARYAWAN: returns NIP
 * - ADMIN: returns NIP if available
 */
export function getIdNumber(user: UserWithProfile): string {
  if (!user.profile) return '-'
  
  if (user.role === 'MAHASISWA') {
    return user.profile.nim || '-'
  }
  
  // For GURU, KARYAWAN, ADMIN
  return user.profile.nip || '-'
}

/**
 * Get the label for ID number based on user role
 * - MAHASISWA: "NIM"
 * - Others: "NIP"
 */
export function getIdNumberLabel(role: UserRole): string {
  return role === 'MAHASISWA' ? 'NIM' : 'NIP'
}

/**
 * Get ID number with label
 * Example: "NIM: 25.15.00214" or "NIP: 198001012000"
 */
export function getIdNumberWithLabel(user: UserWithProfile): string {
  const label = getIdNumberLabel(user.role)
  const number = getIdNumber(user)
  return `${label}: ${number}`
}

/**
 * Check if user has ID number
 */
export function hasIdNumber(user: UserWithProfile): boolean {
  if (!user.profile) return false
  
  if (user.role === 'MAHASISWA') {
    return !!user.profile.nim
  }
  
  return !!user.profile.nip
}
