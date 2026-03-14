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
    
    // Get query parameters
    const { searchParams } = new URL(request.url)
    const tahunAjaran = searchParams.get('tahunAjaran')
    const semester = searchParams.get('semester')

    if (!tahunAjaran || !semester) {
      return NextResponse.json(
        { success: false, message: 'tahunAjaran dan semester harus diisi' },
        { status: 400 }
      )
    }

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
        guruWaliId: true,
      },
    })

    if (!siswa || siswa.guruWaliId !== session.userId) {
      return NextResponse.json(
        { success: false, message: 'Siswa bukan perwalian Anda' },
        { status: 403 }
      )
    }

    // Get dwi_wulan ID from semester name
    const dwiWulan = await prisma.dwi_wulan.findFirst({
      where: {
        nama: semester,
      },
      select: {
        id: true,
      },
    })

    if (!dwiWulan) {
      return NextResponse.json(
        { success: false, message: 'Semester tidak ditemukan' },
        { status: 404 }
      )
    }

    // Get all mata kuliah with nilai, presensi, and deskripsi for this student in this dwi_wulan
    const mataKuliahData = await prisma.mata_kuliah.findMany({
      where: {
        presensi: {
          some: {
            siswaId,
            dwiWulanId: dwiWulan.id,
            deletedAt: null,
          },
        },
      },
      select: {
        id: true,
        nama: true,
        nilai: {
          where: {
            siswaId,
            dwiWulanId: dwiWulan.id,
            deletedAt: null,
          },
          select: {
            jenisAsesmen: true,
            nilai: true,
          },
        },
        presensi: {
          where: {
            siswaId,
            dwiWulanId: dwiWulan.id,
            deletedAt: null,
          },
          select: {
            status: true,
            tanggal: true,
          },
        },
      },
    })

    // Get dosen pengampu for each mata kuliah
    let pengajaranData: any[] = []
    if (mataKuliahData.length > 0) {
      pengajaranData = await prisma.pengajaran_mata_kuliah.findMany({
        where: {
          mataKuliahId: {
            in: mataKuliahData.map(mk => mk.id),
          },
        },
        select: {
          mataKuliahId: true,
          users: {
            select: {
              profile_staff: {
                select: {
                  namaLengkap: true,
                },
              },
            },
          },
        },
      })
    }

    // Get deskripsi capaian for all mata kuliah
    let deskripsiData: any[] = []
    if (mataKuliahData.length > 0) {
      deskripsiData = await prisma.deskripsi_capaian.findMany({
        where: {
          siswaId,
          mataKuliahId: {
            in: mataKuliahData.map(mk => mk.id),
          },
        },
        select: {
          mataKuliahId: true,
          catatan: true,
        },
      })
    }

    // Format response
    const result = mataKuliahData.map(mk => {
      // Get nilai
      const nilaiFormatif = mk.nilai.find(n => n.jenisAsesmen === 'FORMATIF')?.nilai || null
      const nilaiKompetensi = mk.nilai.find(n => n.jenisAsesmen === 'KOMPETENSI')?.nilai || null
      const nilaiPortofolio = mk.nilai.find(n => n.jenisAsesmen === 'PORTOFOLIO')?.nilai || null
      
      const nilaiArray = [nilaiFormatif, nilaiKompetensi, nilaiPortofolio].filter(n => n !== null)
      const nilaiRataRata = nilaiArray.length > 0 
        ? Math.round(nilaiArray.reduce((sum, n) => sum + n, 0) / nilaiArray.length)
        : 0

      // Get presensi
      const presensiHadir = mk.presensi.filter(p => p.status === 'HADIR').length
      const presensiSakit = mk.presensi.filter(p => p.status === 'SAKIT').length
      const presensiIzin = mk.presensi.filter(p => p.status === 'IZIN').length
      const presensiAlfa = mk.presensi.filter(p => p.status === 'ALFA').length
      const presensiTotal = mk.presensi.length
      const presensiPersentase = presensiTotal > 0 
        ? Math.round((presensiHadir / presensiTotal) * 100)
        : 0

      // Get dosen pengampu
      const pengajaran = pengajaranData.find(p => p.mataKuliahId === mk.id)
      const dosenPengampu = pengajaran?.users?.profile_staff?.namaLengkap || 'Tidak ada'

      // Get catatan dosen
      const deskripsi = deskripsiData.find(d => d.mataKuliahId === mk.id)
      const catatanDosen = deskripsi?.catatan || ''

      return {
        mataKuliahNama: mk.nama,
        dosenPengampu,
        nilaiFormatif,
        nilaiKompetensi,
        nilaiPortofolio,
        nilaiRataRata,
        presensiHadir,
        presensiSakit,
        presensiIzin,
        presensiAlfa,
        presensiTotal,
        presensiPersentase,
        catatanDosen,
      }
    })

    return NextResponse.json({
      success: true,
      data: result,
    })
  } catch (error) {
    console.error('Get mata kuliah semester error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
