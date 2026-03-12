'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function CreateTahunAjaranForm({ onSuccess }: { onSuccess?: () => void }) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    const form = e.currentTarget
    const formData = new FormData(form)
    const data = {
      tahun: formData.get('tahun'),
      semester: formData.get('semester'),
      tanggalMulai: formData.get('tanggalMulai'),
      tanggalSelesai: formData.get('tanggalSelesai'),
      is_active: formData.get('isActive') === 'true',
      keterangan: formData.get('keterangan') || null,
    }

    try {
      const response = await fetch('/api/tahun-ajaran/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setMessage({ type: 'success', text: 'Academic year successfully added!' })
        form.reset()
        
        if (onSuccess) {
          setTimeout(() => onSuccess(), 100)
        }
        
        setTimeout(() => setMessage(null), 3000)
      } else {
        setMessage({ type: 'error', text: result.message || 'Failed to add academic year' })
      }
    } catch (error) {
      console.error('Error:', error)
      setMessage({ type: 'error', text: 'An error occurred while adding academic year' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Academic Year</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {message && (
            <div className={`text-sm p-3 rounded-md ${
              message.type === 'success' 
                ? 'bg-green-50 text-green-700' 
                : 'bg-red-50 text-red-600'
            }`}>
              {message.text}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="tahun" className="text-sm font-medium">
                Academic Year <span className="text-red-500">*</span>
              </label>
              <Input
                id="tahun"
                name="tahun"
                required
                placeholder="2024/2025"
              />
              <p className="text-xs text-gray-500">Format: YYYY/YYYY</p>
            </div>

            <div className="space-y-2">
              <label htmlFor="semester" className="text-sm font-medium">
                Semester (Dwi Wulan) <span className="text-red-500">*</span>
              </label>
              <select
                id="semester"
                name="semester"
                required
                className="w-full px-3 py-2 border rounded-md"
              >
                <option value="">Select Semester</option>
                <option value="Dwi Wulan 1">Dwi Wulan 1</option>
                <option value="Dwi Wulan 2">Dwi Wulan 2</option>
                <option value="Dwi Wulan 3">Dwi Wulan 3</option>
                <option value="Dwi Wulan 4">Dwi Wulan 4</option>
                <option value="Dwi Wulan 5">Dwi Wulan 5</option>
                <option value="Dwi Wulan 6">Dwi Wulan 6</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="tanggalMulai" className="text-sm font-medium">
                Start Date <span className="text-red-500">*</span>
              </label>
              <Input
                id="tanggalMulai"
                name="tanggalMulai"
                type="date"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="tanggalSelesai" className="text-sm font-medium">
                End Date <span className="text-red-500">*</span>
              </label>
              <Input
                id="tanggalSelesai"
                name="tanggalSelesai"
                type="date"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="isActive" className="text-sm font-medium">
              Status <span className="text-red-500">*</span>
            </label>
            <select
              id="isActive"
              name="isActive"
              required
              defaultValue="false"
              className="w-full px-3 py-2 border rounded-md"
            >
              <option value="true">Active (Current Period)</option>
              <option value="false">Inactive</option>
            </select>
            <p className="text-xs text-gray-500">Only one period can be active at a time</p>
          </div>

          <div className="space-y-2">
            <label htmlFor="keterangan" className="text-sm font-medium">
              Notes (Optional)
            </label>
            <textarea
              id="keterangan"
              name="keterangan"
              rows={3}
              className="w-full px-3 py-2 border rounded-md"
              placeholder="Additional notes..."
            />
          </div>

          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={loading}>
            {loading ? 'Adding...' : 'Add Academic Year'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
