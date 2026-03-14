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
    const { id, status, keterangan } = body

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 })
    }

    // Cek apakah presensi ini milik guru yang login
    const existingPresensi = await prisma.presensi.findUnique({
      where: { id },
    })

    if (!existingPresensi) {
      return NextResponse.json(
        { error: 'Presensi tidak ditemukan' },
        { status: 404 }
      )
    }

    if (existingPresensi.guruId !== session.userId) {
      return NextResponse.json(
        { error: 'Anda tidak memiliki akses untuk mengubah presensi ini' },
        { status: 403 }
      )
    }

    // Validasi status jika diubah
    if (status) {
      const validStatus = ['HADIR', 'SAKIT', 'IZIN', 'ALFA']
      if (!validStatus.includes(status)) {
        return NextResponse.json(
          { error: 'Status tidak valid' },
          { status: 400 }
        )
      }
    }

    const updateData: any = {}
    if (status) updateData.status = status
    if (keterangan !== undefined) updateData.keterangan = keterangan || null
    updateData.updatedAt = new Date()

    const updatedPresensi = await prisma.presensi.update({
      where: { id },
      data: updateData,
      include: {
        users_presensi_siswaIdTousers: {
          include: {
            profile_mahasiswa: true,
          },
        },
        mata_kuliah: true,
      },
    })

    // Map to expected structure
    const response = {
      id: updatedPresensi.id,
      tanggal: updatedPresensi.tanggal,
      status: updatedPresensi.status,
      keterangan: updatedPresensi.keterangan,
      createdAt: updatedPresensi.createdAt,
      updatedAt: updatedPresensi.updatedAt,
      siswa: {
        id: updatedPresensi.users_presensi_siswaIdTousers.id,
        email: updatedPresensi.users_presensi_siswaIdTousers.email,
        role: updatedPresensi.users_presensi_siswaIdTousers.role,
        profileMahasiswa: updatedPresensi.users_presensi_siswaIdTousers.profile_mahasiswa,
        profile: updatedPresensi.users_presensi_siswaIdTousers.profile_mahasiswa ? {
          namaLengkap: updatedPresensi.users_presensi_siswaIdTousers.profile_mahasiswa.namaLengkap,
          nim: updatedPresensi.users_presensi_siswaIdTousers.profile_mahasiswa.nim,
          nip: null,
        } : null,
      },
      mataKuliah: updatedPresensi.mata_kuliah,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error updating presensi:', error)
    return NextResponse.json(
      { error: 'Failed to update presensi' },
      { status: 500 }
    )
  }
}
