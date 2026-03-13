'use client'

import { useState, useEffect } from 'react'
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
        
        const guruRes = await fetch('/api/manajemen-perwalian/guru')
        const guruData = await guruRes.json()
        
        if (guruData.success) {
          setGuruList(guruData.data)
        }
        
        setTimeout(() => setSuccess(''), 3000)
      } else {
        setError(result.message)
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
        const siswaRes = await fetch('/api/manajemen-perwalian/siswa')
        const siswaData = await siswaRes.json()
        if (siswaData.success) setSiswaList(siswaData.data)
      }
    } catch (error) {
      setError('Failed to remove')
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
      <div className="backdrop-blur-sm bg-white/90 rounded-xl shadow-lg border border-white/20 p-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-700">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {success && (
        <div className="backdrop-blur-sm bg-green-50/90 border border-green-200 text-green-800 px-6 py-4 rounded-xl text-sm shadow-lg flex items-center gap-3 animate-slideDown">
          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {success}
        </div>
      )}
      {error && (
        <div className="backdrop-blur-sm bg-red-50/90 border border-red-200 text-red-800 px-6 py-4 rounded-xl text-sm shadow-lg flex items-center gap-3 animate-slideDown">
          <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      )}

      <div className="backdrop-blur-sm bg-white/90 rounded-xl shadow-lg border border-white/20 overflow-hidden">
        <div className="flex gap-2 p-2 bg-gradient-to-r from-blue-50 to-purple-50">
          <button
            onClick={() => setActiveTab('guru')}
            className={`flex-1 px-6 py-3 font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
              activeTab === 'guru'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg transform scale-105'
                : 'text-gray-700 hover:bg-white/50'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Dosen Wali ({guruList.filter(g => g.isWaliKelas).length})
          </button>
          <button
            onClick={() => setActiveTab('siswa')}
            className={`flex-1 px-6 py-3 font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
              activeTab === 'siswa'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg transform scale-105'
                : 'text-gray-700 hover:bg-white/50'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Siswa Perwalian ({siswaList.filter(s => s.guruWaliId).length})
          </button>
        </div>

        {activeTab === 'guru' && (
        <div className="p-6">
          <div className="space-y-4">
            {guruList.map(guru => (
              <div
                key={guru.id}
                className="backdrop-blur-sm bg-white rounded-xl border-2 border-gray-200 p-5 hover:border-blue-300 hover:shadow-lg transition-all transform hover:-translate-y-1"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
                          {guru.namaLengkap.charAt(0)}
                        </div>
                        <h3 className="font-bold text-gray-900 text-base sm:text-lg">{guru.namaLengkap}</h3>
                      </div>
                      {guru.isWaliKelas && (
                        <span className="text-xs px-3 py-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full font-semibold shadow-sm flex items-center gap-1">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Wali Kelas
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 flex items-center gap-2 mb-1">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {guru.email}
                    </p>
                    {guru.isWaliKelas && (
                      <p className="text-sm text-gray-700 mt-3 flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg w-fit">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        <span className="font-semibold text-blue-700">{guru.jumlahSiswa}</span> Students
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {guru.isWaliKelas ? (
                      <>
                        <Button
                          size="sm"
                          onClick={() => handleOpenAssignModal(guru)}
                          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md hover:shadow-lg transition-all text-xs sm:text-sm flex-1 sm:flex-none"
                        >
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          Assign Siswa
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleToggleWaliKelas(guru.id, guru.isWaliKelas)}
                          variant="destructive"
                          className="shadow-md hover:shadow-lg transition-all text-xs sm:text-sm flex-1 sm:flex-none"
                        >
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                          Remove
                        </Button>
                      </>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => handleToggleWaliKelas(guru.id, guru.isWaliKelas)}
                        className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-md hover:shadow-lg transition-all text-xs sm:text-sm w-full sm:w-auto"
                      >
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Set as Dosen Wali
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'siswa' && (
        <div className="p-6">
          <div className="mb-6 backdrop-blur-sm bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <div>
                  <p className="text-sm font-semibold text-gray-700">Assignment Progress</p>
                  <p className="text-xs text-gray-600">
                    {siswaList.filter(s => s.guruWaliId).length} of {siswaList.length} students have wali
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-600">
                  {Math.round((siswaList.filter(s => s.guruWaliId).length / siswaList.length) * 100)}%
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            {siswaList.map(siswa => (
              <div
                key={siswa.id}
                className={`backdrop-blur-sm rounded-xl border-2 p-5 transition-all transform hover:-translate-y-1 hover:shadow-lg ${
                  siswa.guruWaliId 
                    ? 'bg-green-50/50 border-green-300 hover:border-green-400' 
                    : 'bg-gray-50/50 border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-md ${
                        siswa.guruWaliId 
                          ? 'bg-gradient-to-br from-green-500 to-emerald-600' 
                          : 'bg-gradient-to-br from-gray-400 to-gray-600'
                      }`}>
                        {siswa.namaLengkap.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-base sm:text-lg">{siswa.namaLengkap}</h3>
                        <p className="text-xs text-gray-600 font-mono">{siswa.nip}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 flex items-center gap-2 mb-2">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {siswa.email}
                    </p>
                    {siswa.guruWaliId ? (
                      <div className="flex items-center gap-2 bg-green-100 px-3 py-2 rounded-lg w-fit mt-2">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span className="text-sm text-green-700">
                          Wali: <span className="font-semibold">{siswa.guruWaliNama}</span>
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg w-fit mt-2">
                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm text-gray-600 italic">No wali assigned</span>
                      </div>
                    )}
                  </div>
                  {siswa.guruWaliId && (
                    <Button
                      size="sm"
                      onClick={() => handleRemoveSiswa(siswa.id)}
                      variant="destructive"
                      className="shadow-md hover:shadow-lg transition-all text-xs sm:text-sm whitespace-nowrap w-full sm:w-auto"
                    >
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      Remove
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      </div>

      {showAssignModal && selectedGuru && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-slideUp">
            <div className="p-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Assign Siswa
                </h2>
                <button
                  onClick={() => setShowAssignModal(false)}
                  className="text-white hover:bg-white/20 rounded-lg p-1 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p className="text-sm text-blue-100 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {selectedGuru.namaLengkap}
              </p>
              <div className="flex gap-2 mt-4">
                <Button
                  size="sm"
                  onClick={selectAllUnassigned}
                  className="bg-white/20 hover:bg-white/30 text-white border-0 text-xs"
                >
                  Select All Unassigned
                </Button>
                <Button
                  size="sm"
                  onClick={deselectAll}
                  className="bg-white/20 hover:bg-white/30 text-white border-0 text-xs"
                >
                  Deselect All
                </Button>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 bg-gray-50">
              <div className="space-y-3">
                {siswaList.map(siswa => {
                  const isAssignedToOther = siswa.guruWaliId && siswa.guruWaliId !== selectedGuru.id
                  const isDisabled = !!isAssignedToOther
                  
                  return (
                    <label
                      key={siswa.id}
                      className={`flex items-start gap-3 p-4 border-2 rounded-xl transition-all ${
                        isDisabled 
                          ? 'bg-gray-100 cursor-not-allowed opacity-60 border-gray-200' 
                          : selectedSiswaIds.includes(siswa.id)
                          ? 'bg-blue-50 border-blue-400 cursor-pointer shadow-md'
                          : 'bg-white border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 cursor-pointer'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedSiswaIds.includes(siswa.id)}
                        onChange={() => toggleSiswaSelection(siswa.id)}
                        disabled={isDisabled}
                        className="w-5 h-5 mt-0.5 flex-shrink-0 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                            isDisabled ? 'bg-gray-400' : 'bg-gradient-to-br from-blue-500 to-indigo-600'
                          }`}>
                            {siswa.namaLengkap.charAt(0)}
                          </div>
                          <p className="font-semibold text-sm text-gray-900">{siswa.namaLengkap}</p>
                        </div>
                        <p className="text-xs text-gray-600 font-mono ml-10">{siswa.nip}</p>
                        <p className="text-xs text-gray-500 ml-10">{siswa.email}</p>
                        {isAssignedToOther && (
                          <p className="text-xs text-red-600 mt-2 ml-10 flex items-center gap-1 bg-red-50 px-2 py-1 rounded w-fit">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                            Has wali: {siswa.guruWaliNama}
                          </p>
                        )}
                      </div>
                    </label>
                  )
                })}
              </div>
            </div>

            <div className="p-6 border-t bg-white flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
              <p className="text-sm text-gray-700 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-semibold text-blue-600">{selectedSiswaIds.length}</span> selected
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
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md hover:shadow-lg transition-all flex-1 sm:flex-none text-sm"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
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
