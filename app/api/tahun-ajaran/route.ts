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
       ORDER BY tahun DESC, semester ASC`
    )

    return NextResponse.json({
      success: true,
      tahunAjaran: result.rows,
    })
  } catch (error) {
    console.error('Get tahun ajaran error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
