import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import { Pool } from '@neondatabase/serverless'

// POST: Create or update penilaian dosen wali
export async function POST(request: Request) {
  try {
    const session = await verifySession()
    
    if (!session || session.role !== 'GURU') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const pool = new Pool({ connectionString: process.env.DATABASE_URL })

    // Check if user is wali kelas
    const guruResult = await pool.query(
      'SELECT "isWaliKelas" FROM users WHERE id = $1',
      [session.userId]
    )

    if (!guruResult.rows[0]?.isWaliKelas) {
      await pool.end()
      return NextResponse.json(
        { success: false, message: 'Anda bukan wali kelas' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const {
      siswaId,
      tahunAjaran,
      semester,
      aspekPenilaian,
      keaktifan,
      catatanDosen,
      aspekAdab,
      catatanMusyrif,
    } = body

    if (!siswaId || !tahunAjaran || !semester) {
      await pool.end()
      return NextResponse.json(
        { success: false, message: 'Data tidak lengkap' },
        { status: 400 }
      )
    }

    // Check if siswa is under this guru wali
    const siswaResult = await pool.query(
      'SELECT "guruWaliId" FROM users WHERE id = $1',
      [siswaId]
    )

    if (!siswaResult.rows[0] || siswaResult.rows[0].guruWaliId !== session.userId) {
      await pool.end()
      return NextResponse.json(
        { success: false, message: 'Siswa bukan perwalian Anda' },
        { status: 403 }
      )
    }

    // Check if penilaian already exists
    const existingResult = await pool.query(
      'SELECT id FROM penilaian_dosen_wali WHERE siswa_id = $1 AND tahun_ajaran = $2 AND semester = $3',
      [siswaId, tahunAjaran, semester]
    )

    if (existingResult.rows.length > 0) {
      // Update existing penilaian
      await pool.query(
        `UPDATE penilaian_dosen_wali SET
          kemandirian = $1,
          tanggung_jawab = $2,
          komunikasi = $3,
          berpikir_kritis = $4,
          keberanian = $5,
          kedisiplinan = $6,
          adaptasi = $7,
          pemecahan_masalah = $8,
          inisiatif = $9,
          kolaborasi = $10,
          keaktifan = $11,
          catatan_dosen = $12,
          adab_kepada_allah = $13,
          deskripsi_adab_allah = $14,
          adab_kepada_ilmu = $15,
          deskripsi_adab_ilmu = $16,
          adab_kepada_lingkungan = $17,
          deskripsi_adab_lingkungan = $18,
          catatan_musyrif = $19,
          updated_at = NOW()
        WHERE id = $20`,
        [
          aspekPenilaian.kemandirian || null,
          aspekPenilaian.tanggungJawab || null,
          aspekPenilaian.komunikasi || null,
          aspekPenilaian.berpikirKritis || null,
          aspekPenilaian.keberanian || null,
          aspekPenilaian.kedisiplinan || null,
          aspekPenilaian.adaptasi || null,
          aspekPenilaian.pemecahanMasalah || null,
          aspekPenilaian.inisiatif || null,
          aspekPenilaian.kolaborasi || null,
          JSON.stringify(keaktifan),
          catatanDosen || null,
          aspekAdab.adabKepadaAllah || null,
          aspekAdab.deskripsiAdabAllah || null,
          aspekAdab.adabKepadaIlmu || null,
          aspekAdab.deskripsiAdabIlmu || null,
          aspekAdab.adabKepadaLingkungan || null,
          aspekAdab.deskripsiAdabLingkungan || null,
          catatanMusyrif || null,
          existingResult.rows[0].id,
        ]
      )

      await pool.end()
      return NextResponse.json({
        success: true,
        message: 'Penilaian berhasil diperbarui',
      })
    } else {
      // Insert new penilaian
      await pool.query(
        `INSERT INTO penilaian_dosen_wali (
          siswa_id, guru_wali_id, tahun_ajaran, semester,
          kemandirian, tanggung_jawab, komunikasi, berpikir_kritis,
          keberanian, kedisiplinan, adaptasi, pemecahan_masalah,
          inisiatif, kolaborasi, keaktifan, catatan_dosen,
          adab_kepada_allah, deskripsi_adab_allah,
          adab_kepada_ilmu, deskripsi_adab_ilmu,
          adab_kepada_lingkungan, deskripsi_adab_lingkungan,
          catatan_musyrif
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12,
          $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23
        )`,
        [
          siswaId,
          session.userId,
          tahunAjaran,
          semester,
          aspekPenilaian.kemandirian || null,
          aspekPenilaian.tanggungJawab || null,
          aspekPenilaian.komunikasi || null,
          aspekPenilaian.berpikirKritis || null,
          aspekPenilaian.keberanian || null,
          aspekPenilaian.kedisiplinan || null,
          aspekPenilaian.adaptasi || null,
          aspekPenilaian.pemecahanMasalah || null,
          aspekPenilaian.inisiatif || null,
          aspekPenilaian.kolaborasi || null,
          JSON.stringify(keaktifan),
          catatanDosen || null,
          aspekAdab.adabKepadaAllah || null,
          aspekAdab.deskripsiAdabAllah || null,
          aspekAdab.adabKepadaIlmu || null,
          aspekAdab.deskripsiAdabIlmu || null,
          aspekAdab.adabKepadaLingkungan || null,
          aspekAdab.deskripsiAdabLingkungan || null,
          catatanMusyrif || null,
        ]
      )

      await pool.end()
      return NextResponse.json({
        success: true,
        message: 'Penilaian berhasil disimpan',
      })
    }
  } catch (error) {
    console.error('Create penilaian error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
