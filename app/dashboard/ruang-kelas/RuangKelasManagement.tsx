'use client'

import { useState, useEffect } from 'react'
import { Plus, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CreateRuangKelasForm from './CreateRuangKelasForm'
import RuangKelasList from './RuangKelasList'

interface RuangKelas {
  id: string
  namaRuangan: string
  kapasitas: number | null
  lokasi: string | null
  status: boolean
  createdAt: string
  updatedAt: string
}

export default function RuangKelasManagement() {
  const [ruangKelas, setRuangKelas] = useState<RuangKelas[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingRuangKelas, setEditingRuangKelas] = useState<RuangKelas | null>(null)

  const fetchRuangKelas = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/ruang-kelas')
      if (response.ok) {
        const data = await response.json()
        setRuangKelas(data)
      }
    } catch (error) {
      console.error('Error fetching ruang kelas:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRuangKelas()
  }, [])

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/ruang-kelas/delete?id=${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        await fetchRuangKelas()
      }
    } catch (error) {
      console.error('Error deleting ruang kelas:', error)
    }
  }

  const handleCreateSuccess = () => {
    setShowCreateForm(false)
    fetchRuangKelas()
  }

  const handleEditSuccess = () => {
    setEditingRuangKelas(null)
    fetchRuangKelas()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 backdrop-blur-sm bg-white/90 rounded-2xl shadow-lg border border-white/20 p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Management Ruang Kelas
                </h1>
                <p className="text-gray-600 mt-1 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Kelola data ruang kelas untuk kegiatan pembelajaran
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={fetchRuangKelas}
                className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-gray-50 text-gray-700 rounded-xl border-2 border-gray-200 hover:border-blue-300 transition-all shadow-sm hover:shadow-md font-medium"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
              {!showCreateForm && !editingRuangKelas && (
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl transition-all shadow-lg hover:shadow-xl font-medium transform hover:-translate-y-0.5"
                >
                  <Plus className="w-4 h-4" />
                  Add Classroom
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Create Form */}
        {showCreateForm && (
          <div className="mb-6 backdrop-blur-sm bg-white/90 rounded-2xl shadow-lg border border-white/20 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Tambah Ruang Kelas Baru
            </h3>
            <CreateRuangKelasForm
              onSuccess={handleCreateSuccess}
              onCancel={() => setShowCreateForm(false)}
            />
          </div>
        )}

        {/* Edit Form */}
        {editingRuangKelas && (
          <div className="mb-6">
            <EditRuangKelasForm
              ruangKelas={editingRuangKelas}
              onSuccess={handleEditSuccess}
              onCancel={() => setEditingRuangKelas(null)}
            />
          </div>
        )}

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading ruang kelas data...</p>
            </div>
          </div>
        ) : (
          <div className="backdrop-blur-sm bg-white/90 rounded-2xl shadow-lg border border-white/20 overflow-hidden">
            <RuangKelasList
              ruangKelas={ruangKelas}
              onEdit={setEditingRuangKelas}
              onDelete={handleDelete}
            />
          </div>
        )}
      </div>
    </div>
  )
}

interface EditRuangKelasFormProps {
  ruangKelas: RuangKelas
  onSuccess: () => void
  onCancel: () => void
}

function EditRuangKelasForm({
  ruangKelas,
  onSuccess,
  onCancel,
}: EditRuangKelasFormProps) {
  const [formData, setFormData] = useState({
    namaRuangan: ruangKelas.namaRuangan,
    kapasitas: ruangKelas.kapasitas?.toString() || '',
    lokasi: ruangKelas.lokasi || '',
    status: ruangKelas.status,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/ruang-kelas/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: ruangKelas.id,
          ...formData,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to update ruang kelas')
      }

      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="backdrop-blur-sm bg-white/90 rounded-2xl shadow-lg border border-white/20 p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        Edit Ruang Kelas
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nama Ruangan <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.namaRuangan}
            onChange={(e) =>
              setFormData({ ...formData, namaRuangan: e.target.value })
            }
            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Kapasitas
          </label>
          <input
            type="number"
            value={formData.kapasitas}
            onChange={(e) =>
              setFormData({ ...formData, kapasitas: e.target.value })
            }
            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            min="1"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Lokasi/Gedung
          </label>
          <input
            type="text"
            value={formData.lokasi}
            onChange={(e) =>
              setFormData({ ...formData, lokasi: e.target.value })
            }
            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
          <input
            type="checkbox"
            id="status"
            checked={formData.status}
            onChange={(e) =>
              setFormData({ ...formData, status: e.target.checked })
            }
            className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <label htmlFor="status" className="text-sm font-semibold text-gray-700 cursor-pointer">
            Active Status
          </label>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border-2 border-red-200 rounded-xl">
            <p className="text-sm text-red-600 font-medium">{error}</p>
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl transition-all shadow-lg hover:shadow-xl font-medium transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? 'Updating...' : 'Update Ruang Kelas'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 bg-white hover:bg-gray-50 text-gray-700 rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all shadow-sm hover:shadow-md font-medium"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
