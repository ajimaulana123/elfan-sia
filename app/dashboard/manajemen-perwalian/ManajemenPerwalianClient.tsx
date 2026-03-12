'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

type Guru = {
  id: string
  email: string
  namaLengkap: string
  isWaliKelas: boolean
  jumlahSiswa: number
}

type Siswa = {
  id: string
  email: string
  nip: string
  namaLengkap: string
  guruWaliId: string | null
  guruWaliNama: string | null
}

export default function ManajemenPerwalianClient() {
  const [activeTab, setActiveTab] = useState<'guru' | 'siswa'>('guru')
  const [guruList, setGuruList] = useState<Guru[]>([])
  const [siswaList, setSiswaList] = useState<Siswa[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Modal states
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [selectedGuru, setSelectedGuru] = useState<Guru | null>(null)
  const [selectedSiswaIds, setSelectedSiswaIds] = useState<string[]>([])

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      const guruRes = await fetch('/api/manajemen-perwalian/guru')
      const guruData = await guruRes.json()
      
      if (guruData.success) {
        setGuruList(guruData.data)
      }

      const siswaRes = await fetch('/api/manajemen-perwalian/siswa')
      const siswaData = await siswaRes.json()
      
      if (siswaData.success) {
        setSiswaList(siswaData.data)
      }
    } catch (error) {
      setError('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  const handleToggleWaliKelas = async (guruId: string, currentStatus: boolean) => {
    try {
      // Optimistic update - update UI immediately
      setGuruList(prevList => 
        prevList.map(guru => 
          guru.id === guruId 
            ? { ...guru, isWaliKelas: !currentStatus }
            : guru
        )
      )

      const response = await fetch('/api/manajemen-perwalian/toggle-wali', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ guruId, isWaliKelas: !currentStatus }),
      })

      const result = await response.json()

      if (result.success) {
        setSuccess(currentStatus ? 'Wali removed' : 'Wali added')
        
        // Only fetch updated guru data, not entire page
        const guruRes = await fetch('/api/manajemen-perwalian/guru')
        const guruData = await guruRes.json()
        
        if (guruData.success) {
          setGuruList(guruData.data)
        }
        
        setTimeout(() => setSuccess(''), 3000)
      } else {
        setError(result.message)
        // Revert optimistic update on error
        setGuruList(prevList => 
          prevList.map(guru => 
            guru.id === guruId 
              ? { ...guru, isWaliKelas: currentStatus }
              : guru
          )
        )
      }
    } catch (error) {
      setError('Failed to update status')
      // Revert optimistic update on error
      setGuruList(prevList => 
        prevList.map(guru => 
          guru.id === guruId 
            ? { ...guru, isWaliKelas: currentStatus }
            : guru
        )
      )
    }
  }

  const handleOpenAssignModal = (guru: Guru) => {
    setSelectedGuru(guru)
    const siswaIds = siswaList
      .filter(s => s.guruWaliId === guru.id)
      .map(s => s.id)
    setSelectedSiswaIds(siswaIds)
    setShowAssignModal(true)
  }

  const handleAssignSiswa = async () => {
    if (!selectedGuru) return

    try {
      const response = await fetch('/api/manajemen-perwalian/assign-siswa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guruId: selectedGuru.id,
          siswaIds: selectedSiswaIds,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setSuccess('Students assigned')
        setShowAssignModal(false)
        
        // Only fetch updated data, not full page reload
        const [guruRes, siswaRes] = await Promise.all([
          fetch('/api/manajemen-perwalian/guru'),
          fetch('/api/manajemen-perwalian/siswa')
        ])
        
        const [guruData, siswaData] = await Promise.all([
          guruRes.json(),
          siswaRes.json()
        ])
        
        if (guruData.success) setGuruList(guruData.data)
        if (siswaData.success) setSiswaList(siswaData.data)
        
        setTimeout(() => setSuccess(''), 3000)
      } else {
        setError(result.message)
      }
    } catch (error) {
      setError('Failed to assign')
    }
  }

  const handleRemoveSiswa = async (siswa_id: string) => {
    if (!confirm('Remove student?')) return

    try {
      // Optimistic update
      setSiswaList(prevList => 
        prevList.map(siswa => 
          siswa.id === siswa_id 
            ? { ...siswa, guruWaliId: null, guruWaliNama: null }
            : siswa
        )
      )

      const response = await fetch('/api/manajemen-perwalian/remove-siswa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ siswaId: siswa_id }),
      })

      const result = await response.json()

      if (result.success) {
        setSuccess('Student removed')
        
        // Fetch updated data
        const [guruRes, siswaRes] = await Promise.all([
          fetch('/api/manajemen-perwalian/guru'),
          fetch('/api/manajemen-perwalian/siswa')
        ])
        
        const [guruData, siswaData] = await Promise.all([
          guruRes.json(),
          siswaRes.json()
        ])
        
        if (guruData.success) setGuruList(guruData.data)
        if (siswaData.success) setSiswaList(siswaData.data)
        
        setTimeout(() => setSuccess(''), 3000)
      } else {
        setError(result.message)
        // Revert on error - refetch to get correct state
        const siswaRes = await fetch('/api/manajemen-perwalian/siswa')
        const siswaData = await siswaRes.json()
        if (siswaData.success) setSiswaList(siswaData.data)
      }
    } catch (error) {
      setError('Failed to remove')
      // Revert on error
      const siswaRes = await fetch('/api/manajemen-perwalian/siswa')
      const siswaData = await siswaRes.json()
      if (siswaData.success) setSiswaList(siswaData.data)
    }
  }

  const toggleSiswaSelection = (siswa_id: string) => {
    setSelectedSiswaIds(prev =>
      prev.includes(siswa_id)
        ? prev.filter(id => id !== siswa_id)
        : [...prev, siswa_id]
    )
  }

  const selectAllUnassigned = () => {
    const unassignedIds = siswaList
      .filter(siswa => !siswa.guruWaliId || siswa.guruWaliId === selectedGuru?.id)
      .map(siswa => siswa.id)
    setSelectedSiswaIds(unassignedIds)
  }

  const deselectAll = () => {
    setSelectedSiswaIds([])
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="p-8">
          <p className="text-center text-gray-500">Loading...</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {success && (
        <div className="bg-green-50 text-green-700 px-4 py-3 rounded text-sm">
          {success}
        </div>
      )}
      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded text-sm">
          {error}
        </div>
      )}

      <div className="border-b">
        <div className="flex gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('guru')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap text-sm ${
              activeTab === 'guru'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Dosen Wali ({guruList.filter(g => g.isWaliKelas).length})
          </button>
          <button
            onClick={() => setActiveTab('siswa')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap text-sm ${
              activeTab === 'siswa'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Siswa Perwalian ({siswaList.filter(s => s.guruWaliId).length})
          </button>
        </div>
      </div>

      {activeTab === 'guru' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Daftar Guru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {guruList.map(guru => (
                <div
                  key={guru.id}
                  className="border border-gray-200 rounded-lg p-3 sm:p-4 hover:border-gray-300 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-medium text-gray-900 text-sm sm:text-base truncate">{guru.namaLengkap}</h3>
                        {guru.isWaliKelas && (
                          <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded whitespace-nowrap">
                            Wali Kelas
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-gray-600 truncate">{guru.email}</p>
                      {guru.isWaliKelas && (
                        <p className="text-xs sm:text-sm text-gray-700 mt-2">
                          Students: <span className="font-semibold">{guru.jumlahSiswa}</span>
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {guru.isWaliKelas ? (
                        <>
                          <Button
                            size="sm"
                            onClick={() => handleOpenAssignModal(guru)}
                            className="bg-blue-600 hover:bg-blue-700 text-xs sm:text-sm flex-1 sm:flex-none"
                          >
                            Assign Siswa
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleToggleWaliKelas(guru.id, guru.isWaliKelas)}
                            variant="destructive"
                            className="text-xs sm:text-sm flex-1 sm:flex-none"
                          >
                            Remove
                          </Button>
                        </>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleToggleWaliKelas(guru.id, guru.isWaliKelas)}
                          className="bg-blue-600 hover:bg-blue-700 text-xs sm:text-sm w-full sm:w-auto"
                        >
                          Set as Dosen Wali
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'siswa' && (
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
              <CardTitle className="text-lg">Daftar Siswa</CardTitle>
              <div className="text-xs sm:text-sm text-gray-600">
                {siswaList.filter(s => s.guruWaliId).length} / {siswaList.length} have wali
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {siswaList.map(siswa => (
                <div
                  key={siswa.id}
                  className={`border rounded-lg p-3 sm:p-4 transition-colors ${
                    siswa.guruWaliId 
                      ? 'border-green-200 bg-green-50 hover:border-green-300' 
                      : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base truncate">{siswa.namaLengkap}</h3>
                      <p className="text-xs sm:text-sm text-gray-600 truncate">{siswa.nip}</p>
                      <p className="text-xs text-gray-500 truncate mt-0.5">{siswa.email}</p>
                      {siswa.guruWaliId && (
                        <p className="text-xs sm:text-sm text-green-700 mt-2">
                          Wali: <span className="font-semibold">{siswa.guruWaliNama}</span>
                        </p>
                      )}
                      {!siswa.guruWaliId && (
                        <p className="text-xs sm:text-sm text-gray-500 mt-2 italic">No wali assigned</p>
                      )}
                    </div>
                    {siswa.guruWaliId && (
                      <Button
                        size="sm"
                        onClick={() => handleRemoveSiswa(siswa.id)}
                        variant="destructive"
                        className="text-xs sm:text-sm whitespace-nowrap w-full sm:w-auto"
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {showAssignModal && selectedGuru && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-4 sm:p-6 border-b">
              <h2 className="text-base sm:text-lg font-bold">Assign Siswa</h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1 truncate">
                {selectedGuru.namaLengkap}
              </p>
              <div className="flex gap-2 mt-3">
                <Button
                  size="sm"
                  onClick={selectAllUnassigned}
                  variant="outline"
                  className="text-xs"
                >
                  Select All Unassigned
                </Button>
                <Button
                  size="sm"
                  onClick={deselectAll}
                  variant="outline"
                  className="text-xs"
                >
                  Deselect All
                </Button>
              </div>
            </div>
            
            <div className="p-4 sm:p-6 overflow-y-auto flex-1">
              <div className="space-y-2">
                {siswaList.map(siswa => {
                  const isAssignedToOther = siswa.guruWaliId && siswa.guruWaliId !== selectedGuru.id
                  const isDisabled = !!isAssignedToOther
                  
                  return (
                    <label
                      key={siswa.id}
                      className={`flex items-start gap-3 p-3 border rounded ${
                        isDisabled 
                          ? 'bg-gray-100 cursor-not-allowed opacity-60' 
                          : 'hover:bg-gray-50 cursor-pointer'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedSiswaIds.includes(siswa.id)}
                        onChange={() => toggleSiswaSelection(siswa.id)}
                        disabled={isDisabled}
                        className="w-4 h-4 mt-0.5 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{siswa.namaLengkap}</p>
                        <p className="text-xs text-gray-600 truncate">{siswa.nip}</p>
                        <p className="text-xs text-gray-500 truncate">{siswa.email}</p>
                        {isAssignedToOther && (
                          <p className="text-xs text-red-600 mt-1">
                            Has wali: {siswa.guruWaliNama}
                          </p>
                        )}
                      </div>
                    </label>
                  )
                })}
              </div>
            </div>

            <div className="p-4 sm:p-6 border-t flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
              <p className="text-xs sm:text-sm text-gray-600">
                {selectedSiswaIds.length} selected
              </p>
              <div className="flex gap-2">
                <Button
                  onClick={() => setShowAssignModal(false)}
                  variant="outline"
                  className="flex-1 sm:flex-none text-sm"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAssignSiswa}
                  className="bg-blue-600 hover:bg-blue-700 flex-1 sm:flex-none text-sm"
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
