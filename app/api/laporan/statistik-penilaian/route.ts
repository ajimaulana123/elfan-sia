import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import { Pool } from '@neondatabase/serverless'

export async function GET(request: Request) {
  try {
    const session = await verifySession()
    
    if (!session || session.role !== 'GURU') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const tahunAjaran = searchParams.get('tahunAjaran') || '2024/2025'
    const semester = searchParams.get('semester') || 'Ganjil'

    const pool = new Pool({ connectionString: process.env.DATABASE_URL })

    // Get all penilaian for the guru wali
    const penilaianResult = await pool.query(
      `SELECT 
        p.*,
        u.email as siswa_email,
        pm."namaLengkap" as siswa_nama,
        pm.nim as siswa_nim,
        pm."prodiId" as siswa_prodi_id
      FROM penilaian_dosen_wali p
      JOIN users u ON p.siswa_id = u.id
      LEFT JOIN profile_mahasiswa pm ON u.id = pm."userId"
      WHERE p.guru_wali_id = $1 
        AND p.tahun_ajaran = $2 
        AND p.semester = $3
        AND p.deleted_at IS NULL
      ORDER BY pm."namaLengkap"`,
      [session.userId, tahunAjaran, semester]
    )

    const penilaianList = penilaianResult.rows

    // Calculate statistics
    const totalMahasiswa = penilaianList.length

    // Aspek Kepribadian Statistics
    const aspekKepribadianStats = {
      kemandirian: calculateAspekStats(penilaianList, 'kemandirian'),
      tanggungJawab: calculateAspekStats(penilaianList, 'tanggung_jawab'),
      komunikasi: calculateAspekStats(penilaianList, 'komunikasi'),
      berpikirKritis: calculateAspekStats(penilaianList, 'berpikir_kritis'),
      keberanian: calculateAspekStats(penilaianList, 'keberanian'),
      kedisiplinan: calculateAspekStats(penilaianList, 'kedisiplinan'),
      adaptasi: calculateAspekStats(penilaianList, 'adaptasi'),
      pemecahanMasalah: calculateAspekStats(penilaianList, 'pemecahan_masalah'),
      inisiatif: calculateAspekStats(penilaianList, 'inisiatif'),
      kolaborasi: calculateAspekStats(penilaianList, 'kolaborasi'),
    }

    // Aspek Adab Statistics
    const aspekAdabStats = {
      adabKepadaAllah: calculateAspekStats(penilaianList, 'adab_kepada_allah'),
      adabKepadaIlmu: calculateAspekStats(penilaianList, 'adab_kepada_ilmu'),
      adabKepadaLingkungan: calculateAspekStats(penilaianList, 'adab_kepada_lingkungan'),
    }

    // Keaktifan Statistics (average per month)
    const keaktifanStats = calculateKeaktifanStats(penilaianList)

    // Detail per mahasiswa
    const mahasiswaDetail = penilaianList.map(p => ({
      id: p.id,
      siswa_id: p.siswa_id,
      siswaNama: p.siswa_nama || p.siswa_email,
      siswaNim: p.siswa_nim,
      aspekKepribadian: {
        kemandirian: p.kemandirian,
        tanggungJawab: p.tanggung_jawab,
        komunikasi: p.komunikasi,
        berpikirKritis: p.berpikir_kritis,
        keberanian: p.keberanian,
        kedisiplinan: p.kedisiplinan,
        adaptasi: p.adaptasi,
        pemecahanMasalah: p.pemecahan_masalah,
        inisiatif: p.inisiatif,
        kolaborasi: p.kolaborasi,
      },
      aspekAdab: {
        adabKepadaAllah: p.adab_kepada_allah,
        adabKepadaIlmu: p.adab_kepada_ilmu,
        adabKepadaLingkungan: p.adab_kepada_lingkungan,
      },
      keaktifan: p.keaktifan,
      updatedAt: p.updated_at,
    }))

    await pool.end()

    return NextResponse.json({
      success: true,
      data: {
        tahunAjaran,
        semester,
        totalMahasiswa,
        aspekKepribadianStats,
        aspekAdabStats,
        keaktifanStats,
        mahasiswaDetail,
      },
    })
  } catch (error) {
    console.error('Get statistik error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}

function calculateAspekStats(penilaianList: any[], field: string) {
  const values = penilaianList
    .map(p => p[field])
    .filter(v => v !== null && v !== '')

  const counts = {
    A: values.filter(v => v === 'A').length,
    B: values.filter(v => v === 'B').length,
    C: values.filter(v => v === 'C').length,
    D: values.filter(v => v === 'D').length,
    E: values.filter(v => v === 'E').length,
  }

  const total = values.length
  const percentages = {
    A: total > 0 ? Math.round((counts.A / total) * 100) : 0,
    B: total > 0 ? Math.round((counts.B / total) * 100) : 0,
    C: total > 0 ? Math.round((counts.C / total) * 100) : 0,
    D: total > 0 ? Math.round((counts.D / total) * 100) : 0,
    E: total > 0 ? Math.round((counts.E / total) * 100) : 0,
  }

  return { counts, percentages, total }
}

function calculateKeaktifanStats(penilaianList: any[]) {
  const allKeaktifan: any[] = []
  
  penilaianList.forEach(p => {
    if (p.keaktifan && Array.isArray(p.keaktifan)) {
      allKeaktifan.push(...p.keaktifan)
    }
  })

  if (allKeaktifan.length === 0) {
    return {
      totalHadir: 0,
      totalSakit: 0,
      totalIzin: 0,
      totalTanpaKeterangan: 0,
      averageHadir: 0,
      averageSakit: 0,
      averageIzin: 0,
      averageTanpaKeterangan: 0,
    }
  }

  const totalHadir = allKeaktifan.reduce((sum, k) => sum + (k.hadir || 0), 0)
  const totalSakit = allKeaktifan.reduce((sum, k) => sum + (k.sakit || 0), 0)
  const totalIzin = allKeaktifan.reduce((sum, k) => sum + (k.izin || 0), 0)
  const totalTanpaKeterangan = allKeaktifan.reduce((sum, k) => sum + (k.tanpaKeterangan || 0), 0)

  const count = penilaianList.length

  return {
    totalHadir,
    totalSakit,
    totalIzin,
    totalTanpaKeterangan,
    averageHadir: count > 0 ? Math.round(totalHadir / count) : 0,
    averageSakit: count > 0 ? Math.round(totalSakit / count) : 0,
    averageIzin: count > 0 ? Math.round(totalIzin / count) : 0,
    averageTanpaKeterangan: count > 0 ? Math.round(totalTanpaKeterangan / count) : 0,
  }
}
