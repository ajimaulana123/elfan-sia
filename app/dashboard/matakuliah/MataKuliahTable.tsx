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
    <Card className="border-0 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 shadow-xl rounded-2xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-6 px-8">
        <CardTitle className="text-xl font-bold text-white flex items-center gap-3">
          <div className="bg-white/20 backdrop-blur-sm p-2.5 rounded-xl">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold">Daftar Mata Kuliah</h1>
            <p className="text-blue-100 text-sm font-normal mt-1">Kelola semua mata kuliah yang tersedia di sistem</p>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        {error && (
          <div className="bg-gradient-to-r from-red-50 to-red-100 text-red-700 text-sm p-4 rounded-xl flex items-start gap-3 mb-6 border border-red-200 shadow-sm animate-fadeIn">
            <div className="bg-red-500 text-white p-1.5 rounded-lg">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex-1">
              <span className="font-semibold">Error</span>
              <p className="mt-0.5">{error}</p>
            </div>
          </div>
        )}
        {success && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 text-green-800 text-sm p-4 rounded-xl flex items-start gap-3 mb-6 border border-green-200 shadow-sm animate-fadeIn">
            <div className="bg-green-500 text-white p-1.5 rounded-lg">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex-1">
              <span className="font-semibold">Success</span>
              <p className="mt-0.5">{success}</p>
            </div>
          </div>
        )}

        {/* Table Controls */}
        {!loading && mataKuliah.length > 0 && (
          <div className="mb-6 bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-2 rounded-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-800">Filter & Pencarian</h3>
              </div>
              <div className="text-sm text-gray-600 bg-gray-100 px-3 py-1.5 rounded-lg">
                <span className="font-semibold text-blue-600">{filteredMataKuliah.length}</span> dari {mataKuliah.length} mata kuliah
              </div>
            </div>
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
          <div className="overflow-x-auto rounded-xl border border-gray-200/50 shadow-sm">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-b border-gray-200">
                  <th className="text-left py-4 px-6 font-bold text-gray-800 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-5 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full"></div>
                      Mata Kuliah
                    </div>
                  </th>
                  <th className="text-center py-4 px-6 font-bold text-gray-800 text-sm">SKS</th>
                  <th className="text-left py-4 px-6 font-bold text-gray-800 text-sm">Program Studi</th>
                  <th className="text-center py-4 px-6 font-bold text-gray-800 text-sm">Status</th>
                  <th className="text-center py-4 px-6 font-bold text-gray-800 text-sm">Aksi</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {paginatedMataKuliah.map((mk, index) => (
                  <tr 
                    key={mk.id} 
                    className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-blue-50/50 hover:via-indigo-50/50 hover:to-purple-50/50 transition-all duration-200 group"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-start gap-3">
                        <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-2.5 rounded-lg group-hover:shadow-md transition-shadow">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17s4.5 10.747 10 10.747c5.5 0 10-4.998 10-10.747S17.5 6.253 12 6.253z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">{mk.nama}</h3>
                          {mk.deskripsi && (
                            <p className="text-xs text-gray-500 line-clamp-1 mt-1">{mk.deskripsi}</p>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-6 text-center">
                      {mk.sks ? (
                        <div className="inline-flex items-center justify-center bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 font-bold text-sm px-3 py-1.5 rounded-lg">
                          {mk.sks} SKS
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm">-</span>
                      )}
                    </td>

                    <td className="py-4 px-6">
                      {mk.mata_kuliah_prodi && mk.mata_kuliah_prodi.length > 0 ? (
                        <div className="space-y-2">
                          {mk.mata_kuliah_prodi.map((mkp) => (
                            <div key={mkp.id} className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 px-2.5 py-1 rounded-lg text-xs shadow-sm">
                                {mkp.code}
                              </span>
                              <span className="font-medium text-gray-700 text-sm">{mkp.prodis.nama}</span>
                              {mkp.blokKe && (
                                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">Blok {mkp.blokKe}</span>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-semibold px-3 py-1.5 h-auto shadow-md hover:shadow-lg transition-all"
                          onClick={() => setAssigningMataKuliah(mk)}
                        >
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                          Assign Prodi
                        </Button>
                      )}
                    </td>

                    <td className="py-4 px-6 text-center">
                      <div className="inline-flex items-center">
                        {mk.status ? (
                          <div className="flex items-center gap-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 px-3 py-1.5 rounded-lg">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="font-semibold text-sm">Aktif</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg">
                            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                            <span className="font-semibold text-sm">Nonaktif</span>
                          </div>
                        )}
                      </div>
                    </td>

                    <td className="py-4 px-6">
                      <div className="flex justify-center gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setDetailMataKuliah(mk)}
                          className="h-9 w-9 p-0 hover:bg-blue-100 hover:text-blue-600 rounded-lg transition-all"
                          title="Lihat Detail"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setEditingMataKuliah(mk)}
                          className="h-9 w-9 p-0 hover:bg-amber-100 hover:text-amber-600 rounded-lg transition-all"
                          title="Edit"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(mk.id, mk.nama)}
                          disabled={actionLoading}
                          className="h-9 w-9 p-0 hover:bg-red-100 hover:text-red-600 rounded-lg transition-all disabled:opacity-50"
                          title="Hapus"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
