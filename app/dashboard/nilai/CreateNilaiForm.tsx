'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function CreateNilaiForm({ onSuccess }: { onSuccess?: () => void }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [mahasiswa, setMahasiswa] = useState<any[]>([])

  useEffect(() => {
    fetchMahasiswa()
  }, [])

  const fetchMahasiswa = async () => {
    try {
      const response = await fetch('/api/users/mahasiswa')
      if (response.ok) {
        const data = await response.json()
        setMahasiswa(data)
      }
    } catch (error) {
      console.error('Error fetching mahasiswa:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    const formData = new FormData(e.currentTarget)
    const data = {
      mahasiswa_id: formData.get('mahasiswaId'),
      jenisAsesmen: formData.get('jenisAsesmen'),
      nilai: Number(formData.get('nilai')),
    }

    try {
      const response = await fetch('/api/nilai/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setSuccess('Nilai berhasil ditambahkan!')
        e.currentTarget.reset()
        
        if (onSuccess) {
          onSuccess()
        }
        
        setTimeout(() => setSuccess(''), 3000)
      } else {
        setError(result.message || 'Gagal menambahkan nilai')
      }
    } catch (error) {
      console.error('Error:', error)
      setError('Terjadi kesalahan saat menambahkan nilai.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Add New Grade</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-50 text-green-700 text-sm p-3 rounded-md">
              {success}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="mahasiswaId" className="text-sm font-medium">
                Student <span className="text-red-500">*</span>
              </label>
              <select
                id="mahasiswaId"
                name="mahasiswaId"
                required
                className="w-full px-3 py-2 border rounded-md"
              >
                <option value="">Select Student</option>
                {mahasiswa.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.profile?.namaLengkap || m.email}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="jenisAsesmen" className="text-sm font-medium">
                Assessment Type <span className="text-red-500">*</span>
              </label>
              <select
                id="jenisAsesmen"
                name="jenisAsesmen"
                required
                className="w-full px-3 py-2 border rounded-md"
              >
                <option value="">Select Type</option>
                <option value="FORMATIF">Formatif</option>
                <option value="KOMPETENSI">Kompetensi</option>
                <option value="PORTOFOLIO">Portofolio</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="nilai" className="text-sm font-medium">
                Grade <span className="text-red-500">*</span>
              </label>
              <Input
                id="nilai"
                name="nilai"
                type="number"
                min="0"
                max="100"
                required
                placeholder="0-100"
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Adding...' : 'Add Grade'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
