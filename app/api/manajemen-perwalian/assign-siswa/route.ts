import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// POST: Assign siswa to guru wali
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
    const { guruId, siswaIds } = body

    if (!guruId || !Array.isArray(siswaIds)) {
      return NextResponse.json(
        { success: false, message: 'Data tidak valid' },
        { status: 400 }
      )
    }

    // Check if guru exists and is wali kelas
    const guru = await prisma.users.findUnique({
      where: { id: guruId },
    })

    if (!guru || guru.role !== 'GURU' || !guru.isWaliKelas) {
      return NextResponse.json(
        { success: false, message: 'Guru wali tidak ditemukan' },
        { status: 404 }
      )
    }

    // First, get current assignments for this guru
    const currentAssignments = await prisma.users.findMany({
      where: {
        guruWaliId: guruId,
        role: 'MAHASISWA',
      },
      select: { id: true },
    })

    const currentSiswaIds = currentAssignments.map(s => s.id)

    // Find siswa to remove (currently assigned but not in new list)
    const siswaToRemove = currentSiswaIds.filter(id => !siswaIds.includes(id))

    // Find siswa to add (in new list but not currently assigned)
    const siswaToAdd = siswaIds.filter(id => !currentSiswaIds.includes(id))

    // Check if any siswa to add already has another guru wali
    if (siswaToAdd.length > 0) {
      const siswaWithOtherWali = await prisma.users.findMany({
        where: {
          id: { in: siswaToAdd },
          guruWaliId: { not: null },
          role: 'MAHASISWA',
        },
        include: {
          profile_mahasiswa: true,
          users: {
            include: {
              profile_staff: true,
            },
          },
        },
      })

      if (siswaWithOtherWali.length > 0) {
        const siswaNames = siswaWithOtherWali.map(s => 
          `${s.profile_mahasiswa?.namaLengkap || s.email} (sudah punya wali: ${s.users?.profile_staff?.namaLengkap || 'Unknown'})`
        ).join(', ')
        
        return NextResponse.json(
          { 
            success: false, 
            message: `Siswa berikut sudah punya guru wali lain: ${siswaNames}` 
          },
          { status: 400 }
        )
      }
    }

    // Remove siswa that are no longer assigned
    if (siswaToRemove.length > 0) {
      await prisma.users.updateMany({
        where: {
          id: { in: siswaToRemove },
        },
        data: {
          guruWaliId: null,
        },
      })
    }

    // Add new siswa assignments
    if (siswaToAdd.length > 0) {
      await prisma.users.updateMany({
        where: {
          id: { in: siswaToAdd },
          role: 'MAHASISWA',
        },
        data: {
          guruWaliId: guruId,
        },
      })
    }

    return NextResponse.json({
      success: true,
      message: `${siswaIds.length} siswa berhasil di-assign`,
    })
  } catch (error) {
    console.error('Assign siswa error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
