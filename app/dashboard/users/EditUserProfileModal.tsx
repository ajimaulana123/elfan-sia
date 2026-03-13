'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type Profile = {
  id: string
  nip: string | null
  nik: string | null
  namaLengkap: string | null
  gelarDepan: string | null
  gelarBelakang: string | null
  jabatan: string | null
  statusKepegawaian: string | null
  telepon: string | null
  alamat: string | null
  tempatLahir: string | null
  tanggalLahir: Date | null
  jenisKelamin: string | null
  fotoProfil: string | null
}

export default function EditUserProfileModal({
  userId,
  userEmail,
  onClose,
  onSuccess,
}: {
  userId: string
  userEmail: string
  onClose: () => void
  onSuccess: () => void
}) {
  const [loading, setLoading] = useState(false)
  const [fetchLoading, setFetchLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [profile, setProfile] = useState<Profile | null>(null)
  const [fotoProfilBase64, setFotoProfilBase64] = useState<string | null>(null)

  useEffect(() => {
    fetchUserProfile()
  }, [userId])

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) {
      setFotoProfilBase64(null)
      return
    }

    // Check file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setError('Ukuran file maksimal 2MB')
      e.target.value = ''
      setFotoProfilBase64(null)
      return
    }

    // Check file type
    if (!file.type.startsWith('image/')) {
      setError('File harus berupa gambar')
      e.target.value = ''
      setFotoProfilBase64(null)
      return
    }

    // Convert to base64
    const reader = new FileReader()
    reader.onloadend = () => {
      setFotoProfilBase64(reader.result as string)
      setError('')
    }
    reader.onerror = () => {
      setError('Gagal membaca file')
      setFotoProfilBase64(null)
    }
    reader.readAsDataURL(file)
  }

  const fetchUserProfile = async () => {
    setFetchLoading(true)
    try {
      const response = await fetch(`/api/users/${userId}/profile`)
      const result = await response.json()

      if (response.ok && result.success) {
        setProfile(result.profile)
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    } finally {
      setFetchLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    const formData = new FormData(e.currentTarget)
    const data = {
      userId,
      nik: formData.get('nik') || null,
      namaLengkap: formData.get('namaLengkap') || null,
      gelarDepan: formData.get('gelarDepan') || null,
      gelarBelakang: formData.get('gelarBelakang') || null,
      jabatan: formData.get('jabatan') || null,
      statusKepegawaian: formData.get('statusKepegawaian') || null,
      telepon: formData.get('telepon') || null,
      alamat: formData.get('alamat') || null,
      tempatLahir: formData.get('tempatLahir') || null,
      tanggalLahir: formData.get('tanggalLahir') || null,
      jenisKelamin: formData.get('jenisKelamin') || null,
      fotoProfil: fotoProfilBase64 || profile?.fotoProfil || null,
    }

    try {
      const response = await fetch('/api/users/profile/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setSuccess('Profile berhasil diupdate!')
        setTimeout(() => {
          onSuccess()
          onClose()
        }, 1500)
      } else {
        setError(result.message || 'Gagal update profile')
      }
    } catch (error) {
      console.error('Error:', error)
      setError('Terjadi kesalahan saat update profile.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Edit Profile User: {userEmail}</CardTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ✕
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {fetchLoading ? (
            <div className="text-center py-8">
              <p className="text-gray-500">Memuat data profile...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md">
                  {error}
                </div>
              )}
              {success && (
                <div className="bg-green-50 text-green-700 text-sm p-3 rounded-md">
                  {success}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  <Input value={userEmail} disabled />
                </div>

                {profile?.nip && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">NIP</label>
                    <Input value={profile.nip} disabled />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="nik" className="text-sm font-medium">
                    NIK
                  </label>
                  <Input
                    id="nik"
                    name="nik"
                    defaultValue={profile?.nik || ''}
                    placeholder="3201234567890123"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="namaLengkap" className="text-sm font-medium">
                    Nama Lengkap
                  </label>
                  <Input
                    id="namaLengkap"
                    name="namaLengkap"
                    defaultValue={profile?.namaLengkap || ''}
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="gelarDepan" className="text-sm font-medium">
                    Gelar Depan
                  </label>
                  <Input
                    id="gelarDepan"
                    name="gelarDepan"
                    defaultValue={profile?.gelarDepan || ''}
                    placeholder="Dr."
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="gelarBelakang" className="text-sm font-medium">
                    Gelar Belakang
                  </label>
                  <Input
                    id="gelarBelakang"
                    name="gelarBelakang"
                    defaultValue={profile?.gelarBelakang || ''}
                    placeholder="S.Kom., M.T."
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="jabatan" className="text-sm font-medium">
                    Jabatan
                  </label>
                  <Input
                    id="jabatan"
                    name="jabatan"
                    defaultValue={profile?.jabatan || ''}
                    placeholder="Manager"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="statusKepegawaian" className="text-sm font-medium">
                    Status Kepegawaian
                  </label>
                  <select
                    id="statusKepegawaian"
                    name="statusKepegawaian"
                    defaultValue={profile?.statusKepegawaian || ''}
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    <option value="">Pilih Status</option>
                    <option value="TETAP">Tetap</option>
                    <option value="TIDAK_TETAP">Tidak Tetap</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="telepon" className="text-sm font-medium">
                    Telepon
                  </label>
                  <Input
                    id="telepon"
                    name="telepon"
                    defaultValue={profile?.telepon || ''}
                    placeholder="08123456789"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="jenisKelamin" className="text-sm font-medium">
                    Jenis Kelamin
                  </label>
                  <select
                    id="jenisKelamin"
                    name="jenisKelamin"
                    defaultValue={profile?.jenisKelamin || ''}
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    <option value="">Pilih Jenis Kelamin</option>
                    <option value="LAKI_LAKI">Laki-laki</option>
                    <option value="PEREMPUAN">Perempuan</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="alamat" className="text-sm font-medium">
                  Alamat
                </label>
                <textarea
                  id="alamat"
                  name="alamat"
                  defaultValue={profile?.alamat || ''}
                  placeholder="Jl. Contoh No. 123"
                  className="w-full px-3 py-2 border rounded-md min-h-[80px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="tempatLahir" className="text-sm font-medium">
                    Tempat Lahir
                  </label>
                  <Input
                    id="tempatLahir"
                    name="tempatLahir"
                    defaultValue={profile?.tempatLahir || ''}
                    placeholder="Jakarta"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="tanggalLahir" className="text-sm font-medium">
                    Tanggal Lahir
                  </label>
                  <Input
                    id="tanggalLahir"
                    name="tanggalLahir"
                    type="date"
                    defaultValue={
                      profile?.tanggalLahir
                        ? new Date(profile.tanggalLahir).toISOString().split('T')[0]
                        : ''
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="fotoProfil" className="text-sm font-medium">
                  Foto Profil
                </label>
                
                <div className="flex items-start gap-4">
                  {/* Preview Area */}
                  <div className="flex-shrink-0">
                    {fotoProfilBase64 || profile?.fotoProfil ? (
                      <div className="relative">
                        <img
                          src={fotoProfilBase64 || profile?.fotoProfil || ''}
                          alt="Preview Foto Profil"
                          className="w-32 h-32 object-cover rounded-lg border-2 border-gray-300"
                        />
                        {fotoProfilBase64 && (
                          <div className="absolute -top-2 -right-2">
                            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                              Baru
                            </span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="w-32 h-32 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                        <div className="text-center">
                          <svg
                            className="mx-auto h-12 w-12 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                          </svg>
                          <p className="mt-1 text-xs text-gray-500">No Photo</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Upload Area */}
                  <div className="flex-1">
                    <Input
                      id="fotoProfil"
                      name="fotoProfil"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="cursor-pointer"
                    />
                    <p className="text-xs text-gray-500 mt-2">
                      Format: JPG, PNG, GIF (Max 2MB)
                    </p>
                    {fotoProfilBase64 && (
                      <button
                        type="button"
                        onClick={() => {
                          setFotoProfilBase64(null)
                          const input = document.getElementById('fotoProfil') as HTMLInputElement
                          if (input) input.value = ''
                        }}
                        className="text-xs text-red-600 hover:text-red-700 mt-2"
                      >
                        Remove new photo
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? 'Saving...' : 'Save Profile'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  disabled={loading}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export function EditUserProfileModalElegant({
  userId,
  userEmail,
  onClose,
  onSuccess,
}: {
  userId: string
  userEmail: string
  onClose: () => void
  onSuccess: () => void
}) {
  const [loading, setLoading] = useState(false)
  const [fetchLoading, setFetchLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [profile, setProfile] = useState<Profile | null>(null)
  const [fotoProfilBase64, setFotoProfilBase64] = useState<string | null>(null)

  useEffect(() => {
    fetchUserProfile()
  }, [userId])

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) {
      setFotoProfilBase64(null)
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setError('Ukuran file maksimal 2MB')
      e.target.value = ''
      setFotoProfilBase64(null)
      return
    }

    if (!file.type.startsWith('image/')) {
      setError('File harus berupa gambar')
      e.target.value = ''
      setFotoProfilBase64(null)
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      setFotoProfilBase64(reader.result as string)
      setError('')
    }
    reader.onerror = () => {
      setError('Gagal membaca file')
      setFotoProfilBase64(null)
    }
    reader.readAsDataURL(file)
  }

  const fetchUserProfile = async () => {
    setFetchLoading(true)
    try {
      const response = await fetch(`/api/users/${userId}/profile`)
      const result = await response.json()

      if (response.ok && result.success) {
        setProfile(result.profile)
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    } finally {
      setFetchLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    const formData = new FormData(e.currentTarget)
    const data = {
      userId,
      nik: formData.get('nik') || null,
      namaLengkap: formData.get('namaLengkap') || null,
      gelarDepan: formData.get('gelarDepan') || null,
      gelarBelakang: formData.get('gelarBelakang') || null,
      jabatan: formData.get('jabatan') || null,
      statusKepegawaian: formData.get('statusKepegawaian') || null,
      telepon: formData.get('telepon') || null,
      alamat: formData.get('alamat') || null,
      tempatLahir: formData.get('tempatLahir') || null,
      tanggalLahir: formData.get('tanggalLahir') || null,
      jenisKelamin: formData.get('jenisKelamin') || null,
      fotoProfil: fotoProfilBase64 || profile?.fotoProfil || null,
    }

    try {
      const response = await fetch('/api/users/profile/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setSuccess('Profile berhasil diupdate!')
        setTimeout(() => {
          onSuccess()
          onClose()
        }, 1500)
      } else {
        setError(result.message || 'Gagal update profile')
      }
    } catch (error) {
      console.error('Error:', error)
      setError('Terjadi kesalahan saat update profile.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-black/40 via-black/50 to-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl">
        <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 px-8 py-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Edit Profile User</h2>
            <p className="text-blue-100 text-sm mt-1">{userEmail}</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-all duration-200 hover:scale-110"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="bg-white p-8">
          {fetchLoading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-gray-600 font-medium">Memuat data profile...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Alert Messages */}
              {error && (
                <div className="bg-gradient-to-r from-red-50 to-red-100 border-l-4 border-red-500 p-4 rounded-lg flex items-start gap-3">
                  <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              )}
              {success && (
                <div className="bg-gradient-to-r from-green-50 to-green-100 border-l-4 border-green-500 p-4 rounded-lg flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-green-700 font-medium">{success}</p>
                </div>
              )}

              {/* Section 1: Basic Information */}
              <div className="border-b border-gray-200 pb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <div className="w-1 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 rounded"></div>
                  Informasi Dasar
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 block">Email</label>
                    <input
                      type="email"
                      value={userEmail}
                      disabled
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-600 font-medium cursor-not-allowed"
                    />
                  </div>

                  {profile?.nip && (
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700 block">NIP</label>
                      <input
                        type="text"
                        value={profile.nip}
                        disabled
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-600 font-medium cursor-not-allowed"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <label htmlFor="nik" className="text-sm font-semibold text-gray-700 block">
                      NIK
                    </label>
                    <input
                      id="nik"
                      name="nik"
                      type="text"
                      defaultValue={profile?.nik || ''}
                      placeholder="3201234567890123"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="namaLengkap" className="text-sm font-semibold text-gray-700 block">
                      Nama Lengkap
                    </label>
                    <input
                      id="namaLengkap"
                      name="namaLengkap"
                      type="text"
                      defaultValue={profile?.namaLengkap || ''}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Academic Information */}
              <div className="border-b border-gray-200 pb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <div className="w-1 h-6 bg-gradient-to-b from-purple-600 to-pink-600 rounded"></div>
                  Informasi Akademik
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="gelarDepan" className="text-sm font-semibold text-gray-700 block">
                      Gelar Depan
                    </label>
                    <input
                      id="gelarDepan"
                      name="gelarDepan"
                      type="text"
                      defaultValue={profile?.gelarDepan || ''}
                      placeholder="Dr."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="gelarBelakang" className="text-sm font-semibold text-gray-700 block">
                      Gelar Belakang
                    </label>
                    <input
                      id="gelarBelakang"
                      name="gelarBelakang"
                      type="text"
                      defaultValue={profile?.gelarBelakang || ''}
                      placeholder="S.Kom., M.T."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="jabatan" className="text-sm font-semibold text-gray-700 block">
                      Jabatan
                    </label>
                    <input
                      id="jabatan"
                      name="jabatan"
                      type="text"
                      defaultValue={profile?.jabatan || ''}
                      placeholder="Manager"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="statusKepegawaian" className="text-sm font-semibold text-gray-700 block">
                      Status Kepegawaian
                    </label>
                    <select
                      id="statusKepegawaian"
                      name="statusKepegawaian"
                      defaultValue={profile?.statusKepegawaian || ''}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white"
                    >
                      <option value="">Pilih Status</option>
                      <option value="TETAP">Tetap</option>
                      <option value="TIDAK_TETAP">Tidak Tetap</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 3: Personal Information */}
              <div className="border-b border-gray-200 pb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <div className="w-1 h-6 bg-gradient-to-b from-green-600 to-emerald-600 rounded"></div>
                  Informasi Pribadi
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="telepon" className="text-sm font-semibold text-gray-700 block">
                      Telepon
                    </label>
                    <input
                      id="telepon"
                      name="telepon"
                      type="tel"
                      defaultValue={profile?.telepon || ''}
                      placeholder="08123456789"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="jenisKelamin" className="text-sm font-semibold text-gray-700 block">
                      Jenis Kelamin
                    </label>
                    <select
                      id="jenisKelamin"
                      name="jenisKelamin"
                      defaultValue={profile?.jenisKelamin || ''}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white"
                    >
                      <option value="">Pilih Jenis Kelamin</option>
                      <option value="LAKI_LAKI">Laki-laki</option>
                      <option value="PEREMPUAN">Perempuan</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="tempatLahir" className="text-sm font-semibold text-gray-700 block">
                      Tempat Lahir
                    </label>
                    <input
                      id="tempatLahir"
                      name="tempatLahir"
                      type="text"
                      defaultValue={profile?.tempatLahir || ''}
                      placeholder="Jakarta"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="tanggalLahir" className="text-sm font-semibold text-gray-700 block">
                      Tanggal Lahir
                    </label>
                    <input
                      id="tanggalLahir"
                      name="tanggalLahir"
                      type="date"
                      defaultValue={
                        profile?.tanggalLahir
                          ? new Date(profile.tanggalLahir).toISOString().split('T')[0]
                          : ''
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="space-y-2 mt-6">
                  <label htmlFor="alamat" className="text-sm font-semibold text-gray-700 block">
                    Alamat
                  </label>
                  <textarea
                    id="alamat"
                    name="alamat"
                    defaultValue={profile?.alamat || ''}
                    placeholder="Jl. Contoh No. 123"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 resize-none"
                  />
                </div>
              </div>

              {/* Section 4: Photo Profile */}
              <div className="pb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <div className="w-1 h-6 bg-gradient-to-b from-orange-600 to-red-600 rounded"></div>
                  Foto Profil
                </h3>
                
                <div className="flex items-start gap-8">
                  {/* Preview Area */}
                  <div className="flex-shrink-0">
                    {fotoProfilBase64 || profile?.fotoProfil ? (
                      <div className="relative group">
                        <img
                          src={fotoProfilBase64 || profile?.fotoProfil || ''}
                          alt="Preview Foto Profil"
                          className="w-40 h-40 object-cover rounded-2xl border-4 border-gradient-to-br from-blue-400 to-indigo-600 shadow-lg group-hover:shadow-xl transition-shadow duration-200"
                        />
                        {fotoProfilBase64 && (
                          <div className="absolute -top-3 -right-3">
                            <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                              ✓ Baru
                            </span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="w-40 h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl border-4 border-dashed border-gray-300 flex items-center justify-center group hover:border-blue-400 hover:bg-blue-50 transition-all duration-200">
                        <div className="text-center">
                          <svg
                            className="mx-auto h-16 w-16 text-gray-400 group-hover:text-blue-400 transition-colors duration-200"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                          </svg>
                          <p className="mt-2 text-sm font-medium text-gray-600">Tidak Ada Foto</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Upload Area */}
                  <div className="flex-1">
                    <label htmlFor="fotoProfil" className="block">
                      <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 group">
                        <input
                          id="fotoProfil"
                          name="fotoProfil"
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                        <svg className="mx-auto h-12 w-12 text-gray-400 group-hover:text-blue-500 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <p className="mt-3 text-sm font-semibold text-gray-700">
                          Klik untuk upload atau drag & drop
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          JPG, PNG, GIF (Max 2MB)
                        </p>
                      </div>
                    </label>
                    
                    {fotoProfilBase64 && (
                      <button
                        type="button"
                        onClick={() => {
                          setFotoProfilBase64(null)
                          const input = document.getElementById('fotoProfil') as HTMLInputElement
                          if (input) input.value = ''
                        }}
                        className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors duration-200 font-medium text-sm"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        Hapus Foto Baru
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-8 border-t border-gray-200">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Menyimpan...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Simpan Profile
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  disabled={loading}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 disabled:bg-gray-100 text-gray-700 font-bold py-3 px-6 rounded-lg transition-all duration-200 disabled:cursor-not-allowed"
                >
                  Batal
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
