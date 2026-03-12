'use client'

import { useState, useEffect, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TableControls } from '@/components/ui/table-controls'
import AssignProdiForm from './AssignProdiForm'
import MataKuliahDetail from './MataKuliahDetail'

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

export default function MataKuliahTable({ refreshTrigger }: { refreshTrigger?: number }) {
  const [mataKuliah, setMataKuliah] = useState<MataKuliah[]>([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [assigningMataKuliah, setAssigningMataKuliah] = useState<MataKuliah | null>(null)
  const [detailMataKuliah, setDetailMataKuliah] = useState<MataKuliah | null>(null)
  const [editingMataKuliah, setEditingMataKuliah] = useState<MataKuliah | null>(null)
  
  // Table controls state
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [prodiFilter, setProdiFilter] = useState('all')
  const [entriesPerPage, setEntriesPerPage] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    fetchMataKuliah()
  }, [refreshTrigger])

  // Get unique prodi for filter
  const prodiOptions = useMemo(() => {
    const prodis = new Set<string>()
    mataKuliah.forEach(mk => {
      mk.mata_kuliah_prodi?.forEach(mkp => {
        prodis.add(JSON.stringify({ id: mkp.prodis.id, nama: mkp.prodis.nama }))
      })
    })
    return [
      { label: 'All Prodi', value: 'all' },
      ...Array.from(prodis).map(p => {
        const prodi = JSON.parse(p)
        return { label: prodi.nama, value: prodi.id }
      })
    ]
  }, [mataKuliah])

  // Filter and search logic
  const filteredMataKuliah = useMemo(() => {
    let filtered = [...mataKuliah]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(mk =>
        mk.nama.toLowerCase().includes(query) ||
        mk.deskripsi?.toLowerCase().includes(query) ||
        mk.mata_kuliah_prodi?.some(mkp => 
          mkp.code.toLowerCase().includes(query) ||
          mkp.prodis.nama.toLowerCase().includes(query)
        )
      )
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(mk => 
        statusFilter === 'active' ? mk.status : !mk.status
      )
    }

    // Prodi filter
    if (prodiFilter !== 'all') {
      filtered = filtered.filter(mk =>
        mk.mata_kuliah_prodi?.some(mkp => mkp.prodis.id === prodiFilter)
      )
    }

    return filtered
  }, [mataKuliah, searchQuery, statusFilter, prodiFilter])

  // Pagination logic
  const totalPages = Math.ceil(filteredMataKuliah.length / entriesPerPage)
  const paginatedMataKuliah = useMemo(() => {
    const startIndex = (currentPage - 1) * entriesPerPage
    return filteredMataKuliah.slice(startIndex, startIndex + entriesPerPage)
  }, [filteredMataKuliah, currentPage, entriesPerPage])

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, statusFilter, prodiFilter, entriesPerPage])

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

  if (detailMataKuliah) {
    return (
      <MataKuliahDetail
        mataKuliah={detailMataKuliah}
        onClose={() => setDetailMataKuliah(null)}
      />
    )
  }

  if (editingMataKuliah) {
    return (
      <div className="bg-yellow-50 rounded-xl p-8 text-center">
        <svg className="w-16 h-16 text-yellow-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        <h3 className="text-xl font-bold text-yellow-900 mb-2">Edit Feature Coming Soon</h3>
        <p className="text-yellow-700 mb-4">
          Fitur edit mata kuliah sedang dalam pengembangan
        </p>
        <Button
          onClick={() => setEditingMataKuliah(null)}
          variant="outline"
        >
          Back
        </Button>
      </div>
    )
  }

  return (
    <Card className="border border-gray-200 bg-white shadow-sm">
      <CardHeader className="border-b border-gray-200 bg-gray-50 py-4">
        <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Daftar Mata Kuliah
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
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

        {/* Table Controls */}
        {!loading && mataKuliah.length > 0 && (
          <div className="mb-4">
            <TableControls
              searchValue={searchQuery}
              onSearchChange={setSearchQuery}
              entriesPerPage={entriesPerPage}
              onEntriesChange={setEntriesPerPage}
              totalEntries={filteredMataKuliah.length}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              filterOptions={[
                {
                  label: 'Status',
                  value: statusFilter,
                  options: [
                    { label: 'All Status', value: 'all' },
                    { label: 'Active', value: 'active' },
                    { label: 'Inactive', value: 'inactive' }
                  ],
                  onChange: setStatusFilter
                },
                {
                  label: 'Prodi',
                  value: prodiFilter,
                  options: prodiOptions,
                  onChange: setProdiFilter
                }
              ]}
            />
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
            <p className="text-gray-400 text-sm mt-1">Tambahkan mata kuliah baru menggunakan tombol di atas</p>
          </div>
        ) : filteredMataKuliah.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p className="text-gray-500 font-medium">No results found</p>
            <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filters</p>
            <Button
              onClick={() => {
                setSearchQuery('')
                setStatusFilter('all')
                setProdiFilter('all')
              }}
              variant="outline"
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 text-xs uppercase tracking-wider">Mata Kuliah</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700 text-xs uppercase tracking-wider w-20">SKS</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 text-xs uppercase tracking-wider">Program Studi</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700 text-xs uppercase tracking-wider w-24">Status</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700 text-xs uppercase tracking-wider w-32">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {paginatedMataKuliah.map((mk, index) => (
                  <tr 
                    key={mk.id} 
                    className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                    }`}
                  >
                    <td className="py-3 px-4">
                      <div>
                        <h3 className="font-medium text-gray-900 text-sm">{mk.nama}</h3>
                        {mk.deskripsi && (
                          <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">{mk.deskripsi}</p>
                        )}
                      </div>
                    </td>

                    <td className="py-3 px-4 text-center">
                      {mk.sks ? (
                        <span className="inline-flex items-center justify-center bg-blue-50 text-blue-700 font-semibold text-xs px-2 py-1 rounded">
                          {mk.sks}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-xs">-</span>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      {mk.mata_kuliah_prodi && mk.mata_kuliah_prodi.length > 0 ? (
                        <div className="space-y-1">
                          {mk.mata_kuliah_prodi.map((mkp) => (
                            <div key={mkp.id} className="flex items-center gap-2 text-xs">
                              <span className="font-mono font-semibold text-white bg-blue-600 px-2 py-0.5 rounded text-xs">
                                {mkp.code}
                              </span>
                              <span className="font-medium text-gray-700">{mkp.prodis.nama}</span>
                              {mkp.blokKe && (
                                <span className="text-gray-500">• Blok {mkp.blokKe}</span>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          className="bg-yellow-500 hover:bg-yellow-600 text-white text-xs font-medium px-2 py-1 h-auto"
                          onClick={() => setAssigningMataKuliah(mk)}
                        >
                          Assign Prodi
                        </Button>
                      )}
                    </td>

                    <td className="py-3 px-4 text-center">
                      <Badge 
                        className={`${
                          mk.status 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-gray-100 text-gray-600'
                        } px-2 py-1 font-medium text-xs border-0`}
                      >
                        {mk.status ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex justify-center gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setDetailMataKuliah(mk)}
                          className="h-8 w-8 p-0 hover:bg-gray-100"
                          title="View Details"
                        >
                          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setEditingMataKuliah(mk)}
                          className="h-8 w-8 p-0 hover:bg-yellow-50 text-yellow-600"
                          title="Edit"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(mk.id, mk.nama)}
                          disabled={actionLoading}
                          className="h-8 w-8 p-0 hover:bg-red-50 text-red-600"
                          title="Delete"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
