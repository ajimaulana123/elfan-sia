'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

type BulkAssignResult = {
  success: boolean
  message: string
  summary?: {
    total: number
    success: number
    failed: number
    prodiNama: string
    prodiCode: string
  }
  results?: Array<{
    nama: string
    code?: string
    guruCount?: number
    success: boolean
    error?: string
  }>
}

export default function BulkAssignButton({ 
  onSuccess 
}: { 
  onSuccess?: () => void 
}) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<BulkAssignResult | null>(null)

  const AI_ENGINEER_PRODI_ID = '039b9174-5a95-49eb-9ed5-5591c946f858'

  const handleBulkAssign = async () => {
    setLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/matakuliah/bulk-assign-prodi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prodiId: AI_ENGINEER_PRODI_ID,
          // mataKuliahIds not provided = assign all without prodi
        }),
      })

      const data = await response.json()
      setResult(data)

      if (response.ok && data.success) {
        if (onSuccess) {
          setTimeout(() => {
            onSuccess()
            setOpen(false)
          }, 3000)
        }
      }
    } catch (error) {
      console.error('Error:', error)
      setResult({
        success: false,
        message: 'Terjadi kesalahan saat bulk assign'
      })
    } finally {
      setLoading(false)
    }
  }

  if (!open) {
    return (
      <Button
        onClick={() => setOpen(true)}
        className="bg-blue-600 hover:bg-blue-700"
      >
        Bulk Assign to AI Engineer
      </Button>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="p-4 flex items-center justify-between sticky top-0 bg-white">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Bulk Assign Mata Kuliah to AI Engineer
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Assign semua mata kuliah yang belum terhubung dengan prodi ke program AI Engineer
            </p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          {!result && !loading && (
            <div className="space-y-4">
              <div className="bg-yellow-50 rounded-lg p-4">
                <p className="text-sm text-yellow-800 font-medium mb-2">
                  ⚠️ Perhatian:
                </p>
                <ul className="text-sm text-yellow-700 space-y-1 list-disc list-inside">
                  <li>Semua mata kuliah tanpa prodi akan di-assign ke AI Engineer</li>
                  <li>Kode mata kuliah akan auto-generate (AE-001, AE-002, dst)</li>
                  <li>Guru existing akan otomatis di-assign</li>
                  <li>Proses ini tidak bisa di-undo</li>
                </ul>
              </div>

              <p className="text-sm text-gray-600">
                Klik "Start Bulk Assign" untuk memulai proses.
              </p>
            </div>
          )}

          {loading && (
            <div className="py-8 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-sm text-gray-600">Processing bulk assign...</p>
            </div>
          )}

          {result && (
            <div className="space-y-4">
              {result.success ? (
                <>
                  <div className="bg-green-50 rounded-lg p-4">
                    <p className="text-sm font-medium text-green-800 mb-2">
                      ✅ {result.message}
                    </p>
                    {result.summary && (
                      <div className="text-sm text-green-700 space-y-1">
                        <p>Total: {result.summary.total} mata kuliah</p>
                        <p>Success: {result.summary.success}</p>
                        {result.summary.failed > 0 && (
                          <p className="text-red-600">Failed: {result.summary.failed}</p>
                        )}
                        <p>Prodi: {result.summary.prodiNama} ({result.summary.prodiCode})</p>
                      </div>
                    )}
                  </div>

                  {result.results && result.results.length > 0 && (
                    <div className="bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto">
                      <p className="text-sm font-medium text-gray-700 mb-3">Detail:</p>
                      <div className="space-y-2">
                        {result.results.map((item, index) => (
                          <div 
                            key={index} 
                            className={`text-xs p-2 rounded ${
                              item.success 
                                ? 'bg-green-50 text-green-700' 
                                : 'bg-red-50 text-red-700'
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <span className="font-medium">{item.nama}</span>
                              {item.success ? (
                                <span className="text-green-600">✓</span>
                              ) : (
                                <span className="text-red-600">✗</span>
                              )}
                            </div>
                            {item.code && (
                              <div className="text-xs mt-1">
                                Code: {item.code} | Guru: {item.guruCount || 0}
                              </div>
                            )}
                            {item.error && (
                              <div className="text-xs text-red-600 mt-1">
                                Error: {item.error}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="bg-red-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-red-800">
                    ❌ {result.message}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 flex justify-end gap-2 sticky bottom-0 bg-white">
          {!result && !loading && (
            <>
              <Button
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleBulkAssign}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Start Bulk Assign
              </Button>
            </>
          )}
          {result && (
            <Button
              onClick={() => {
                setOpen(false)
                setResult(null)
              }}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Close
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
