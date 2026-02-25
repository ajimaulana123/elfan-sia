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
                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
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
                        Hapus foto baru
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? 'Menyimpan...' : 'Simpan Profile'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  disabled={loading}
                  className="flex-1"
                >
                  Batal
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
