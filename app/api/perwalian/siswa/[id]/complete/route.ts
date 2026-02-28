import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await verifySession()
    
    if (!session || session.role !== 'GURU') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { id: siswaId } = await params

    // Check if user is wali kelas
    const guru = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { isWaliKelas: true },
    })

    if (!guru?.isWaliKelas) {
      return NextResponse.json(
        { success: false, message: 'Anda bukan wali kelas' },
        { status: 403 }
      )
    }

    // Check siswa authorization
    const siswa = await prisma.user.findUnique({
      where: { id: siswaId },
      select: { 
        id: true,
        email: true,
        guruWaliId: true,
        profile: {
          select: {
            namaLengkap: true,
            nip: true,
            nim: true,
          }
        }
      },
    })

    if (!siswa || siswa.guruWaliId !== session.userId) {
      return NextResponse.json(
        { success: false, message: 'Siswa bukan perwalian Anda' },
        { status: 403 }
      )
    }

    // Fetch all data in parallel
    const [nilaiData, presensiData, deskripsiData] = await Promise.all([
      // Get nilai with mata kuliah
      prisma.nilai.findMany({
        where: {
          siswaId,
          deletedAt: null,
        },
        include: {
          mataKuliah: {
            select: { nama: true }
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      
      // Get presensi with mata kuliah
      prisma.presensi.findMany({
        where: {
          siswaId,
          deletedAt: null,
        },
        include: {
          mataKuliah: {
            select: { nama: true }
          },
        },
        orderBy: {
          tanggal: 'desc',
        },
      }),
      
      // Get deskripsi capaian
      prisma.deskripsiCapaian.findMany({
        where: {
          siswaId,
        },
        include: {
          mataKuliah: {
            select: { nama: true }
          },
        },
      }),
    ])

    // Format nilai
    const formattedNilai = nilaiData.map(n => ({
      mataKuliahNama: n.mataKuliah.nama,
      jenisAsesmen: n.jenisAsesmen,
      nilai: n.nilai,
      keterangan: n.keterangan,
    }))

    // Format presensi
    const formattedPresensi = presensiData.map(p => ({
      mataKuliahNama: p.mataKuliah.nama,
      tanggal: p.tanggal,
      status: p.status,
      keterangan: p.keterangan,
    }))

    // Format deskripsi
    const formattedDeskripsi = deskripsiData.map(d => ({
      mataKuliahNama: d.mataKuliah.nama,
      deskripsi: d.deskripsi,
      catatan: d.catatan,
    }))

    return NextResponse.json({
      success: true,
      data: {
        siswa: {
          id: siswa.id,
          namaLengkap: siswa.profile?.namaLengkap || '-',
          nip: siswa.profile?.nim || siswa.profile?.nip || '-',
          email: siswa.email,
        },
        nilai: formattedNilai,
        presensi: formattedPresensi,
        deskripsi: formattedDeskripsi,
      },
    })
  } catch (error) {
    console.error('Get complete siswa data error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
