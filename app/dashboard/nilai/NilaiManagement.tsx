'use client'

import { useState, useEffect } from 'react'
import CreateNilaiForm from './CreateNilaiForm'
import NilaiList from './NilaiList'

interface Nilai {
  id: string
  mahasiswa_id: string
  jenisAsesmen: string
  nilai: number
  mahasiswa: {
    profile: {
      namaLengkap: string | null
      nik: string | null
    } | null
  }
}

export default function NilaiManagement() {
  const [nilai, setNilai] = useState<Nilai[]>([])
  const [loading, setLoading] = useState(true)
  const [editingNilai, setEditingNilai] = useState<Nilai | null>(null)

  const fetchNilai = async () => {
    try {
      const response = await fetch('/api/nilai')
      if (response.ok) {
        const data = await response.json()
        setNilai(data)
      }
    } catch (error) {
      console.error('Error fetching nilai:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNilai()
  }, [])

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/nilai/delete?id=${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        await fetchNilai()
      }
    } catch (error) {
      console.error('Error deleting nilai:', error)
    }
  }

  const handleEdit = (nilai: Nilai) => {
    setEditingNilai(nilai)
  }

  const handleCreateSuccess = () => {
    fetchNilai()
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
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Grade Management</h2>
        <p className="text-sm text-gray-600 mt-1">
          Manage student grades and assessments
        </p>
      </div>

      <CreateNilaiForm onSuccess={handleCreateSuccess} />

      <div className="bg-white rounded-lg border">
        <NilaiList nilai={nilai} onEdit={handleEdit} onDelete={handleDelete} />
      </div>
    </div>
  )
}
