import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import pool from '@/lib/db'

export async function GET(request: Request) {
  try {
    const session = await verifySession()
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const result = await pool.query(
      `SELECT * FROM tahun_ajaran 
       WHERE is_active = true
       LIMIT 1`
    )

    if (result.rows.length === 0) {
      return NextResponse.json({
        success: false,
        message: 'No active academic period found',
        tahunAjaran: null,
      })
    }

    return NextResponse.json({
      success: true,
      tahunAjaran: result.rows[0],
    })
  } catch (error) {
    console.error('Get active tahun ajaran error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
