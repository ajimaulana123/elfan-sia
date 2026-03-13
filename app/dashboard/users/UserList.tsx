'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import EditUserProfileModal from './EditUserProfileModal'
import CreateUserModal from './CreateUserModal'
import { getRoleLabel, getRoleBadgeColor } from '@/lib/role-utils'
import { useToast } from '@/components/ui/toast'

type User = {
  id: string
  email: string
  role: string
  createdAt: Date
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
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>User List ({filteredUsers.length})</CardTitle>
            <Button 
              onClick={() => setShowCreateModal(true)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Create User
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex items-center justify-between mb-4 gap-4">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium">Filter by Role:</label>
              <select
                value={roleFilter}
                onChange={(e) => handleRoleFilterChange(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm"
              >
                <option value="ALL">All Roles</option>
                <option value="ADMIN">Admin</option>
                <option value="GURU">Guru</option>
                <option value="KARYAWAN">Karyawan</option>
                <option value="MAHASISWA">Mahasiswa</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium">Show:</label>
              <select
                value={itemsPerPage}
                onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                className="px-3 py-2 border rounded-md text-sm"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span className="text-sm text-gray-600">entries</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-sm">Email</th>
                  <th className="text-left py-3 px-4 font-medium text-sm">Role</th>
                  <th className="text-left py-3 px-4 font-medium text-sm">Created At</th>
                  <th className="text-center py-3 px-4 font-medium text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsers.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-8 text-gray-500">
                      No users found
                    </td>
                  </tr>
                ) : (
                  paginatedUsers.map((user) => (
                    editingId === user.id ? (
                      // Edit Mode Row
                      <tr key={user.id} className="border-b bg-gray-50">
                        <td colSpan={4} className="py-4 px-4">
                          <div className="space-y-3">
                            <div className="grid grid-cols-3 gap-3">
                              <div>
                                <label className="text-xs font-medium">Email</label>
                                <Input
                                  type="email"
                                  value={editEmail}
                                  onChange={(e) => setEditEmail(e.target.value)}
                                  className="mt-1"
                                />
                              </div>

                              <div>
                                <label className="text-xs font-medium">
                                  New Password (leave empty to keep current)
                                </label>
                                <Input
                                  type="password"
                                  value={editPassword}
                                  onChange={(e) => setEditPassword(e.target.value)}
                                  placeholder="••••••••"
                                  className="mt-1"
                                />
                              </div>

                              <div>
                                <label className="text-xs font-medium">Role</label>
                                <select
                                  value={editRole}
                                  onChange={(e) => setEditRole(e.target.value)}
                                  className="w-full mt-1 px-3 py-2 border rounded-md text-sm"
                                >
                                  <option value="ADMIN">Admin</option>
                                  <option value="GURU">Guru</option>
                                  <option value="KARYAWAN">Karyawan</option>
                                  <option value="MAHASISWA">Mahasiswa</option>
                                </select>
                              </div>
                            </div>

                            <div className="flex gap-2 justify-end">
                              <Button
                                size="sm"
                                onClick={() => handleSaveEdit(user.id)}
                                disabled={loading}
                                className="bg-blue-600 hover:bg-blue-700"
                              >
                                {loading ? 'Saving...' : 'Save'}
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={handleCancelEdit}
                                disabled={loading}
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      // View Mode Row
                      <tr key={user.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm">{user.email}</td>
                        <td className="py-3 px-4">
                          <Badge className={getRoleBadgeColor(user.role)}>
                            {getRoleLabel(user.role)}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">
                          {new Date(user.createdAt).toLocaleDateString('id-ID', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2 justify-center">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEditProfile(user.id, user.email)}
                              disabled={loading}
                              className="text-yellow-600 hover:text-yellow-700"
                            >
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDelete(user.id, user.email)}
                              disabled={loading}
                            >
                              Delete
                            </Button>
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
            <div className="flex items-center justify-between mt-4 pt-4 border-t">
              <div className="text-sm text-gray-600">
                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of {filteredUsers.length} entries
              </div>
              
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <Button
                      key={page}
                      size="sm"
                      variant={currentPage === page ? "default" : "outline"}
                      onClick={() => setCurrentPage(page)}
                      className={currentPage === page ? "bg-blue-600 hover:bg-blue-700" : ""}
                    >
                      {page}
                    </Button>
                  ))}
                </div>
                
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {editProfileUserId && (
        <EditUserProfileModal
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
