'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import EditUserProfileModal, { EditUserProfileModalElegant } from './EditUserProfileModal'
import CreateUserModal from './CreateUserModal'
import { getRoleLabel, getRoleBadgeColor } from '@/lib/role-utils'
import { useToast } from '@/components/ui/toast'

type User = {
  id: string
  email: string
  role: string
  createdAt: Date
  profile_mahasiswa?: {
    namaLengkap: string | null
  } | null
  profile_staff?: {
    namaLengkap: string | null
  } | null
}

export default function UserList({ users }: { users: User[] }) {
  const router = useRouter()
  const { showToast } = useToast()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editEmail, setEditEmail] = useState('')
  const [editRole, setEditRole] = useState('')
  const [editPassword, setEditPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [editProfileUserId, setEditProfileUserId] = useState<string | null>(null)
  const [editProfileUserEmail, setEditProfileUserEmail] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  
  // Filter and pagination states
  const [roleFilter, setRoleFilter] = useState<string>('ALL')
  const [itemsPerPage, setItemsPerPage] = useState<number>(10)
  const [currentPage, setCurrentPage] = useState<number>(1)

  // Filter users by role
  const filteredUsers = useMemo(() => {
    if (roleFilter === 'ALL') return users
    return users.filter(user => user.role === roleFilter)
  }, [users, roleFilter])

  // Paginate filtered users
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return filteredUsers.slice(startIndex, endIndex)
  }, [filteredUsers, currentPage, itemsPerPage])

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage)

  // Reset to page 1 when filter or items per page changes
  const handleRoleFilterChange = (role: string) => {
    setRoleFilter(role)
    setCurrentPage(1)
  }

  const handleItemsPerPageChange = (items: number) => {
    setItemsPerPage(items)
    setCurrentPage(1)
  }

  const handleEdit = (user: User) => {
    setEditingId(user.id)
    setEditEmail(user.email)
    setEditRole(user.role)
    setEditPassword('')
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditEmail('')
    setEditRole('')
    setEditPassword('')
  }

  const handleSaveEdit = async (userId: string) => {
    setLoading(true)

    try {
      const response = await fetch('/api/users/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          email: editEmail,
          role: editRole,
          password: editPassword || undefined,
        }),
      })

      const result = await response.json()

      if (result.success) {
        showToast('success', 'User berhasil diperbarui!')
        setEditingId(null)
        router.refresh()
      } else {
        showToast('error', result.message || 'Gagal memperbarui user')
      }
    } catch (error) {
      showToast('error', 'Terjadi kesalahan saat memperbarui user')
    }

    setLoading(false)
  }

  const handleDelete = async (userId: string, email: string) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus user ${email}?`)) {
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/users/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      })

      const result = await response.json()

      if (result.success) {
        showToast('success', `User ${email} berhasil dihapus!`)
        router.refresh()
      } else {
        showToast('error', result.message || 'Gagal menghapus user')
      }
    } catch (error) {
      showToast('error', 'Terjadi kesalahan saat menghapus user')
    }

    setLoading(false)
  }

  const handleEditProfile = (userId: string, email: string) => {
    setEditProfileUserId(userId)
    setEditProfileUserEmail(email)
  }

  const handleCloseProfileModal = () => {
    setEditProfileUserId(null)
    setEditProfileUserEmail('')
  }

  const handleProfileUpdateSuccess = () => {
    showToast('success', 'Profile user berhasil diperbarui!')
    router.refresh()
  }

  const handleCreateSuccess = () => {
    showToast('success', 'User baru berhasil ditambahkan!')
    setShowCreateModal(false)
    router.refresh()
  }

  return (
    <>
      <div className="space-y-6">
        {/* Header Card */}
        <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 rounded-2xl shadow-lg p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">User Management</h2>
              <p className="text-blue-100 mt-2">Kelola semua pengguna sistem dengan mudah</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-white text-blue-600 hover:bg-blue-50 font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Tambah User Baru
            </button>
          </div>
        </div>

        {/* Main Card */}
        <Card className="shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl text-gray-900">Daftar User</CardTitle>
                <p className="text-sm text-gray-600 mt-1">Total: <span className="font-bold text-blue-600">{filteredUsers.length}</span> pengguna</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {/* Filters */}
            <div className="bg-gray-50 rounded-xl p-6 mb-6 border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">Filter berdasarkan Role</label>
                  <select
                    value={roleFilter}
                    onChange={(e) => handleRoleFilterChange(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white font-medium"
                  >
                    <option value="ALL">Semua Role</option>
                    <option value="ADMIN">Admin</option>
                    <option value="GURU">Guru</option>
                    <option value="KARYAWAN">Karyawan</option>
                    <option value="MAHASISWA">Mahasiswa</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">Tampilkan per halaman</label>
                  <select
                    value={itemsPerPage}
                    onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white font-medium"
                  >
                    <option value={10}>10 entries</option>
                    <option value={25}>25 entries</option>
                    <option value={50}>50 entries</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-gray-100 to-gray-50 border-b border-gray-200">
                    <th className="text-left py-4 px-6 font-bold text-sm text-gray-700">Email</th>
                    <th className="text-left py-4 px-6 font-bold text-sm text-gray-700">Nama Lengkap</th>
                    <th className="text-left py-4 px-6 font-bold text-sm text-gray-700">Role</th>
                    <th className="text-left py-4 px-6 font-bold text-sm text-gray-700">Dibuat Pada</th>
                    <th className="text-center py-4 px-6 font-bold text-sm text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedUsers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-12 text-gray-500">
                        <svg className="mx-auto h-12 w-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                        <p className="font-medium">Tidak ada pengguna ditemukan</p>
                      </td>
                    </tr>
                  ) : (
                    paginatedUsers.map((user, index) => (
                      editingId === user.id ? (
                        // Edit Mode Row
                        <tr key={user.id} className="border-b border-gray-200 bg-blue-50">
                          <td colSpan={5} className="py-6 px-6">
                            <div className="space-y-4">
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                  <label className="text-xs font-bold text-gray-700 block mb-2">Email</label>
                                  <Input
                                    type="email"
                                    value={editEmail}
                                    onChange={(e) => setEditEmail(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                  />
                                </div>

                                <div>
                                  <label className="text-xs font-bold text-gray-700 block mb-2">
                                    Password Baru (kosongkan untuk tetap)
                                  </label>
                                  <Input
                                    type="password"
                                    value={editPassword}
                                    onChange={(e) => setEditPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                  />
                                </div>

                                <div>
                                  <label className="text-xs font-bold text-gray-700 block mb-2">Role</label>
                                  <select
                                    value={editRole}
                                    onChange={(e) => setEditRole(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
                                  >
                                    <option value="ADMIN">Admin</option>
                                    <option value="GURU">Guru</option>
                                    <option value="KARYAWAN">Karyawan</option>
                                    <option value="MAHASISWA">Mahasiswa</option>
                                  </select>
                                </div>
                              </div>

                              <div className="flex gap-3 justify-end pt-2">
                                <button
                                  onClick={() => handleSaveEdit(user.id)}
                                  disabled={loading}
                                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-2 px-6 rounded-lg transition-all duration-200 flex items-center gap-2"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  {loading ? 'Menyimpan...' : 'Simpan'}
                                </button>
                                <button
                                  onClick={handleCancelEdit}
                                  disabled={loading}
                                  className="bg-gray-300 hover:bg-gray-400 disabled:bg-gray-300 text-gray-700 font-bold py-2 px-6 rounded-lg transition-all duration-200"
                                >
                                  Batal
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        // View Mode Row
                        <tr key={user.id} className={`border-b border-gray-200 hover:bg-blue-50 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                          <td className="py-4 px-6 text-sm font-medium text-gray-900">{user.email}</td>
                          <td className="py-4 px-6 text-sm text-gray-700">
                            {user.profile_mahasiswa?.namaLengkap || user.profile_staff?.namaLengkap || '-'}
                          </td>
                          <td className="py-4 px-6">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                              user.role === 'ADMIN' ? 'bg-red-100 text-red-700' :
                              user.role === 'GURU' ? 'bg-blue-100 text-blue-700' :
                              user.role === 'KARYAWAN' ? 'bg-purple-100 text-purple-700' :
                              'bg-green-100 text-green-700'
                            }`}>
                              {getRoleLabel(user.role)}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-sm text-gray-600">
                            {new Date(user.createdAt).toLocaleDateString('id-ID', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex gap-2 justify-center">
                              <button
                                onClick={() => handleEditProfile(user.id, user.email)}
                                disabled={loading}
                                className="bg-yellow-100 hover:bg-yellow-200 disabled:bg-gray-100 text-yellow-700 hover:text-yellow-800 font-bold py-2 px-4 rounded-lg transition-all duration-200 text-sm flex items-center gap-1"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(user.id, user.email)}
                                disabled={loading}
                                className="bg-red-100 hover:bg-red-200 disabled:bg-gray-100 text-red-700 hover:text-red-800 font-bold py-2 px-4 rounded-lg transition-all duration-200 text-sm flex items-center gap-1"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                Hapus
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-600 font-medium">
                  Menampilkan <span className="text-blue-600 font-bold">{((currentPage - 1) * itemsPerPage) + 1}</span> hingga <span className="text-blue-600 font-bold">{Math.min(currentPage * itemsPerPage, filteredUsers.length)}</span> dari <span className="text-blue-600 font-bold">{filteredUsers.length}</span> pengguna
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm transition-all duration-200"
                  >
                    ← Sebelumnya
                  </button>
                  
                  <div className="flex gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-2 rounded-lg font-bold text-sm transition-all duration-200 ${
                          currentPage === page
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                            : 'border border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                  
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm transition-all duration-200"
                  >
                    Selanjutnya →
                  </button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {editProfileUserId && (
        <EditUserProfileModalElegant
          userId={editProfileUserId}
          userEmail={editProfileUserEmail}
          onClose={handleCloseProfileModal}
          onSuccess={handleProfileUpdateSuccess}
        />
      )}

      {showCreateModal && (
        <CreateUserModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={handleCreateSuccess}
        />
      )}
    </>
  )
}
