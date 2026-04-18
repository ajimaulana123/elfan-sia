import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// Force dynamic rendering
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const session = await verifySession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Simple query first - check if mata_kuliah_prodi table exists
    try {
      const mataKuliah = await prisma.mata_kuliah.findMany({
        where: { deletedAt: null },
        include: {
          mata_kuliah_prodi: {
            where: { deletedAt: null },
            include: {
              prodis: {
                select: {
                  id: true,
                  code: true,
                  nama: true,
                  jenjang: true
                }
              },
              pengajaran_mata_kuliah: {
                where: { deletedAt: null },
                include: {
                  users: {
                    include: {
                      profile_staff: {
                        select: {
                          namaLengkap: true
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          pengajaran_mata_kuliah: {
            where: { 
              deletedAt: null,
              mataKuliahId: { not: null } // Old structure: direct to mata_kuliah
            },
            include: {
              users: {
                include: {
                  profile_staff: {
                    select: {
                      namaLengkap: true
                    }
                  }
                }
              }
            }
          }
        },
        orderBy: { createdAt: 'desc' },
      })

      return NextResponse.json({
        success: true,
        mataKuliah,
      })
    } catch (includeError) {
      // Fallback: if mata_kuliah_prodi doesn't exist yet, return basic data
      console.log('Using fallback query (mata_kuliah_prodi not available yet)')
      const mataKuliah = await prisma.mata_kuliah.findMany({
        where: { deletedAt: null },
        orderBy: { createdAt: 'desc' },
      })

      return NextResponse.json({
        success: true,
        mataKuliah,
      })
    }
  } catch (error) {
    console.error('Get mata kuliah error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
