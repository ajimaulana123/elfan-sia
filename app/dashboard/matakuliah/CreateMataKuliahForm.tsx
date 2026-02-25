'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function CreateMataKuliahForm({ onSuccess }: { onSuccess?: () => void }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    const formData = new FormData(e.currentTarget)
    const sksValue = formData.get('sks')
    
    const data = {
      code: formData.get('code') || null,
      nama: formData.get('nama'),
      sks: sksValue ? parseInt(sksValue as string) : null,
      blokKe: formData.get('blokKe') || null,
      status: formData.get('status') === 'true',
    }

    try {
      const response = await fetch('/api/matakuliah/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setSuccess('Mata kuliah berhasil ditambahkan!')
        e.currentTarget.reset()
        
        // Call callback to trigger refresh with error handling
        try {
          if (onSuccess) {
            onSuccess()
          }
        } catch (callbackError) {
          console.error('Callback error:', callbackError)
        }
        
        setTimeout(() => setSuccess(''), 3000)
      } else {
        setError(result.message || 'Gagal menambahkan mata kuliah')
      }
    } catch (error) {
      console.error('Error:', error)
      setError('Terjadi kesalahan saat menambahkan mata kuliah.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tambah Mata Kuliah Baru</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-50 text-green-700 text-sm p-3 rounded-md">
              {success}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="code" className="text-sm font-medium">
                Kode Mata Kuliah (Optional)
              </label>
              <Input
                id="code"
                name="code"
                placeholder="MK001"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="nama" className="text-sm font-medium">
                Nama Mata Kuliah <span className="text-red-500">*</span>
              </label>
              <Input
                id="nama"
                name="nama"
                required
                placeholder="Pemrograman Web"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="sks" className="text-sm font-medium">
                SKS (Optional)
              </label>
              <Input
                id="sks"
                name="sks"
                type="number"
                min="1"
                placeholder="3"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="blokKe" className="text-sm font-medium">
                Blok Ke (Optional)
              </label>
              <Input
                id="blokKe"
                name="blokKe"
                placeholder="1"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="status" className="text-sm font-medium">
                Status <span className="text-red-500">*</span>
              </label>
              <select
                id="status"
                name="status"
                required
                defaultValue="true"
                className="w-full px-3 py-2 border rounded-md"
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Menambahkan...' : 'Tambah Mata Kuliah'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
