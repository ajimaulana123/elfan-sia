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
  role: string
}

export default function CreateUserModal({ onClose, onSuccess }: CreateUserModalProps) {
  const [users, setUsers] = useState<UserInput[]>([
    { id: '1', email: '', role: 'MAHASISWA' }
  ])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const addUserRow = () => {
    setUsers([...users, { id: Date.now().toString(), email: '', role: 'MAHASISWA' }])
  }

  const removeUserRow = (id: string) => {
    if (users.length > 1) {
      setUsers(users.filter(user => user.id !== id))
    }
  }

  const updateUser = (id: string, field: 'email' | 'role', value: string) => {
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
      setError('All email fields must be filled')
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
        setError(`Failed to create ${failed.length} user(s): ${failed.map(f => f.message).join(', ')}`)
        setLoading(false)
        return
      }

      onSuccess()
    } catch (error) {
      setError('An error occurred while creating users')
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Create New Users</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            disabled={loading}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mb-4 p-3 bg-blue-50 text-blue-700 text-sm rounded-md">
          <p className="font-medium">Default Password: 123456</p>
          <p className="text-xs mt-1">All users will be created with password "123456"</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md">
              {error}
            </div>
          )}

          <div className="space-y-3">
            {users.map((user, index) => (
              <div key={user.id} className="flex gap-3 items-start p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0 w-8 h-10 flex items-center justify-center font-medium text-gray-600">
                  {index + 1}
                </div>
                
                <div className="flex-1">
                  <Input
                    type="email"
                    value={user.email}
                    onChange={(e) => updateUser(user.id, 'email', e.target.value)}
                    placeholder="user@example.com"
                    required
                  />
                </div>

                <div className="w-40">
                  <select
                    value={user.role}
                    onChange={(e) => updateUser(user.id, 'role', e.target.value)}
                    className="w-full px-3 py-2 border rounded-md text-sm"
                  >
                    <option value="ADMIN">Admin</option>
                    <option value="GURU">Guru</option>
                    <option value="KARYAWAN">Karyawan</option>
                    <option value="MAHASISWA">Mahasiswa</option>
                  </select>
                </div>

                {users.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeUserRow(user.id)}
                    className="flex-shrink-0 text-red-600 hover:text-red-700 p-2"
                    disabled={loading}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={addUserRow}
            disabled={loading}
            className="w-full"
          >
            + Add Another User
          </Button>

          <div className="flex gap-2 pt-4 border-t">
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {loading ? 'Creating...' : `Create ${users.length} User${users.length > 1 ? 's' : ''}`}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
