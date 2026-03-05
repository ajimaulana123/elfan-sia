'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function CreateProdiForm({ onSuccess }: { onSuccess?: () => void }) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    const form = e.currentTarget
    const formData = new FormData(form)
    const data = {
      code: formData.get('code') || null,
      nama: formData.get('nama'),
      jenjang: formData.get('jenjang'),
      status: formData.get('status') === 'true',
    }

    try {
      const response = await fetch('/api/prodi/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setMessage({ type: 'success', text: 'Program Studi successfully added!' })
        form.reset()
        
        // Trigger refresh
        if (onSuccess) {
          setTimeout(() => onSuccess(), 100)
        }
        
        // Clear message after 3 seconds
        setTimeout(() => setMessage(null), 3000)
      } else {
        setMessage({ type: 'error', text: result.message || 'Failed to add Program Studi' })
      }
    } catch (error) {
      console.error('Error:', error)
      setMessage({ type: 'error', text: 'An error occurred while adding Program Studi' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Program Studi</CardTitle>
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
              <label htmlFor="code" className="text-sm font-medium">
                Code (Optional)
              </label>
              <Input
                id="code"
                name="code"
                placeholder="IF"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="nama" className="text-sm font-medium">
                Name <span className="text-red-500">*</span>
              </label>
              <Input
                id="nama"
                name="nama"
                required
                placeholder="Teknik Informatika"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="jenjang" className="text-sm font-medium">
                Level <span className="text-red-500">*</span>
              </label>
              <select
                id="jenjang"
                name="jenjang"
                required
                className="w-full px-3 py-2 border rounded-md"
              >
                <option value="">Select Level</option>
                <option value="D3">D3</option>
                <option value="D4">D4</option>
                <option value="S1">S1</option>
                <option value="S2">S2</option>
                <option value="S3">S3</option>
              </select>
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

          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={loading}>
            {loading ? 'Adding...' : 'Add Program'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
