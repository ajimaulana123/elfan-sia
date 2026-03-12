import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// GET: List catatan wali
export async function GET() {
  try {
    const session = await verifySession()
    
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    let catatan

    if (session.role === 'ADMIN') {
      // Admin can see all catatan
      catatan = await prisma.catatan_wali_kelas.findMany({
        where: {
          deletedAt: null,
        },
        select: {
          id: true,
          siswa_id: true,
          guruWaliId: true,
          kategori: true,
          judul: true,
          isi: true,
          isPublic: true,
          tahunAjaran: true,
          semester: true,
          createdAt: true,
          users_catatan_wali_kelas_siswaIdTousers: {
            select: {
              profile_mahasiswa: {
                select: {
                  namaLengkap: true,
                },
              },
            },
          },
          users_catatan_wali_kelas_guruWaliIdTousers: {
            select: {
              profile_staff: {
                select: {
                  namaLengkap: true,
                },
              },
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        take: 100, // Limit to 100 records
      })
    } else if (session.role === 'GURU') {
      // Check if user is wali kelas
      const guru = await prisma.users.findUnique({
        where: { id: session.userId },
      })

      if (guru?.isWaliKelas) {
        // Guru wali can see their own catatan
        catatan = await prisma.catatan_wali_kelas.findMany({
          where: {
            guruWaliId: session.userId,
            deletedAt: null,
          },
          select: {
            id: true,
            siswa_id: true,
            guruWaliId: true,
            kategori: true,
            judul: true,
            isi: true,
            isPublic: true,
            tahunAjaran: true,
            semester: true,
            createdAt: true,
            users_catatan_wali_kelas_siswaIdTousers: {
              select: {
                profile_mahasiswa: {
                  select: {
                    namaLengkap: true,
                  },
                },
              },
            },
            users_catatan_wali_kelas_guruWaliIdTousers: {
              select: {
                profile_staff: {
                  select: {
                    namaLengkap: true,
                  },
                },
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
          take: 100,
        })
      } else {
        // Regular guru can only see public catatan
        catatan = await prisma.catatan_wali_kelas.findMany({
          where: {
            isPublic: true,
            deletedAt: null,
          },
          select: {
            id: true,
            siswa_id: true,
            guruWaliId: true,
            kategori: true,
            judul: true,
            isi: true,
            isPublic: true,
            tahunAjaran: true,
            semester: true,
            createdAt: true,
            users_catatan_wali_kelas_siswaIdTousers: {
              select: {
                profile_mahasiswa: {
                  select: {
                    namaLengkap: true,
                  },
                },
              },
            },
            users_catatan_wali_kelas_guruWaliIdTousers: {
              select: {
                profile_staff: {
                  select: {
                    namaLengkap: true,
                  },
                },
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
          take: 100,
        })
      }
    } else {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 403 }
      )
    }

    const formattedData = catatan.map(c => ({
      id: c.id,
      siswa_id: c.siswaId,
      siswaName: c.users_catatan_wali_kelas_siswaIdTousers.profileMahasiswa?.namaLengkap || '-',
      guruWaliId: c.guruWaliId,
      guruWaliName: c.users_catatan_wali_kelas_guruWaliIdTousers?.profileStaff?.namaLengkap || '-',
      kategori: c.kategori,
      judul: c.judul,
      isi: c.isi,
      isPublic: c.isPublic,
      tahunAjaran: c.tahunAjaran,
      semester: c.semester,
      createdAt: c.createdAt,
    }))

    return NextResponse.json({
      success: true,
      data: formattedData,
    })
  } catch (error) {
    console.error('Get catatan error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
