import { NextResponse } from 'next/server'
import { randomUUID } from 'crypto'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const session = await verifySession()

    if (!session || session.role !== 'GURU') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { siswaId, mataKuliahId, tanggal, status, keterangan } = body

    if (!siswaId || !mataKuliahId || !tanggal || !status) {
      return NextResponse.json(
        { error: 'Siswa, mata kuliah, tanggal, dan status wajib diisi' },
        { status: 400 }
      )
    }

    // Validasi tanggal
    const tanggalDate = new Date(tanggal)
    if (isNaN(tanggalDate.getTime())) {
      return NextResponse.json(
        { error: 'Format tanggal tidak valid' },
        { status: 400 }
      )
    }

    // Validasi status
    const validStatus = ['HADIR', 'SAKIT', 'IZIN', 'ALFA']
    if (!validStatus.includes(status)) {
      return NextResponse.json(
        { error: 'Status tidak valid' },
        { status: 400 }
      )
    }

    // Validasi siswa exists dan role MAHASISWA
    const siswa = await prisma.users.findUnique({
      where: { id: siswaId },
    })

    if (!siswa || siswa.role !== 'MAHASISWA') {
      return NextResponse.json(
        { error: 'Siswa tidak ditemukan' },
        { status: 404 }
      )
    }

    // Validasi mata kuliah exists
    const mataKuliah = await prisma.mata_kuliah.findUnique({
      where: { id: mataKuliahId },
    })

    if (!mataKuliah) {
      return NextResponse.json(
        { error: 'Mata kuliah tidak ditemukan' },
        { status: 404 }
      )
    }

    // Cek apakah sudah ada presensi untuk siswa ini di tanggal yang sama
    const existingPresensi = await prisma.presensi.findFirst({
      where: {
        siswaId,
        mataKuliahId,
        tanggal: tanggalDate,
        deletedAt: null,
      },
    })

    if (existingPresensi) {
      return NextResponse.json(
        { error: 'Presensi untuk siswa ini di tanggal ini sudah ada' },
        { status: 400 }
      )
    }

    const presensiData = await prisma.presensi.create({
      data: {
        id: randomUUID(),
        siswaId,
        guruId: session.userId,
        mataKuliahId,
        tanggal: tanggalDate,
        status,
        keterangan: keterangan || null,
        updatedAt: new Date(),
      },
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
      id: presensiData.id,
      tanggal: presensiData.tanggal,
      status: presensiData.status,
      keterangan: presensiData.keterangan,
      createdAt: presensiData.createdAt,
      updatedAt: presensiData.updatedAt,
      siswa: {
        id: presensiData.users_presensi_siswaIdTousers.id,
        email: presensiData.users_presensi_siswaIdTousers.email,
        role: presensiData.users_presensi_siswaIdTousers.role,
        profileMahasiswa: presensiData.users_presensi_siswaIdTousers.profile_mahasiswa,
        profile: presensiData.users_presensi_siswaIdTousers.profile_mahasiswa ? {
          namaLengkap: presensiData.users_presensi_siswaIdTousers.profile_mahasiswa.namaLengkap,
          nim: presensiData.users_presensi_siswaIdTousers.profile_mahasiswa.nim,
          nip: null,
        } : null,
      },
      mataKuliah: presensiData.mata_kuliah,
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error) {
    console.error('Error creating presensi:', error)
    return NextResponse.json(
      { error: 'Failed to create presensi' },
      { status: 500 }
    )
  }
}
