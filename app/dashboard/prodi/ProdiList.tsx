'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

type Prodi = {
  id: string
  code: string | null
  nama: string
  jenjang: string
  status: boolean
  createdAt: Date
  updatedAt: Date
}

export default function ProdiList({ refreshKey }: { refreshKey: number }) {
  const [prodis, setProdis] = useState<Prodi[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState<Partial<Prodi>>({})

  useEffect(() => {
    fetchProdis()
  }, [refreshKey])

  const fetchProdis = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/prodi')
      const result = await response.json()

      if (response.ok && result.success) {
        setProdis(result.prodis)
      }
    } catch (error) {
      console.error('Error fetching prodis:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (prodi: Prodi) => {
    setEditingId(prodi.id)
    setEditData({
      code: prodi.code,
      nama: prodi.nama,
      jenjang: prodi.jenjang,
      status: prodi.status,
    })
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditData({})
  }

  const handleSaveEdit = async (id: string) => {
    try {
      const response = await fetch('/api/prodi/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...editData }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setEditingId(null)
        setEditData({})
        await fetchProdis()
        alert('Program Studi successfully updated!')
      } else {
        alert(result.message || 'Failed to update Program Studi')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('An error occurred while updating Program Studi')
    }
  }

  const handleDelete = async (id: string, nama: string) => {
    if (!confirm(`Are you sure you want to delete "${nama}"?`)) {
      return
    }

    try {
      const response = await fetch('/api/prodi/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        await fetchProdis()
        alert('Program Studi successfully deleted!')
      } else {
        alert(result.message || 'Failed to delete Program Studi')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('An error occurred while deleting Program Studi')
    }
  }

  return (
    <div className="backdrop-blur-sm bg-white/90 rounded-2xl shadow-lg border border-white/20 p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Program Studi List</h2>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading data...</p>
        </div>
      ) : prodis.length === 0 ? (
        <div className="text-center py-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-dashed border-blue-200">
          <svg className="w-16 h-16 text-blue-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-gray-600 text-lg font-medium">No Program Studi data yet</p>
          <p className="text-gray-500 text-sm mt-1">Create your first program studi to get started</p>
        </div>
      ) : (
        <div className="space-y-4">
          {prodis.map((prodi) => (
            <div
              key={prodi.id}
              className="border-2 border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-lg transition-all transform hover:-translate-y-1"
            >
              {editingId === prodi.id ? (
                // Edit Mode
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-700 mb-2 block">Code</label>
                      <Input
                        value={editData.code || ''}
                        onChange={(e) =>
                          setEditData({ ...editData, code: e.target.value })
                        }
                        placeholder="IF"
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-700 mb-2 block">Name *</label>
                      <Input
                        value={editData.nama || ''}
                        onChange={(e) =>
                          setEditData({ ...editData, nama: e.target.value })
                        }
                        required
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-700 mb-2 block">Level *</label>
                      <select
                        value={editData.jenjang || ''}
                        onChange={(e) =>
                          setEditData({ ...editData, jenjang: e.target.value })
                        }
                        className="w-full px-3 py-2.5 border-2 border-gray-200 focus:border-blue-500 rounded-lg text-sm font-medium"
                      >
                        <option value="D3">D3</option>
                        <option value="D4">D4</option>
                        <option value="S1">S1</option>
                        <option value="S2">S2</option>
                        <option value="S3">S3</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-700 mb-2 block">Status *</label>
                      <select
                        value={editData.status ? 'true' : 'false'}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            status: e.target.value === 'true',
                          })
                        }
                        className="w-full px-3 py-2.5 border-2 border-gray-200 focus:border-blue-500 rounded-lg text-sm font-medium"
                      >
                        <option value="true">Active</option>
                        <option value="false">Inactive</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      onClick={() => handleSaveEdit(prodi.id)}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-medium"
                    >
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCancelEdit}
                      className="border-2 border-gray-300"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                // View Mode
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap mb-3">
                      {prodi.code && (
                        <Badge variant="outline" className="font-mono text-xs bg-blue-50 text-blue-700 border-blue-200">
                          {prodi.code}
                        </Badge>
                      )}
                      <h3 className="font-bold text-lg text-gray-900">
                        {prodi.nama}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <Badge variant="outline" className="text-xs bg-purple-50 text-purple-700 border-purple-200 font-semibold">
                        {prodi.jenjang}
                      </Badge>
                      <Badge 
                        variant={prodi.status ? 'default' : 'secondary'}
                        className={prodi.status ? 'bg-green-100 text-green-800 border-green-200' : 'bg-gray-100 text-gray-800 border-gray-200'}
                      >
                        {prodi.status ? '✓ Active' : '○ Inactive'}
                      </Badge>
                      <span className="text-xs text-gray-500 bg-gray-50 px-3 py-1 rounded-lg">
                        📅 {new Date(prodi.createdAt).toLocaleDateString('id-ID')}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 flex-shrink-0">
                    <Button
                      size="sm"
                      onClick={() => handleEdit(prodi)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium shadow-md hover:shadow-lg transition-all"
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(prodi.id, prodi.nama)}
                      className="bg-red-600 hover:bg-red-700 shadow-md hover:shadow-lg transition-all"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
