'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface CreateUserModalProps {
  onClose: () => void
  onSuccess: () => void
}

interface UserInput {
  id: string
  email: string
  namaLengkap: string
  role: string
}

export default function CreateUserModal({ onClose, onSuccess }: CreateUserModalProps) {
  const [users, setUsers] = useState<UserInput[]>([
    { id: '1', email: '', namaLengkap: '', role: 'MAHASISWA' }
  ])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const addUserRow = () => {
    setUsers([...users, { id: Date.now().toString(), email: '', namaLengkap: '', role: 'MAHASISWA' }])
  }

  const removeUserRow = (id: string) => {
    if (users.length > 1) {
      setUsers(users.filter(user => user.id !== id))
    }
  }

  const updateUser = (id: string, field: 'email' | 'namaLengkap' | 'role', value: string) => {
    setUsers(users.map(user => 
      user.id === id ? { ...user, [field]: value } : user
    ))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Validate all emails are filled
    const emptyEmails = users.filter(user => !user.email.trim())
    if (emptyEmails.length > 0) {
      setError('Semua field email harus diisi')
      setLoading(false)
      return
    }

    try {
      // Create all users with password "123456"
      const promises = users.map(user =>
        fetch('/api/users/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: user.email,
            namaLengkap: user.namaLengkap || null,
            password: '123456',
            role: user.role,
          }),
        })
      )

      const responses = await Promise.all(promises)
      const results = await Promise.all(responses.map(r => r.json()))

      // Check if any failed
      const failed = results.filter(r => !r.success)
      if (failed.length > 0) {
        setError(`Gagal membuat ${failed.length} user: ${failed.map(f => f.message).join(', ')}`)
        setLoading(false)
        return
      }

      onSuccess()
    } catch (error) {
      setError('Terjadi kesalahan saat membuat user')
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-black/40 via-black/50 to-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 px-8 py-6 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h2 className="text-2xl font-bold text-white">Buat User Baru</h2>
            <p className="text-blue-100 text-sm mt-1">Tambahkan satu atau lebih pengguna ke sistem</p>
          </div>
          <button
            onClick={onClose}
            disabled={loading}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-all duration-200 hover:scale-110 disabled:opacity-50"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-8">
          {/* Info Box */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-4 rounded-lg mb-6 flex items-start gap-3">
            <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zm-11-1a1 1 0 11-2 0 1 1 0 012 0zM8 7a1 1 0 000 2h6a1 1 0 000-2H8zm0 4a1 1 0 000 2h3a1 1 0 000-2H8z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="font-bold text-blue-900">Password Default: 123456</p>
              <p className="text-xs text-blue-700 mt-1">Semua user akan dibuat dengan password "123456". Pastikan user mengubah password saat login pertama kali.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-gradient-to-r from-red-50 to-red-100 border-l-4 border-red-500 p-4 rounded-lg flex items-start gap-3">
                <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            )}

            {/* Table Header */}
            <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-lg p-4 mb-4">
              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-1 text-xs font-bold text-gray-700">#</div>
                <div className="col-span-4 text-xs font-bold text-gray-700">Email</div>
                <div className="col-span-4 text-xs font-bold text-gray-700">Nama Lengkap</div>
                <div className="col-span-2 text-xs font-bold text-gray-700">Role</div>
                <div className="col-span-1"></div>
              </div>
            </div>

            {/* User Rows */}
            <div className="space-y-3">
              {users.map((user, index) => (
                <div key={user.id} className="bg-gray-50 hover:bg-blue-50 rounded-lg p-4 border border-gray-200 hover:border-blue-300 transition-all duration-200">
                  <div className="grid grid-cols-12 gap-3 items-start">
                    <div className="col-span-1 flex items-center justify-center">
                      <span className="font-bold text-gray-600 bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center text-sm">
                        {index + 1}
                      </span>
                    </div>
                    
                    <div className="col-span-4">
                      <input
                        type="email"
                        value={user.email}
                        onChange={(e) => updateUser(user.id, 'email', e.target.value)}
                        placeholder="user@example.com"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                      />
                    </div>

                    <div className="col-span-4">
                      <input
                        type="text"
                        value={user.namaLengkap}
                        onChange={(e) => updateUser(user.id, 'namaLengkap', e.target.value)}
                        placeholder="Nama Lengkap"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                      />
                    </div>

                    <div className="col-span-2">
                      <select
                        value={user.role}
                        onChange={(e) => updateUser(user.id, 'role', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white font-medium"
                      >
                        <option value="ADMIN">Admin</option>
                        <option value="GURU">Guru</option>
                        <option value="KARYAWAN">Karyawan</option>
                        <option value="MAHASISWA">Mahasiswa</option>
                      </select>
                    </div>

                    {users.length > 1 && (
                      <div className="col-span-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => removeUserRow(user.id)}
                          className="text-red-600 hover:bg-red-100 p-2 rounded-lg transition-all duration-200 disabled:opacity-50"
                          disabled={loading}
                          title="Hapus user ini"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Add Button */}
            <button
              type="button"
              onClick={addUserRow}
              disabled={loading}
              className="w-full py-3 px-4 border-2 border-dashed border-blue-300 rounded-lg text-blue-600 hover:bg-blue-50 hover:border-blue-500 font-bold transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Tambah User Lagi
            </button>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Membuat...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Buat {users.length} User{users.length > 1 ? 's' : ''}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                className="flex-1 bg-gray-100 hover:bg-gray-200 disabled:bg-gray-100 text-gray-700 font-bold py-3 px-6 rounded-lg transition-all duration-200 disabled:cursor-not-allowed"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
