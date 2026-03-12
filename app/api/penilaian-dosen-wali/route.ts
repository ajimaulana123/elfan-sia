import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import { Pool } from '@neondatabase/serverless'

// GET: Get penilaian for a siswa
export async function GET(request: Request) {
  try {
    const session = await verifySession()
    
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const siswaId = searchParams.get('siswaId')
    const tahunAjaran = searchParams.get('tahunAjaran')
    const semester = searchParams.get('semester')

    if (!siswaId || !tahunAjaran || !semester) {
      return NextResponse.json(
        { success: false, message: 'Parameter tidak lengkap' },
        { status: 400 }
      )
    }

    const pool = new Pool({ connectionString: process.env.DATABASE_URL })

    // Get penilaian
    const result = await pool.query(
      `SELECT * FROM penilaian_dosen_wali 
       WHERE siswa_id = $1 AND tahun_ajaran = $2 AND semester = $3 AND deleted_at IS NULL`,
      [siswaId, tahunAjaran, semester]
    )

    await pool.end()

    if (result.rows.length === 0) {
      return NextResponse.json({
        success: true,
        data: null,
      })
    }

    const row = result.rows[0]
    
    return NextResponse.json({
      success: true,
      data: {
        id: row.id,
        siswa_id: row.siswa_id,
        guruWaliId: row.guru_wali_id,
        tahunAjaran: row.tahun_ajaran,
        semester: row.semester,
        aspekPenilaian: {
          kemandirian: row.kemandirian,
          tanggungJawab: row.tanggung_jawab,
          komunikasi: row.komunikasi,
          berpikirKritis: row.berpikir_kritis,
          keberanian: row.keberanian,
          kedisiplinan: row.kedisiplinan,
          adaptasi: row.adaptasi,
          pemecahanMasalah: row.pemecahan_masalah,
          inisiatif: row.inisiatif,
          kolaborasi: row.kolaborasi,
        },
        keaktifan: row.keaktifan,
        catatanDosen: row.catatan_dosen,
        aspekAdab: {
          adabKepadaAllah: row.adab_kepada_allah,
          deskripsiAdabAllah: row.deskripsi_adab_allah,
          adabKepadaIlmu: row.adab_kepada_ilmu,
          deskripsiAdabIlmu: row.deskripsi_adab_ilmu,
          adabKepadaLingkungan: row.adab_kepada_lingkungan,
          deskripsiAdabLingkungan: row.deskripsi_adab_lingkungan,
        },
        catatanMusyrif: row.catatan_musyrif,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      },
    })
  } catch (error) {
    console.error('Get penilaian error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
