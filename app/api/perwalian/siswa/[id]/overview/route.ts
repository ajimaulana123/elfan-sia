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
    const guru = await prisma.users.findUnique({
      where: { id: session.userId },
    })

    if (!guru?.isWaliKelas) {
      return NextResponse.json(
        { success: false, message: 'Anda bukan wali kelas' },
        { status: 403 }
      )
    }

    // Get siswa detail
    const siswa = await prisma.users.findUnique({
      where: { id: siswaId },
      include: {
        profile_mahasiswa: true,
      },
    })

    if (!siswa || siswa.guruWaliId !== session.userId) {
      return NextResponse.json(
        { success: false, message: 'Siswa bukan perwalian Anda' },
        { status: 403 }
      )
    }

    // Get nilai
    const nilaiData = await prisma.nilai.findMany({
      where: {
        siswaId,
        deletedAt: null,
      },
    })

    // Get presensi
    const presensiData = await prisma.presensi.findMany({
      where: {
        siswaId,
        deletedAt: null,
      },
    })

    // Get catatan
    const catatanData = await prisma.catatan_wali_kelas.findMany({
      where: {
        siswaId,
        guruWaliId: session.userId,
        deletedAt: null,
      },
    })

    // Calculate overview
    const totalNilai = nilaiData.reduce((sum, n) => sum + n.nilai, 0)
    const avgNilai = nilaiData.length > 0 ? totalNilai / nilaiData.length : null

    const totalPresensi = presensiData.length
    const hadir = presensiData.filter(p => p.status === 'HADIR').length
    const persenKehadiran = totalPresensi > 0 ? (hadir / totalPresensi) * 100 : null

    return NextResponse.json({
      success: true,
      data: {
        siswa: {
          id: siswa.id,
          email: siswa.email,
          nip: siswa.profile_mahasiswa?.nik || '-',
          namaLengkap: siswa.profile_mahasiswa?.namaLengkap || '-',
          jenisKelamin: siswa.profile_mahasiswa?.jenisKelamin || null,
          tempatLahir: siswa.profile_mahasiswa?.tempatLahir || null,
          tanggalLahir: siswa.profile_mahasiswa?.tanggalLahir || null,
          alamat: siswa.profile_mahasiswa?.alamat || null,
          telepon: siswa.profile_mahasiswa?.telepon || null,
        },
        overview: {
          avgNilai: avgNilai ? Math.round(avgNilai * 100) / 100 : null,
          persenKehadiran: persenKehadiran ? Math.round(persenKehadiran) : null,
          totalNilai: nilaiData.length,
          totalPresensi: totalPresensi,
          totalCatatan: catatanData.length,
        },
      },
    })
  } catch (error) {
    console.error('Get siswa overview error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
