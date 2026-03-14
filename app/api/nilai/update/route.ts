import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function PUT(request: Request) {
  try {
    const session = await verifySession()

    if (!session || session.role !== 'GURU') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { id, siswaId, mataKuliahId, jenisAsesmen, nilai, keterangan } = body

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 })
    }

    // Cek apakah nilai ini milik guru yang login
    const existingNilai = await prisma.nilai.findUnique({
      where: { id },
    })

    if (!existingNilai) {
      return NextResponse.json(
        { error: 'Nilai tidak ditemukan' },
        { status: 404 }
      )
    }

    if (existingNilai.guruId !== session.userId) {
      return NextResponse.json(
        { error: 'Anda tidak memiliki akses untuk mengubah nilai ini' },
        { status: 403 }
      )
    }

    // Validasi nilai jika diubah
    if (nilai !== undefined) {
      if (typeof nilai !== 'number' || nilai < 0 || nilai > 100) {
        return NextResponse.json(
          { error: 'Nilai harus berupa angka antara 0-100' },
          { status: 400 }
        )
      }
    }

    // Validasi jenis asesmen jika diubah
    if (jenisAsesmen) {
      const validJenisAsesmen = ['FORMATIF', 'KOMPETENSI', 'PORTOFOLIO']
      if (!validJenisAsesmen.includes(jenisAsesmen)) {
        return NextResponse.json(
          { error: 'Jenis asesmen tidak valid' },
          { status: 400 }
        )
      }
    }

    const updateData: any = {}
    if (siswaId) updateData.siswaId = siswaId
    if (mataKuliahId) updateData.mataKuliahId = mataKuliahId
    if (jenisAsesmen) updateData.jenisAsesmen = jenisAsesmen
    if (nilai !== undefined) updateData.nilai = parseFloat(nilai.toString())
    if (keterangan !== undefined) updateData.keterangan = keterangan || null
    updateData.updatedAt = new Date()

    const updatedNilai = await prisma.nilai.update({
      where: { id },
      data: updateData,
      include: {
        users_nilai_siswaIdTousers: {
          include: {
            profile_mahasiswa: true,
          },
        },
        mata_kuliah: true,
      },
    })

    // Map to expected structure
    const response = {
      id: updatedNilai.id,
      jenisAsesmen: updatedNilai.jenisAsesmen,
      nilai: updatedNilai.nilai,
      keterangan: updatedNilai.keterangan,
      createdAt: updatedNilai.createdAt,
      updatedAt: updatedNilai.updatedAt,
      siswa: {
        id: updatedNilai.users_nilai_siswaIdTousers.id,
        email: updatedNilai.users_nilai_siswaIdTousers.email,
        role: updatedNilai.users_nilai_siswaIdTousers.role,
        profileMahasiswa: updatedNilai.users_nilai_siswaIdTousers.profile_mahasiswa,
        profile: updatedNilai.users_nilai_siswaIdTousers.profile_mahasiswa ? {
          namaLengkap: updatedNilai.users_nilai_siswaIdTousers.profile_mahasiswa.namaLengkap,
          nim: updatedNilai.users_nilai_siswaIdTousers.profile_mahasiswa.nim,
          nip: null,
        } : null,
      },
      mataKuliah: updatedNilai.mata_kuliah,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error updating nilai:', error)
    return NextResponse.json(
      { error: 'Failed to update nilai' },
      { status: 500 }
    )
  }
}
