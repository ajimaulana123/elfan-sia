/**
 * Role Utility Functions
 * Helper functions for role display and styling
 */

export type Role = 'ADMIN' | 'GURU' | 'MAHASISWA'

/**
 * Get user-friendly label for role
 */
export function getRoleLabel(role: string): string {
  switch (role) {
    case 'ADMIN':
      return 'Admin'
    case 'GURU':
      return 'Guru'
    case 'MAHASISWA':
      return 'Mahasiswa'
    default:
      return role
  }
}

/**
 * Get badge color classes for role
 */
export function getRoleBadgeColor(role: string): string {
  switch (role) {
    case 'ADMIN':
      return 'bg-red-100 text-red-700'
    case 'GURU':
      return 'bg-blue-100 text-blue-700'
    case 'MAHASISWA':
      return 'bg-green-100 text-green-700'
    default:
      return 'bg-gray-100 text-gray-700'
  }
}

/**
 * Get all available roles with labels
 */
export function getAllRoles(): Array<{ value: Role; label: string }> {
  return [
    { value: 'ADMIN', label: 'Admin' },
    { value: 'GURU', label: 'Guru' },
    { value: 'MAHASISWA', label: 'Mahasiswa' },
  ]
}

/**
 * Check if role has admin privileges
 */
export function isAdmin(role: string): boolean {
  return role === 'ADMIN'
}

/**
 * Check if role is guru (teacher)
 */
export function isGuru(role: string): boolean {
  return role === 'GURU'
}

/**
 * Check if role is mahasiswa (student)
 */
export function isMahasiswa(role: string): boolean {
  return role === 'MAHASISWA'
}

/**
 * Check if role can access profile page
 */
export function canAccessProfile(role: string): boolean {
  return role === 'ADMIN' || role === 'GURU'
}

/**
 * Check if role can access makul ajar
 */
export function canAccessMakulAjar(role: string): boolean {
  return role === 'ADMIN' || role === 'GURU'
}
