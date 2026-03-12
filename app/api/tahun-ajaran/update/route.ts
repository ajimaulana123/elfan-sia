import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import pool from '@/lib/db'
import { z } from 'zod'

const UpdateTahunAjaranSchema = z.object({
  id: z.string().uuid(),
  tahun: z.string().min(1, 'Tahun wajib diisi'),
  semester: z.string().min(1, 'Semester wajib diisi'),
  tanggalMulai: z.string().min(1, 'Tanggal mulai wajib diisi'),
  tanggalSelesai: z.string().min(1, 'Tanggal selesai wajib diisi'),
  is_active: z.boolean(),
  keterangan: z.string().optional().nullable(),
})

export async function PUT(request: Request) {
  try {
    const session = await verifySession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const validatedData = UpdateTahunAjaranSchema.safeParse(body)

    if (!validatedData.success) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Data tidak valid', 
          errors: validatedData.error.flatten() 
        },
        { status: 400 }
      )
    }

    const { id, tahun, semester, tanggalMulai, tanggalSelesai, is_active, keterangan } = validatedData.data

    // Validate dates
    const startDate = new Date(tanggalMulai)
    const endDate = new Date(tanggalSelesai)

    if (endDate <= startDate) {
      return NextResponse.json(
        { success: false, message: 'End date must be after start date' },
        { status: 400 }
      )
    }

    // Check if combination already exists (excluding current record)
    const existingCheck = await pool.query(
      'SELECT id FROM tahun_ajaran WHERE tahun = $1 AND semester = $2 AND id != $3',
      [tahun, semester, id]
    )

    if (existingCheck.rows.length > 0) {
      return NextResponse.json(
        { success: false, message: 'Kombinasi tahun dan semester sudah ada' },
        { status: 400 }
      )
    }

    // Check for date overlap (excluding current record)
    const overlapCheck = await pool.query(
      `SELECT id, tahun, semester FROM tahun_ajaran 
       WHERE id != $1
         AND ((tanggal_mulai <= $2 AND tanggal_selesai >= $2)
          OR (tanggal_mulai <= $3 AND tanggal_selesai >= $3)
          OR (tanggal_mulai >= $2 AND tanggal_selesai <= $3))`,
      [id, tanggalMulai, tanggalSelesai]
    )

    if (overlapCheck.rows.length > 0) {
      const overlap = overlapCheck.rows[0]
      return NextResponse.json(
        { 
          success: false, 
          message: `Date range overlaps with existing period: ${overlap.tahun} - ${overlap.semester}` 
        },
        { status: 400 }
      )
    }

    // If setting as active, deactivate others
    if (is_active) {
      await pool.query('UPDATE tahun_ajaran SET is_active = false WHERE id != $1', [id])
    }

    const result = await pool.query(
      `UPDATE tahun_ajaran 
       SET tahun = $1, semester = $2, tanggal_mulai = $3, tanggal_selesai = $4, 
           is_active = $5, keterangan = $6, updated_at = CURRENT_TIMESTAMP
       WHERE id = $7
       RETURNING *`,
      [tahun, semester, tanggalMulai, tanggalSelesai, is_active, keterangan, id]
    )

    if (result.rows.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Tahun ajaran tidak ditemukan' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Tahun ajaran berhasil diupdate',
      tahunAjaran: result.rows[0],
    })
  } catch (error) {
    console.error('Update tahun ajaran error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
