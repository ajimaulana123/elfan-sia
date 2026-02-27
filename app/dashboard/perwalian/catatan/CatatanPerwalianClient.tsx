'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

type Siswa = {
  id: string
  namaLengkap: string
  nip: string
}

type Catatan = {
  id: string
  siswaId: string
  siswaName: string
  kategori: string
  judul: string
  isi: string
  isPublic: boolean
  tahunAjaran: string | null
  semester: string | null
  createdAt: string
}

const KATEGORI_OPTIONS = [
  { value: 'Akademik', label: 'Akademik', color: 'bg-blue-100 text-blue-700' },
  { value: 'Perilaku', label: 'Perilaku', color: 'bg-yellow-100 text-yellow-700' },
  { value: 'Kehadiran', label: 'Kehadiran', color: 'bg-green-100 text-green-700' },
  { value: 'Umum', label: 'Umum', color: 'bg-gray-100 text-gray-700' },
]

export default function CatatanPerwalianClient() {
  const searchParams = useSearchParams()
  const siswaIdFromQuery = searchParams.get('siswaId')
  
  const [siswaList, setSiswaList] = useState<Siswa[]>([])
  const [catatanList, setCatatanList] = useState<Catatan[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Form states
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    siswaId: '',
    kategori: 'Akademik',
    judul: '',
    isi: '',
    isPublic: true,
    tahunAjaran: '',
    semester: '',
  })

  // Filter states
  const [filterSiswa, setFilterSiswa] = useState('')
  const [filterKategori, setFilterKategori] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    // Auto-open form and pre-fill siswa if siswaId in query
    if (siswaIdFromQuery && siswaList.length > 0) {
      setFormData(prev => ({ ...prev, siswaId: siswaIdFromQuery }))
      setShowForm(true)
    }
  }, [siswaIdFromQuery, siswaList])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch siswa perwalian
      const siswaRes = await fetch('/api/perwalian/siswa')
      const siswaData = await siswaRes.json()
      
      if (siswaData.success) {
        setSiswaList(siswaData.data.map((s: any) => ({
          id: s.id,
          namaLengkap: s.namaLengkap,
          nip: s.nip,
        })))
      }

      // Fetch catatan
      const catatanRes = await fetch('/api/catatan-wali')
      const catatanData = await catatanRes.json()
      
      if (catatanData.success) {
        setCatatanList(catatanData.data)
      }
    } catch (error) {
      setError('Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.siswaId || !formData.judul || !formData.isi) {
      setError('Mohon lengkapi semua field yang wajib')
      return
    }

    try {
      const url = editingId 
        ? '/api/catatan-wali/update'
        : '/api/catatan-wali/create'
      
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingId ? { ...formData, id: editingId } : formData),
      })

      const result = await response.json()

      if (result.success) {
        setSuccess(editingId ? 'Catatan berhasil diupdate' : 'Catatan berhasil ditambahkan')
        setShowForm(false)
        resetForm()
        fetchData()
        setTimeout(() => setSuccess(''), 3000)
      } else {
        setError(result.message)
      }
    } catch (error) {
      setError('Gagal menyimpan catatan')
    }
  }

  const handleEdit = (catatan: Catatan) => {
    setEditingId(catatan.id)
    setFormData({
      siswaId: catatan.siswaId,
      kategori: catatan.kategori,
      judul: catatan.judul,
      isi: catatan.isi,
      isPublic: catatan.isPublic,
      tahunAjaran: catatan.tahunAjaran || '',
      semester: catatan.semester || '',
    })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus catatan ini?')) return

    try {
      const response = await fetch('/api/catatan-wali/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })

      const result = await response.json()

      if (result.success) {
        setSuccess('Catatan berhasil dihapus')
        fetchData()
        setTimeout(() => setSuccess(''), 3000)
      } else {
        setError(result.message)
      }
    } catch (error) {
      setError('Gagal menghapus catatan')
    }
  }

  const resetForm = () => {
    setEditingId(null)
    setFormData({
      siswaId: '',
      kategori: 'Akademik',
      judul: '',
      isi: '',
      isPublic: true,
      tahunAjaran: '',
      semester: '',
    })
  }

  const filteredCatatan = catatanList.filter(c => {
    if (filterSiswa && c.siswaId !== filterSiswa) return false
    if (filterKategori && c.kategori !== filterKategori) return false
    return true
  })

  const getKategoriColor = (kategori: string) => {
    return KATEGORI_OPTIONS.find(k => k.value === kategori)?.color || 'bg-gray-100 text-gray-700'
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="p-8">
          <p className="text-center text-gray-500">Memuat...</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Success/Error Messages */}
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
          {success}
        </div>
      )}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Add Button */}
      {!showForm && (
        <Card>
          <CardContent className="p-6">
            <Button
              onClick={() => {
                resetForm()
                setShowForm(true)
              }}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Tambah Catatan
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? 'Edit Catatan' : 'Tambah Catatan Baru'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Siswa <span className="text-red-600">*</span>
                </label>
                <select
                  value={formData.siswaId}
                  onChange={(e) => setFormData({ ...formData, siswaId: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  required
                >
                  <option value="">Pilih Siswa</option>
                  {siswaList.map(siswa => (
                    <option key={siswa.id} value={siswa.id}>
                      {siswa.namaLengkap} ({siswa.nip})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Kategori <span className="text-red-600">*</span>
                </label>
                <select
                  value={formData.kategori}
                  onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  required
                >
                  {KATEGORI_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Judul <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={formData.judul}
                  onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  placeholder="Judul catatan"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Isi Catatan <span className="text-red-600">*</span>
                </label>
                <textarea
                  value={formData.isi}
                  onChange={(e) => setFormData({ ...formData, isi: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  rows={5}
                  placeholder="Tulis catatan di sini..."
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Tahun Ajaran</label>
                  <input
                    type="text"
                    value={formData.tahunAjaran}
                    onChange={(e) => setFormData({ ...formData, tahunAjaran: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                    placeholder="2024/2025"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Semester</label>
                  <input
                    type="text"
                    value={formData.semester}
                    onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                    placeholder="Ganjil/Genap"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isPublic"
                  checked={formData.isPublic}
                  onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
                  className="w-4 h-4"
                />
                <label htmlFor="isPublic" className="text-sm">
                  Catatan publik (bisa dilihat guru pengajar lain)
                </label>
              </div>

              <div className="flex gap-2">
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  {editingId ? 'Update' : 'Save'}
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setShowForm(false)
                    resetForm()
                  }}
                  variant="outline"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Catatan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Filter by Siswa</label>
              <select
                value={filterSiswa}
                onChange={(e) => setFilterSiswa(e.target.value)}
                className="w-full border rounded px-3 py-2"
              >
                <option value="">Semua Siswa</option>
                {siswaList.map(siswa => (
                  <option key={siswa.id} value={siswa.id}>
                    {siswa.namaLengkap}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Filter by Kategori</label>
              <select
                value={filterKategori}
                onChange={(e) => setFilterKategori(e.target.value)}
                className="w-full border rounded px-3 py-2"
              >
                <option value="">Semua Kategori</option>
                {KATEGORI_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Catatan List */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Catatan ({filteredCatatan.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredCatatan.length === 0 ? (
            <p className="text-center text-gray-500 py-8">Belum ada catatan</p>
          ) : (
            <div className="space-y-4">
              {filteredCatatan.map(catatan => (
                <div key={catatan.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs px-2 py-1 rounded ${getKategoriColor(catatan.kategori)}`}>
                          {catatan.kategori}
                        </span>
                        {!catatan.isPublic && (
                          <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded">
                            Private
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold text-lg">{catatan.judul}</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        Siswa: {catatan.siswaName}
                      </p>
                      <p className="text-gray-700 whitespace-pre-wrap">{catatan.isi}</p>
                      {(catatan.tahunAjaran || catatan.semester) && (
                        <p className="text-xs text-gray-500 mt-2">
                          {catatan.tahunAjaran} {catatan.semester && `• ${catatan.semester}`}
                        </p>
                      )}
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(catatan.createdAt).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleEdit(catatan)}
                      className="bg-yellow-500 hover:bg-yellow-600"
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleDelete(catatan.id)}
                      variant="destructive"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
