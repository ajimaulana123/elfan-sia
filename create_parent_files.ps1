# Create all parent monitoring files

Write-Host "Creating API routes..."

# Parent Student API
@"
import { NextRequest, NextResponse } from 'next/server';
import { validateParentAccess, logParentAccess, getStudentDataForParent } from '@/lib/parent-auth';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const nim = searchParams.get('nim');
    const accessToken = searchParams.get('token');

    if (!nim || !accessToken) {
      return NextResponse.json({ error: 'Missing credentials' }, { status: 400 });
    }

    const authResult = await validateParentAccess(nim, accessToken);
    if (!authResult.isValid) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const studentData = await getStudentDataForParent(authResult.parentAccess!.siswaId);
    if (!studentData) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 });
    }

    await logParentAccess(authResult.parentAccess!.id, 'view_profile');
    return NextResponse.json({ success: true, data: studentData });
  } catch (error) {
    console.error('Get student error:', error);
    return NextResponse.json({ error: 'Failed to fetch student data' }, { status: 500 });
  }
}
"@ | Out-File -FilePath "app/api/parent/student/route.ts" -Encoding UTF8

Write-Host "✓ Created app/api/parent/student/route.ts"
Write-Host "All files created successfully!"
