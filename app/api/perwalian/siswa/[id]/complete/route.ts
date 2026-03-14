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
    
    // Get query parameters for filtering
    const { searchParams } = new URL(request.url)
    const tahunAjaran = searchParams.get('tahunAjaran')
    const semester = searchParams.get('semester')

    // Check if user is wali kelas
    const guru = await prisma.users.findUnique({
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
    const siswa = await prisma.users.findUnique({
      where: { id: siswaId },
      select: { 
        id: true,
        email: true,
        guruWaliId: true,
        profile_mahasiswa: {
          select: {
            namaLengkap: true,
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

    // Build filter for presensi based on tahun ajaran and semester
    let presensiFilter: any = {
      siswaId,
      deletedAt: null,
    }

    if (tahunAjaran && semester) {
      // Find dwi_wulan that matches tahun ajaran and semester
      const dwiWulanList = await prisma.dwi_wulan.findMany({
        where: {
          semester_angkatan: {
            angkatan: {
              tahun: parseInt(tahunAjaran),
            },
            nama: {
              contains: semester,
            },
          },
        },
        select: {
          id: true,
          tanggalMulai: true,
          tanggalSelesai: true,
        },
      })

      if (dwiWulanList.length > 0) {
        // Filter presensi by date range of all matching dwi_wulan
        const minDate = new Date(Math.min(...dwiWulanList.map(dw => new Date(dw.tanggalMulai).getTime())))
        const maxDate = new Date(Math.max(...dwiWulanList.map(dw => new Date(dw.tanggalSelesai).getTime())))
        
        presensiFilter.tanggal = {
          gte: minDate,
          lte: maxDate,
        }
      }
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
          mata_kuliah: {
            select: { nama: true }
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      
      // Get presensi with mata kuliah
      prisma.presensi.findMany({
        where: presensiFilter,
        include: {
          mata_kuliah: {
            select: { nama: true }
          },
        },
        orderBy: {
          tanggal: 'desc',
        },
      }),
      
      // Get deskripsi capaian
      prisma.deskripsi_capaian.findMany({
        where: {
          siswaId,
        },
        include: {
          mata_kuliah: {
            select: { nama: true }
          },
        },
      }),
    ])

    // Format nilai
    const formattedNilai = nilaiData.map(n => ({
      mataKuliahNama: n.mata_kuliah.nama,
      jenisAsesmen: n.jenisAsesmen,
      nilai: n.nilai,
      keterangan: n.keterangan,
    }))

    // Format presensi
    const formattedPresensi = presensiData.map(p => ({
      mataKuliahNama: p.mata_kuliah.nama,
      tanggal: p.tanggal,
      status: p.status,
      keterangan: p.keterangan,
    }))

    // Format deskripsi
    const formattedDeskripsi = deskripsiData.map(d => ({
      mataKuliahNama: d.mata_kuliah.nama,
      deskripsi: d.deskripsi,
      catatan: d.catatan,
    }))

    return NextResponse.json({
      success: true,
      data: {
        siswa: {
          id: siswa.id,
          namaLengkap: siswa.profile_mahasiswa?.namaLengkap || '-',
          nip: siswa.profile_mahasiswa?.nim || '-',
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
