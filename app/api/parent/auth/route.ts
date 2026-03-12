import { NextRequest, NextResponse } from 'next/server';
import { validateParentAccess, logParentAccess } from '@/lib/parent-auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nim, accessToken } = body;

    console.log('[Parent Auth] Login attempt:', { nim, tokenLength: accessToken?.length });

    if (!nim || !accessToken) {
      return NextResponse.json(
        { error: 'NIM and access token are required' },
        { status: 400 }
      );
    }

    const authResult = await validateParentAccess(nim, accessToken);

    console.log('[Parent Auth] Validation result:', { 
      isValid: authResult.isValid, 
      error: authResult.error,
      hasParentAccess: !!authResult.parentAccess 
    });

    if (!authResult.isValid) {
      return NextResponse.json(
        { error: authResult.error || 'Invalid credentials' },
        { status: 401 }
      );
    }

    await logParentAccess(authResult.parentAccess!.id, 'login');

    return NextResponse.json({
      success: true,
      data: {
        parentId: authResult.parentAccess!.id,
        siswa_id: authResult.parentAccess!.siswaId,
        nama_orang_tua: authResult.parentAccess!.namaOrangTua,
        hubungan: authResult.parentAccess!.hubungan,
      },
    });
  } catch (error) {
    console.error('[Parent Auth] Error:', error);
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    );
  }
}
