import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import pool from '@/lib/db'
import { z } from 'zod'

const DeleteTahunAjaranSchema = z.object({
  id: z.string().uuid(),
})

export async function DELETE(request: Request) {
  try {
    const session = await verifySession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const validatedData = DeleteTahunAjaranSchema.safeParse(body)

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

    const { id } = validatedData.data

    const result = await pool.query(
      'DELETE FROM tahun_ajaran WHERE id = $1 RETURNING *',
      [id]
    )

    if (result.rows.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Tahun ajaran tidak ditemukan' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Tahun ajaran berhasil dihapus',
    })
  } catch (error) {
    console.error('Delete tahun ajaran error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
