import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { verifySession } from '@/lib/session';
import prisma from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const session = await verifySession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (session.role !== 'GURU' && session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { mataKuliahId, deskripsiList } = body;

    if (!mataKuliahId || !deskripsiList || !Array.isArray(deskripsiList)) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Validate all entries
    for (const item of deskripsiList) {
      if (!item.siswaId || !item.deskripsi) {
        return NextResponse.json({ error: 'Each entry must have siswaId and deskripsi' }, { status: 400 });
      }
    }

    const results = {
      created: 0,
      updated: 0,
      errors: [] as string[],
    };

    // Process each deskripsi
    for (const item of deskripsiList) {
      try {
        // Check if exists
        const existing = await prisma.deskripsi_capaian.findUnique({
          where: {
            siswaId_mataKuliahId_guruId: {
              siswaId: item.siswaId,
              mataKuliahId,
              guruId: session.userId,
            },
          },
        });

        if (existing) {
          // Update existing
          await prisma.deskripsi_capaian.update({
            where: { id: existing.id },
            data: { 
              deskripsi: item.deskripsi,
              catatan: item.catatan || null,
              updatedAt: new Date(),
            },
          });
          results.updated++;
        } else {
          // Create new
          await prisma.deskripsi_capaian.create({
            data: {
              id: randomUUID(),
              siswaId: item.siswaId,
              mataKuliahId,
              guruId: session.userId,
              deskripsi: item.deskripsi,
              catatan: item.catatan || null,
              updatedAt: new Date(),
            },
          });
          results.created++;
        }
      } catch (error) {
        console.error('Error processing deskripsi for siswa:', item.siswaId, error);
        results.errors.push(`Error untuk siswa ${item.siswaId}`);
      }
    }

    return NextResponse.json({
      message: 'Bulk deskripsi capaian berhasil diproses',
      results,
    }, { status: 201 });
  } catch (error) {
    console.error('Error bulk creating deskripsi capaian:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
