# COPY PASTE GUIDE - Parent Monitoring Files


## ✅ Status Implementasi

### Sudah Selesai:
1. ✅ Database schema updated (`prisma/schema.prisma`)
2. ✅ Migration SQL executed di Supabase
3. ✅ Prisma Client generated
4. ✅ Utility functions created (`lib/parent-auth.ts`)
5. ✅ Parent Auth API created (`app/api/parent/auth/route.ts`)

### Perlu Dibuat (Copy-Paste Kode Di Bawah):
- app/api/parent/student/route.ts
- app/api/parent/grades/route.ts
- app/api/parent/attendance/route.ts
- app/api/admin/parent-access/route.ts
- app/api/admin/parent-access/[id]/route.ts
- app/parent/login/page.tsx
- app/parent/dashboard/page.tsx
- app/dashboard/admin/parent-access/page.tsx

---

## 📁 File 1: app/api/parent/student/route.ts

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { validateParentAccess, logParentAccess, getStudentDataForParent } from '@/lib/parent-auth';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const nim = searchParams.get('nim');
    const accessToken = searchParams.get('token');

    if (!nim || !accessToken) {
      return NextResponse.json(
        { error: 'Missing credentials' },
        { status: 400 }
      );
    }

    const authResult = await validateParentAccess(nim, accessToken);

    if (!authResult.isValid) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const studentData = await getStudentDataForParent(authResult.parentAccess!.siswaId);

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
    console.error('Get student error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch student data' },
      { status: 500 }
    );
  }
}
```

---

## 📁 File 2: app/api/parent/grades/route.ts

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { validateParentAccess, logParentAccess } from '@/lib/parent-auth';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const nim = searchParams.get('nim');
    const accessToken = searchParams.get('token');

    if (!nim || !accessToken) {
      return NextResponse.json(
        { error: 'Missing credentials' },
        { status: 400 }
      );
    }

    const authResult = await validateParentAccess(nim, accessToken);

    if (!authResult.isValid) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const grades = await prisma.nilai.findMany({
      where: {
        siswaId: authResult.parentAccess!.siswaId,
        deletedAt: null,
      },
      select: {
        id: true,
        jenisAsesmen: true,
        nilai: true,
        keterangan: true,
        createdAt: true,
        mataKuliah: {
          select: {
            nama: true,
            code: true,
            sks: true,
          },
        },
        guru: {
          select: {
            profileStaff: {
              select: {
                namaLengkap: true,
                gelarDepan: true,
                gelarBelakang: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    await logParentAccess(authResult.parentAccess!.id, 'view_grades');

    return NextResponse.json({
      success: true,
      data: grades,
    });
  } catch (error) {
    console.error('Get grades error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch grades' },
      { status: 500 }
    );
  }
}
```

---

## 📁 File 3: app/api/parent/attendance/route.ts

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { validateParentAccess, logParentAccess } from '@/lib/parent-auth';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const nim = searchParams.get('nim');
    const accessToken = searchParams.get('token');

    if (!nim || !accessToken) {
      return NextResponse.json(
        { error: 'Missing credentials' },
        { status: 400 }
      );
    }

    const authResult = await validateParentAccess(nim, accessToken);

    if (!authResult.isValid) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const attendance = await prisma.presensi.findMany({
      where: {
        siswaId: authResult.parentAccess!.siswaId,
        deletedAt: null,
      },
      select: {
        id: true,
        tanggal: true,
        status: true,
        keterangan: true,
        mataKuliah: {
          select: {
            nama: true,
            code: true,
          },
        },
        guru: {
          select: {
            profileStaff: {
              select: {
                namaLengkap: true,
              },
            },
          },
        },
      },
      orderBy: {
        tanggal: 'desc',
      },
    });

    const stats = {
      total: attendance.length,
      hadir: attendance.filter(a => a.status === 'HADIR').length,
      sakit: attendance.filter(a => a.status === 'SAKIT').length,
      izin: attendance.filter(a => a.status === 'IZIN').length,
      alfa: attendance.filter(a => a.status === 'ALFA').length,
    };

    await logParentAccess(authResult.parentAccess!.id, 'view_attendance');

    return NextResponse.json({
      success: true,
      data: {
        attendance,
        statistics: stats,
      },
    });
  } catch (error) {
    console.error('Get attendance error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch attendance' },
      { status: 500 }
    );
  }
}
```

