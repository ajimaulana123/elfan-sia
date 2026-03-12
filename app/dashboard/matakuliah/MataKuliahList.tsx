'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import AssignProdiForm from './AssignProdiForm'

type MataKuliah = {
  id: string
  nama: string
  sks: number | null
  deskripsi: string | null
  status: boolean
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  mata_kuliah_prodi?: {
    id: string
    code: string
    blokKe: string | null
    prodis: {
      id: string
      code: string | null
      nama: string
      jenjang: string
    }
    pengajaran_mata_kuliah: {
      users: {
        id: string
        email: string
        profile_staff: {
          namaLengkap: string | null
        } | null
      }
    }[]
  }[]
  pengajaran_mata_kuliah?: {
    id: string
    guruId: string
    users: {
      id: string
      email: string
      profile_staff: {
        namaLengkap: string | null
      } | null
    }
  }[]
}

export default function MataKuliahList({ refreshTrigger }: { refreshTrigger?: number }) {
  const [mataKuliah, setMataKuliah] = useState<MataKuliah[]>([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [assigningMataKuliah, setAssigningMataKuliah] = useState<MataKuliah | null>(null)

  useEffect(() => {
    fetchMataKuliah()
  }, [refreshTrigger])

  const fetchMataKuliah = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/matakuliah')
      const result = await response.json()

      if (response.ok && result.success) {
        setMataKuliah(result.mataKuliah)
        setError('')
      } else {
        console.error('Failed to fetch mata kuliah:', result.message)
        if (mataKuliah.length === 0) {
          setError(result.message || 'Gagal memuat data mata kuliah')
        }
      }
    } catch (error) {
      console.error('Error fetching mata kuliah:', error)
      if (mataKuliah.length === 0) {
        setError('Terjadi kesalahan saat memuat data')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string, nama: string) => {
    if (!confirm(`Yakin ingin menghapus mata kuliah "${nama}"?`)) {
      return
    }

    setActionLoading(true)
    setError('')
    setSuccess('')

    try {
      const response = await fetch('/api/matakuliah/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setSuccess('Mata kuliah berhasil dihapus!')
        await fetchMataKuliah()
        setTimeout(() => setSuccess(''), 3000)
      } else {
        setError(result.message || 'Gagal menghapus mata kuliah')
      }
    } catch (error) {
      console.error('Error:', error)
      setError('Terjadi kesalahan saat menghapus mata kuliah.')
    } finally {
      setActionLoading(false)
    }
  }

  if (assigningMataKuliah) {
    // Extract existing guru IDs from old structure (mataKuliahId-based)
    const existingGuruIds = assigningMataKuliah.pengajaran_mata_kuliah
      ?.filter(p => p.guruId)
      .map(p => p.guruId) || []

    return (
      <AssignProdiForm
        mataKuliah={assigningMataKuliah}
        existingGuruIds={existingGuruIds}
        onSuccess={() => {
          fetchMataKuliah()
          setAssigningMataKuliah(null)
        }}
        onCancel={() => setAssigningMataKuliah(null)}
      />
    )
  }

  return (
    <Card className="shadow-lg border-0 bg-white/80 backdrop-blur">
      <CardHeader className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-lg">
        <CardTitle className="text-xl flex items-center gap-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Daftar Mata Kuliah
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-4 rounded-lg flex items-start gap-3 mb-4">
            <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="bg-green-50 text-green-700 text-sm p-4 rounded-lg flex items-start gap-3 mb-4">
            <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>{success}</span>
          </div>
        )}
        
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center gap-3">
              <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p className="text-gray-600 font-medium">Memuat data...</p>
            </div>
          </div>
        ) : mataKuliah.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-500 font-medium">Belum ada data mata kuliah</p>
            <p className="text-gray-400 text-sm mt-1">Tambahkan mata kuliah baru menggunakan form di atas</p>
          </div>
        ) : (
          <div className="space-y-4">
            {mataKuliah.map((mk) => (
              <div 
                key={mk.id} 
                className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="font-bold text-lg text-gray-900">{mk.nama}</h3>
                      <Badge 
                        variant={mk.status ? 'default' : 'secondary'}
                        className={`${
                          mk.status 
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' 
                            : 'bg-gray-200 text-gray-600'
                        } px-3 py-1 font-semibold`}
                      >
                        {mk.status ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>

                    {mk.sks && (
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="font-semibold">{mk.sks} SKS</span>
                      </div>
                    )}

                    {mk.deskripsi && (
                      <p className="text-sm text-gray-600 mb-4 leading-relaxed">{mk.deskripsi}</p>
                    )}

                    {mk.mata_kuliah_prodi && mk.mata_kuliah_prodi.length > 0 ? (
                      <div className="mt-4">
                        <div className="flex items-center gap-2 mb-3">
                          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          <p className="text-xs font-bold text-gray-700 uppercase tracking-wide">Program Studi</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {mk.mata_kuliah_prodi.map((mkp) => (
                            <div key={mkp.id} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-bold text-gray-900">
                                  {mkp.prodis.nama}
                                </span>
                                <span className="text-xs font-mono font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-1 rounded-full shadow">
                                  {mkp.code}
                                </span>
                              </div>
                              
                              {mkp.blokKe && (
                                <div className="flex items-center gap-1 text-xs text-gray-600 mb-2">
                                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                  </svg>
                                  <span>Blok: {mkp.blokKe}</span>
                                </div>
                              )}

                              {mkp.pengajaran_mata_kuliah && mkp.pengajaran_mata_kuliah.length > 0 && (
                                <div className="text-xs">
                                  <div className="flex items-center gap-1 text-gray-700 mb-1">
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    <span className="font-semibold">Guru:</span>
                                  </div>
                                  <div className="text-gray-600 pl-4">
                                    {mkp.pengajaran_mata_kuliah
                                      .map(p => p.users.profile_staff?.namaLengkap || p.users.email)
                                      .join(', ')}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 shadow-sm">
                        <div className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          <div className="flex-1">
                            <p className="text-sm text-yellow-800 font-semibold mb-2">
                              Mata kuliah ini belum terhubung dengan program studi
                            </p>
                            <Button
                              size="sm"
                              className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold shadow-md hover:shadow-lg transition-all"
                              onClick={() => setAssigningMataKuliah(mk)}
                            >
                              Assign Prodi
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 flex-shrink-0">
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(mk.id, mk.nama)}
                      disabled={actionLoading}
                      className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 shadow-md hover:shadow-lg transition-all"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
