import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const nama = searchParams.get('nama')

    if (!nama) {
      return NextResponse.json(
        { success: false, message: 'nama parameter harus diisi' },
        { status: 400 }
      )
    }

    const dwiWulan = await prisma.dwi_wulan.findFirst({
      where: { nama },
      select: {
        id: true,
        nama: true,
        dwiWulanKe: true,
        tanggalMulai: true,
        tanggalSelesai: true,
      },
    })

    if (!dwiWulan) {
      return NextResponse.json(
        { success: false, message: 'Dwi wulan tidak ditemukan' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: dwiWulan,
    })
  } catch (error) {
    console.error('Get dwi wulan error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
