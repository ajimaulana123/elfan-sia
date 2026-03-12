import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import pool from '@/lib/db'
import { z } from 'zod'

const CreateTahunAjaranSchema = z.object({
  tahun: z.string().min(1, 'Tahun wajib diisi'),
  semester: z.string().min(1, 'Semester wajib diisi'),
  tanggalMulai: z.string().min(1, 'Tanggal mulai wajib diisi'),
  tanggalSelesai: z.string().min(1, 'Tanggal selesai wajib diisi'),
  is_active: z.boolean().default(false),
  keterangan: z.string().optional().nullable(),
})

export async function POST(request: Request) {
  try {
    const session = await verifySession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const validatedData = CreateTahunAjaranSchema.safeParse(body)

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

    const { tahun, semester, tanggalMulai, tanggalSelesai, is_active, keterangan } = validatedData.data

    // Validate dates
    const startDate = new Date(tanggalMulai)
    const endDate = new Date(tanggalSelesai)

    if (endDate <= startDate) {
      return NextResponse.json(
        { success: false, message: 'End date must be after start date' },
        { status: 400 }
      )
    }

    // Check if combination already exists
    const existingCheck = await pool.query(
      'SELECT id FROM tahun_ajaran WHERE tahun = $1 AND semester = $2',
      [tahun, semester]
    )

    if (existingCheck.rows.length > 0) {
      return NextResponse.json(
        { success: false, message: 'Kombinasi tahun dan semester sudah ada' },
        { status: 400 }
      )
    }

    // Check for date overlap
    const overlapCheck = await pool.query(
      `SELECT id, tahun, semester FROM tahun_ajaran 
       WHERE (tanggal_mulai <= $1 AND tanggal_selesai >= $1)
          OR (tanggal_mulai <= $2 AND tanggal_selesai >= $2)
          OR (tanggal_mulai >= $1 AND tanggal_selesai <= $2)`,
      [tanggalMulai, tanggalSelesai]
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
      await pool.query('UPDATE tahun_ajaran SET is_active = false')
    }

    const result = await pool.query(
      `INSERT INTO tahun_ajaran (tahun, semester, tanggal_mulai, tanggal_selesai, is_active, keterangan)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [tahun, semester, tanggalMulai, tanggalSelesai, is_active, keterangan]
    )

    return NextResponse.json(
      {
        success: true,
        message: 'Tahun ajaran berhasil ditambahkan',
        tahunAjaran: result.rows[0],
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Create tahun ajaran error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
