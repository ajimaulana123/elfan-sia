import { NextRequest, NextResponse } from 'next/server';
import { validateParentAccess, logParentAccess, getStudentDataForParent } from '@/lib/parent-auth';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const nim = searchParams.get('nim');
    const accessToken = searchParams.get('token');

    console.log('[Parent Student API] Request:', { nim, tokenLength: accessToken?.length });

    if (!nim || !accessToken) {
      return NextResponse.json(
        { error: 'Missing credentials' },
        { status: 400 }
      );
    }

    const authResult = await validateParentAccess(nim, accessToken);

    console.log('[Parent Student API] Auth result:', { 
      isValid: authResult.isValid, 
      error: authResult.error 
    });

    if (!authResult.isValid) {
      return NextResponse.json(
        { error: authResult.error || 'Unauthorized' },
        { status: 401 }
      );
    }

    const studentData = await getStudentDataForParent(authResult.parentAccess!.siswaId);

    console.log('[Parent Student API] Student data:', { 
      found: !!studentData,
      hasProfile: !!studentData?.profile_mahasiswa 
    });

    if (!studentData) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    await logParentAccess(authResult.parentAccess!.id, 'view_profile');

    return NextResponse.json({
      success: true,
      data: studentData,
    });
  } catch (error) {
    console.error('[Parent Student API] Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch student data' },
      { status: 500 }
    );
  }
}
