'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

interface RuangKelas {
  id: string
  namaRuangan: string
  kapasitas: number | null
  lokasi: string | null
  status: boolean
  createdAt: string
  updatedAt: string
}

interface RuangKelasListProps {
  ruangKelas: RuangKelas[]
  onEdit: (ruangKelas: RuangKelas) => void
  onDelete: (id: string) => void
}

export default function RuangKelasList({
  ruangKelas,
  onEdit,
  onDelete,
}: RuangKelasListProps) {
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

  if (ruangKelas.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <p className="text-gray-500">Belum ada ruang kelas</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Nama Ruangan
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Kapasitas
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Lokasi/Gedung
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Status
            </th>
            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {ruangKelas.map((rk) => (
            <tr key={rk.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm text-gray-900">
                {rk.namaRuangan}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">
                {rk.kapasitas || '-'}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">
                {rk.lokasi || '-'}
              </td>
              <td className="px-4 py-3 text-sm">
                <span
                  className={`px-2 py-1 text-xs rounded-full ${
                    rk.status
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {rk.status ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-right space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(rk)}
                  className="text-yellow-600 hover:text-yellow-700"
                >
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(rk.id)}
                  className={`${
                    deleteConfirm === rk.id
                      ? 'text-red-700 font-semibold'
                      : 'text-red-600'
                  } hover:text-red-700`}
                >
                  {deleteConfirm === rk.id ? 'Confirm?' : 'Delete'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
