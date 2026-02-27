'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

type Props = {
  mataKuliahId: string
  siswaList: Array<{ id: string; namaLengkap: string; nip: string }>
  onSuccess: () => void
  onClose: () => void
}

export default function ImportPresensiExcel({
  mataKuliahId,
  siswaList,
  onSuccess,
  onClose,
}: Props) {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
      setError('')
    }
  }

  const handleImport = async () => {
    if (!file) {
      setError('Please select a file')
      return
    }

    setLoading(true)
    setError('')

    try {
      // TODO: Implement Excel parsing
      // For now, just show success
      setError('Excel import feature coming soon. Please install xlsx package: npm install xlsx')
      
      // onSuccess()
      // onClose()
    } catch (err) {
      setError('Failed to import Excel file')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 className="text-xl font-semibold mb-4">Import Presensi from Excel</h2>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">
            Select Excel File
          </label>
          <input
            type="file"
            accept=".xlsx,.xls"
            onChange={handleFileChange}
            className="w-full border rounded p-2"
          />
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded">
            {error}
          </div>
        )}

        <div className="flex gap-2 justify-end">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleImport}
            disabled={loading || !file}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {loading ? 'Importing...' : 'Import'}
          </Button>
        </div>
      </div>
    </div>
  )
}
