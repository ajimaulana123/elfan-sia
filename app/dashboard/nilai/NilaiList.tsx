'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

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

interface NilaiListProps {
  nilai: Nilai[]
  onEdit: (nilai: Nilai) => void
  onDelete: (id: string) => void
}

export default function NilaiList({ nilai, onEdit, onDelete }: NilaiListProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (deleteConfirm === id) {
      onDelete(id)
      setDeleteConfirm(null)
    } else {
      setDeleteConfirm(id)
      setTimeout(() => setDeleteConfirm(null), 3000)
    }
  }

  if (nilai.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <p className="text-gray-500">Belum ada data nilai</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mahasiswa</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">NIK</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Jenis Asesmen</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nilai</th>
            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {nilai.map((n) => (
            <tr key={n.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm text-gray-900">
                {n.mahasiswa?.profile?.namaLengkap || '-'}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">
                {n.mahasiswa?.profile?.nik || '-'}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">{n.jenisAsesmen}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{n.nilai}</td>
              <td className="px-4 py-3 text-sm text-right space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(n)}
                  className="text-yellow-600 hover:text-yellow-700"
                >
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(n.id)}
                  className={`${deleteConfirm === n.id ? 'text-red-700 font-semibold' : 'text-red-600'} hover:text-red-700`}
                >
                  {deleteConfirm === n.id ? 'Confirm?' : 'Delete'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
