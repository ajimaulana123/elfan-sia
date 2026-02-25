'use client'

import { useState, useEffect } from 'react'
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
  const [editingRuangKelas, setEditingRuangKelas] = useState<RuangKelas | null>(
    null
  )

  const fetchRuangKelas = async () => {
    try {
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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Management Ruang Kelas
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Kelola data ruang kelas untuk kegiatan pembelajaran
          </p>
        </div>
        {!showCreateForm && !editingRuangKelas && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            + Tambah Ruang Kelas
          </button>
        )}
      </div>

      {showCreateForm && (
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">Tambah Ruang Kelas Baru</h3>
          <CreateRuangKelasForm
            onSuccess={handleCreateSuccess}
            onCancel={() => setShowCreateForm(false)}
          />
        </div>
      )}

      {editingRuangKelas && (
        <EditRuangKelasForm
          ruangKelas={editingRuangKelas}
          onSuccess={handleEditSuccess}
          onCancel={() => setEditingRuangKelas(null)}
        />
      )}

      <div className="bg-white rounded-lg border">
        <RuangKelasList
          ruangKelas={ruangKelas}
          onEdit={setEditingRuangKelas}
          onDelete={handleDelete}
        />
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
    <div className="bg-white p-6 rounded-lg border">
      <h3 className="text-lg font-semibold mb-4">Edit Ruang Kelas</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nama Ruangan <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.namaRuangan}
            onChange={(e) =>
              setFormData({ ...formData, namaRuangan: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Kapasitas
          </label>
          <input
            type="number"
            value={formData.kapasitas}
            onChange={(e) =>
              setFormData({ ...formData, kapasitas: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            min="1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Lokasi/Gedung
          </label>
          <input
            type="text"
            value={formData.lokasi}
            onChange={(e) =>
              setFormData({ ...formData, lokasi: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.checked })
              }
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm font-medium text-gray-700">Active</span>
          </label>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Update Ruang Kelas'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
