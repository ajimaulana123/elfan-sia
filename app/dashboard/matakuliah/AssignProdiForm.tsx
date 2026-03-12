'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { X } from 'lucide-react'

type Guru = {
  id: string
  email: string
  namaLengkap: string
}

type Prodi = {
  id: string
  code: string | null
  nama: string
  jenjang: string
}

type ProdiAssignment = {
  prodiId: string
  blokKe: string
  guruIds: string[]
}

type MataKuliah = {
  id: string
  nama: string
  sks: number | null
}

export default function AssignProdiForm({ 
  mataKuliah, 
  existingGuruIds = [],
  onSuccess, 
  onCancel 
}: { 
  mataKuliah: MataKuliah
  existingGuruIds?: string[]
  onSuccess?: () => void
  onCancel?: () => void
}) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [guruList, setGuruList] = useState<Guru[]>([])
  const [prodiList, setProdiList] = useState<Prodi[]>([])
  const [selectedProdis, setSelectedProdis] = useState<Map<string, ProdiAssignment>>(new Map())

  useEffect(() => {
    fetchGuru()
    fetchProdi()
  }, [])

  const fetchGuru = async () => {
    try {
      const response = await fetch('/api/guru')
      const result = await response.json()

      if (response.ok && result.success) {
        setGuruList(result.guru)
      }
    } catch (error) {
      console.error('Error fetching guru:', error)
    }
  }

  const fetchProdi = async () => {
    try {
      const response = await fetch('/api/prodi')
      const result = await response.json()

      if (response.ok && result.success) {
        setProdiList(result.prodis)
      }
    } catch (error) {
      console.error('Error fetching prodi:', error)
    }
  }

  const handleProdiToggle = (prodiId: string) => {
    const newSelected = new Map(selectedProdis)
    if (newSelected.has(prodiId)) {
      newSelected.delete(prodiId)
    } else {
      // Auto-checklist existing guru when prodi is selected
      newSelected.set(prodiId, {
        prodiId,
        blokKe: '',
        guruIds: [...existingGuruIds] // Pre-populate with existing guru
      })
    }
    setSelectedProdis(newSelected)
  }

  const handleProdiDataChange = (prodiId: string, field: keyof ProdiAssignment, value: any) => {
    const newSelected = new Map(selectedProdis)
    const current = newSelected.get(prodiId)
    if (current) {
      newSelected.set(prodiId, {
        ...current,
        [field]: value
      })
      setSelectedProdis(newSelected)
    }
  }

  const handleGuruToggleForProdi = (prodiId: string, guruId: string) => {
    const current = selectedProdis.get(prodiId)
    if (current) {
      const newGuruIds = current.guruIds.includes(guruId)
        ? current.guruIds.filter(id => id !== guruId)
        : [...current.guruIds, guruId]
      
      handleProdiDataChange(prodiId, 'guruIds', newGuruIds)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    if (selectedProdis.size === 0) {
      setError('Pilih minimal 1 program studi')
      setLoading(false)
      return
    }

    const data = {
      mataKuliahId: mataKuliah.id,
      prodis: Array.from(selectedProdis.values()).map(p => ({
        prodiId: p.prodiId,
        blokKe: p.blokKe || null,
        guruIds: p.guruIds
      }))
    }

    try {
      const response = await fetch('/api/matakuliah/assign-prodi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setSuccess('Prodi berhasil di-assign!')
        setSelectedProdis(new Map())
        
        if (onSuccess) {
          onSuccess()
        }
        
        setTimeout(() => {
          setSuccess('')
          if (onCancel) {
            onCancel()
          }
        }, 2000)
      } else {
        setError(result.message || 'Gagal assign prodi')
      }
    } catch (error) {
      console.error('Error:', error)
      setError('Terjadi kesalahan saat assign prodi.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="shadow-lg border-0 bg-white/80 backdrop-blur">
      <CardHeader className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-t-lg flex flex-row items-center justify-between">
        <CardTitle className="text-xl flex items-center gap-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Assign Prodi: {mataKuliah.nama}
        </CardTitle>
        {onCancel && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onCancel}
            className="h-8 w-8 p-0 hover:bg-white/20 text-white"
          >
            <X className="h-5 w-5" />
          </Button>
        )}
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-4 rounded-lg flex items-start gap-3">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span>{error}</span>
            </div>
          )}
          {success && (
            <div className="bg-green-50 text-green-700 text-sm p-4 rounded-lg flex items-start gap-3">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>{success}</span>
            </div>
          )}

          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <div className="flex-1">
                <p className="font-bold text-blue-900 mb-1">Mata Kuliah:</p>
                <p className="text-blue-700 font-semibold text-lg">{mataKuliah.nama}</p>
                {mataKuliah.sks && (
                  <p className="text-blue-600 text-sm mt-1 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {mataKuliah.sks} SKS
                  </p>
                )}
                {existingGuruIds.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-blue-200">
                    <p className="text-sm font-bold text-blue-900 mb-1 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      Guru yang sudah terdaftar: {existingGuruIds.length} guru
                    </p>
                    <p className="text-xs text-blue-700 bg-blue-100 rounded-lg p-2 mt-1">
                      ✓ Guru ini akan otomatis ter-checklist untuk setiap prodi yang dipilih
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium">
              Pilih Program Studi <span className="text-red-500">*</span>
            </label>
            <p className="text-xs text-gray-500">
              Pilih prodi dan atur detail untuk setiap prodi. Kode mata kuliah akan dibuat otomatis.
            </p>
            
            {prodiList.length === 0 ? (
              <p className="text-sm text-gray-500">Tidak ada prodi tersedia</p>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {prodiList.map((prodi) => {
                  const isSelected = selectedProdis.has(prodi.id)
                  const prodiData = selectedProdis.get(prodi.id)

                  return (
                    <div key={prodi.id} className="border rounded-lg p-3">
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleProdiToggle(prodi.id)}
                          className="rounded border-gray-300"
                        />
                        <span className="text-sm font-medium">
                          {prodi.nama} ({prodi.jenjang})
                          {prodi.code && <span className="text-gray-500 ml-1">- {prodi.code}</span>}
                        </span>
                      </label>

                      {isSelected && prodiData && (
                        <div className="mt-3 ml-6 space-y-3 border-l-2 border-blue-200 pl-3">
                          <div className="text-xs text-gray-600 bg-blue-50 p-2 rounded">
                            Kode akan dibuat otomatis: {prodi.code || prodi.nama.substring(0, 2).toUpperCase()}-XXX
                          </div>

                          <div>
                            <label className="text-xs text-gray-600">Blok Dwi Wulan (Optional)</label>
                            <Input
                              value={prodiData.blokKe}
                              onChange={(e) => handleProdiDataChange(prodi.id, 'blokKe', e.target.value)}
                              placeholder="1"
                              className="text-sm mt-1"
                            />
                          </div>

                          <div>
                            <label className="text-xs text-gray-600 block mb-2">
                              Guru Pengajar (Optional)
                              {existingGuruIds.length > 0 && (
                                <span className="ml-1 text-green-600 font-medium">
                                  - {existingGuruIds.length} guru sudah ter-checklist
                                </span>
                              )}
                            </label>
                            <div className="max-h-32 overflow-y-auto border rounded p-2 space-y-1">
                              {guruList.length === 0 ? (
                                <p className="text-xs text-gray-500">Tidak ada guru tersedia</p>
                              ) : (
                                guruList.map((guru) => {
                                  const isExisting = existingGuruIds.includes(guru.id)
                                  return (
                                    <label
                                      key={guru.id}
                                      className={`flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-1 rounded text-xs ${
                                        isExisting ? 'bg-green-50' : ''
                                      }`}
                                    >
                                      <input
                                        type="checkbox"
                                        checked={prodiData.guruIds.includes(guru.id)}
                                        onChange={() => handleGuruToggleForProdi(prodi.id, guru.id)}
                                        className="rounded border-gray-300"
                                      />
                                      <span className={isExisting ? 'font-medium text-green-700' : ''}>
                                        {guru.namaLengkap}
                                        {isExisting && (
                                          <span className="ml-1 text-green-600">✓</span>
                                        )}
                                      </span>
                                    </label>
                                  )
                                })
                              )}
                            </div>
                            {prodiData.guruIds.length > 0 && (
                              <p className="text-xs text-gray-600 mt-1">
                                {prodiData.guruIds.length} guru dipilih
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
            
            {selectedProdis.size > 0 && (
              <p className="text-xs text-green-600 font-medium">
                {selectedProdis.size} prodi dipilih
              </p>
            )}
          </div>

          <div className="flex gap-3">
            <Button 
              type="submit" 
              className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all" 
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Assigning...
                </span>
              ) : (
                'Assign Prodi'
              )}
            </Button>
            {onCancel && (
              <Button 
                type="button" 
                variant="outline"
                onClick={onCancel}
                disabled={loading}
                className="px-6"
              >
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
