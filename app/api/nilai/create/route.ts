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
    const { siswaId, mataKuliahId, jenisAsesmen, nilai, keterangan } = body

    if (!siswaId || !mataKuliahId || !jenisAsesmen || nilai === undefined) {
      return NextResponse.json(
        { error: 'Siswa, mata kuliah, jenis asesmen, dan nilai wajib diisi' },
        { status: 400 }
      )
    }

    // Validasi nilai
    if (typeof nilai !== 'number' || nilai < 0 || nilai > 100) {
      return NextResponse.json(
        { error: 'Nilai harus berupa angka antara 0-100' },
        { status: 400 }
      )
    }

    // Validasi jenis asesmen
    const validJenisAsesmen = ['FORMATIF', 'KOMPETENSI', 'PORTOFOLIO']
    if (!validJenisAsesmen.includes(jenisAsesmen)) {
      return NextResponse.json(
        { error: 'Jenis asesmen tidak valid' },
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

    const nilaiData = await prisma.nilai.create({
      data: {
        id: randomUUID(),
        siswaId,
        guruId: session.userId,
        mataKuliahId,
        jenisAsesmen,
        nilai: parseFloat(nilai.toString()),
        keterangan: keterangan || null,
        updatedAt: new Date(),
      },
      include: {
        users_nilai_siswaIdTousers: {
          include: {
            profile_mahasiswa: true,
          },
        },
        mata_kuliah: true,
      },
    })

    return NextResponse.json(nilaiData, { status: 201 })
  } catch (error) {
    console.error('Error creating nilai:', error)
    return NextResponse.json(
      { error: 'Failed to create nilai' },
      { status: 500 }
    )
  }
}
