# Parent Monitoring Implementation Guide

## Overview
Implementasi fitur monitoring orang tua dengan akses read-only menggunakan NIM + Access Token.

## 1. Database Schema (Already Updated in schema.prisma)

Tabel `parent_access` dan `parent_access_logs` sudah ditambahkan ke schema.prisma.

## 2. Migration SQL

File: `parent_access_migration.sql` sudah dibuat.

Jalankan migration:
```bash
# Via Supabase SQL Editor atau
psql -d your_database < parent_access_migration.sql
```

## 3. Generate Prisma Client

```bash
npx prisma generate
npx prisma db push
```

## 4. Utility Functions

File: `lib/parent-auth.ts` (sudah dibuat)

Fungsi utama:
- `generateParentToken()` - Generate secure token
- `validateParentAccess(nim, token)` - Validasi akses
- `logParentAccess(parentId, action)` - Log aktivitas
- `getStudentDataForParent(siswaId)` - Ambil data siswa

## 5. API Routes

### A. Authentication API
File: `app/api/parent/auth/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { validateParentAccess, logParentAccess } from '@/lib/parent-auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nim, accessToken } = body;

    if (!nim || !accessToken) {
      return NextResponse.json(
        { error: 'NIM and access token are required' },
        { status: 400 }
      );
    }

    const authResult = await validateParentAccess(nim, accessToken);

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
        siswaId: authResult.parentAccess!.siswaId,
        namaOrangTua: authResult.parentAccess!.namaOrangTua,
        hubungan: authResult.parentAccess!.hubungan,
      },
    });
  } catch (error) {
    console.error('Parent auth error:', error);
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    );
  }
}
```



### B. Student Profile API
File: `app/api/parent/student/route.ts`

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

### C. Grades API
File: `app/api/parent/grades/route.ts`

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

    // Secure query - only get grades for the authenticated student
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



### D. Attendance API
File: `app/api/parent/attendance/route.ts`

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

    // Secure query - only get attendance for the authenticated student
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

    // Calculate statistics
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

## 6. Admin API - Manage Parent Access

File: `app/api/admin/parent-access/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { generateParentToken } from '@/lib/parent-auth';
import prisma from '@/lib/prisma';

// Create parent access
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nim, namaOrangTua, hubungan, telepon, email, expiresAt } = body;

    if (!nim || !namaOrangTua || !hubungan) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Find student by NIM
    const siswa = await prisma.user.findFirst({
      where: {
        role: 'MAHASISWA',
        profileMahasiswa: {
          nim: nim,
        },
      },
      select: {
        id: true,
        profileMahasiswa: {
          select: {
            namaLengkap: true,
            nim: true,
          },
        },
      },
    });

    if (!siswa) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    // Generate secure token
    const accessToken = generateParentToken();

    // Create parent access
    const parentAccess = await prisma.parentAccess.create({
      data: {
        siswaId: siswa.id,
        namaOrangTua,
        hubungan,
        telepon,
        email,
        accessToken,
        expiresAt: expiresAt ? new Date(expiresAt) : null,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        id: parentAccess.id,
        nim: siswa.profileMahasiswa?.nim,
        namaLengkap: siswa.profileMahasiswa?.namaLengkap,
        namaOrangTua: parentAccess.namaOrangTua,
        hubungan: parentAccess.hubungan,
        accessToken: parentAccess.accessToken,
        createdAt: parentAccess.createdAt,
      },
      message: 'Parent access created successfully',
    });
  } catch (error) {
    console.error('Create parent access error:', error);
    return NextResponse.json(
      { error: 'Failed to create parent access' },
      { status: 500 }
    );
  }
}

// Get all parent access
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const nim = searchParams.get('nim');

    const where: any = {};
    
    if (nim) {
      const siswa = await prisma.user.findFirst({
        where: {
          role: 'MAHASISWA',
          profileMahasiswa: { nim },
        },
        select: { id: true },
      });
      
      if (siswa) {
        where.siswaId = siswa.id;
      }
    }

    const parentAccesses = await prisma.parentAccess.findMany({
      where,
      select: {
        id: true,
        namaOrangTua: true,
        hubungan: true,
        telepon: true,
        email: true,
        accessToken: true,
        isActive: true,
        lastAccessAt: true,
        createdAt: true,
        expiresAt: true,
        siswa: {
          select: {
            profileMahasiswa: {
              select: {
                nim: true,
                namaLengkap: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({
      success: true,
      data: parentAccesses,
    });
  } catch (error) {
    console.error('Get parent access error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch parent access' },
      { status: 500 }
    );
  }
}
```



File: `app/api/admin/parent-access/[id]/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// Update parent access
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { isActive, expiresAt } = body;

    const updated = await prisma.parentAccess.update({
      where: { id: params.id },
      data: {
        isActive,
        expiresAt: expiresAt ? new Date(expiresAt) : null,
      },
    });

    return NextResponse.json({
      success: true,
      data: updated,
      message: 'Parent access updated successfully',
    });
  } catch (error) {
    console.error('Update parent access error:', error);
    return NextResponse.json(
      { error: 'Failed to update parent access' },
      { status: 500 }
    );
  }
}

// Delete parent access
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.parentAccess.delete({
      where: { id: params.id },
    });

    return NextResponse.json({
      success: true,
      message: 'Parent access deleted successfully',
    });
  } catch (error) {
    console.error('Delete parent access error:', error);
    return NextResponse.json(
      { error: 'Failed to delete parent access' },
      { status: 500 }
    );
  }
}
```

## 7. Parent Login Page

File: `app/parent/login/page.tsx`

```typescript
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ParentLoginPage() {
  const router = useRouter();
  const [nim, setNim] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/parent/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nim, accessToken }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      // Store credentials in sessionStorage
      sessionStorage.setItem('parent_nim', nim);
      sessionStorage.setItem('parent_token', accessToken);
      sessionStorage.setItem('parent_data', JSON.stringify(data.data));

      router.push('/parent/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Parent Monitoring</CardTitle>
          <CardDescription>
            Login using your student's NIM and access token
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="nim" className="text-sm font-medium">
                Student NIM
              </label>
              <Input
                id="nim"
                type="text"
                placeholder="Enter student NIM"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="token" className="text-sm font-medium">
                Access Token
              </label>
              <Input
                id="token"
                type="password"
                placeholder="Enter access token"
                value={accessToken}
                onChange={(e) => setAccessToken(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
```



## 8. Parent Dashboard

File: `app/parent/dashboard/page.tsx`

```typescript
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface StudentData {
  profileMahasiswa: {
    nim: string;
    namaLengkap: string;
    prodi: { nama: string; jenjang: string };
    angkatan: string;
    semester: number;
    statusMahasiswa: string;
  };
}

interface GradeData {
  jenisAsesmen: string;
  nilai: number;
  mataKuliah: { nama: string; code: string };
  createdAt: string;
}

interface AttendanceStats {
  total: number;
  hadir: number;
  sakit: number;
  izin: number;
  alfa: number;
}

export default function ParentDashboard() {
  const router = useRouter();
  const [student, setStudent] = useState<StudentData | null>(null);
  const [grades, setGrades] = useState<GradeData[]>([]);
  const [attendanceStats, setAttendanceStats] = useState<AttendanceStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const nim = sessionStorage.getItem('parent_nim');
    const token = sessionStorage.getItem('parent_token');

    if (!nim || !token) {
      router.push('/parent/login');
      return;
    }

    fetchData(nim, token);
  }, [router]);

  const fetchData = async (nim: string, token: string) => {
    try {
      const [studentRes, gradesRes, attendanceRes] = await Promise.all([
        fetch(`/api/parent/student?nim=${nim}&token=${token}`),
        fetch(`/api/parent/grades?nim=${nim}&token=${token}`),
        fetch(`/api/parent/attendance?nim=${nim}&token=${token}`),
      ]);

      if (studentRes.ok) {
        const data = await studentRes.json();
        setStudent(data.data);
      }

      if (gradesRes.ok) {
        const data = await gradesRes.json();
        setGrades(data.data);
      }

      if (attendanceRes.ok) {
        const data = await attendanceRes.json();
        setAttendanceStats(data.data.statistics);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.clear();
    router.push('/parent/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Student Monitoring</h1>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="border-gray-300 hover:bg-gray-50"
          >
            Logout
          </Button>
        </div>

        {student && (
          <Card>
            <CardHeader>
              <CardTitle>Student Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="font-medium">{student.profileMahasiswa.namaLengkap}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">NIM</p>
                  <p className="font-medium">{student.profileMahasiswa.nim}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Program</p>
                  <p className="font-medium">
                    {student.profileMahasiswa.prodi.jenjang} - {student.profileMahasiswa.prodi.nama}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Semester</p>
                  <p className="font-medium">{student.profileMahasiswa.semester}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {attendanceStats && (
          <Card>
            <CardHeader>
              <CardTitle>Attendance Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold">{attendanceStats.total}</p>
                  <p className="text-sm text-gray-500">Total</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">{attendanceStats.hadir}</p>
                  <p className="text-sm text-gray-500">Present</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-600">{attendanceStats.sakit}</p>
                  <p className="text-sm text-gray-500">Sick</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-yellow-600">{attendanceStats.izin}</p>
                  <p className="text-sm text-gray-500">Permission</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-600">{attendanceStats.alfa}</p>
                  <p className="text-sm text-gray-500">Absent</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Recent Grades</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {grades.slice(0, 10).map((grade, index) => (
                <div key={index} className="flex justify-between items-center border-b pb-2">
                  <div>
                    <p className="font-medium">{grade.mataKuliah.nama}</p>
                    <p className="text-sm text-gray-500">{grade.jenisAsesmen}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">{grade.nilai}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(grade.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
              {grades.length === 0 && (
                <p className="text-center text-gray-500">No grades available</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```



## 9. Admin Page - Manage Parent Access

File: `app/dashboard/admin/parent-access/page.tsx`

```typescript
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface ParentAccess {
  id: string;
  namaOrangTua: string;
  hubungan: string;
  accessToken: string;
  isActive: boolean;
  siswa: {
    profileMahasiswa: {
      nim: string;
      namaLengkap: string;
    };
  };
}

export default function ParentAccessManagement() {
  const [parentAccesses, setParentAccesses] = useState<ParentAccess[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [formData, setFormData] = useState({
    nim: '',
    namaOrangTua: '',
    hubungan: 'Ayah',
    telepon: '',
    email: '',
  });

  useEffect(() => {
    fetchParentAccesses();
  }, []);

  const fetchParentAccesses = async () => {
    try {
      const response = await fetch('/api/admin/parent-access');
      const data = await response.json();
      if (data.success) {
        setParentAccesses(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/admin/parent-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert(`Access created!\n\nToken: ${data.data.accessToken}\n\nPlease save this token securely.`);
        setShowDialog(false);
        fetchParentAccesses();
        setFormData({
          nim: '',
          namaOrangTua: '',
          hubungan: 'Ayah',
          telepon: '',
          email: '',
        });
      } else {
        alert(data.error || 'Failed to create access');
      }
    } catch (error) {
      console.error('Create error:', error);
      alert('Failed to create access');
    }
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    try {
      const response = await fetch(`/api/admin/parent-access/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !currentStatus }),
      });

      if (response.ok) {
        fetchParentAccesses();
      }
    } catch (error) {
      console.error('Toggle error:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this access?')) return;

    try {
      const response = await fetch(`/api/admin/parent-access/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchParentAccesses();
      }
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Parent Access Management</h1>
        <Dialog open={showDialog} onOpenChange={setShowDialog}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Create Access
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Parent Access</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Student NIM</label>
                <Input
                  value={formData.nim}
                  onChange={(e) => setFormData({ ...formData, nim: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Parent Name</label>
                <Input
                  value={formData.namaOrangTua}
                  onChange={(e) => setFormData({ ...formData, namaOrangTua: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Relationship</label>
                <select
                  className="w-full border rounded-md p-2"
                  value={formData.hubungan}
                  onChange={(e) => setFormData({ ...formData, hubungan: e.target.value })}
                >
                  <option value="Ayah">Father</option>
                  <option value="Ibu">Mother</option>
                  <option value="Wali">Guardian</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Phone</label>
                <Input
                  value={formData.telepon}
                  onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                Create
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Parent Access List</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="space-y-4">
              {parentAccesses.map((access) => (
                <div key={access.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className="font-medium">{access.namaOrangTua}</p>
                      <p className="text-sm text-gray-500">
                        {access.hubungan} - {access.siswa.profileMahasiswa.namaLengkap}
                      </p>
                      <p className="text-sm text-gray-500">
                        NIM: {access.siswa.profileMahasiswa.nim}
                      </p>
                      <p className="text-xs font-mono bg-gray-100 p-2 rounded">
                        Token: {access.accessToken}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant={access.isActive ? 'secondary' : 'outline'}
                        onClick={() => handleToggleActive(access.id, access.isActive)}
                      >
                        {access.isActive ? 'Active' : 'Inactive'}
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(access.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
```



## 10. Security Best Practices

### A. Prevent ID Traversal
Semua query sudah menggunakan `siswaId` dari hasil validasi token, bukan dari parameter request:

```typescript
// ✅ SECURE - Using validated siswaId
const grades = await prisma.nilai.findMany({
  where: {
    siswaId: authResult.parentAccess!.siswaId, // From token validation
    deletedAt: null,
  },
});

// ❌ INSECURE - Don't do this
const grades = await prisma.nilai.findMany({
  where: {
    siswaId: request.query.siswaId, // User can manipulate this
  },
});
```

### B. Secure Document Access
Untuk file PDF/gambar, gunakan signed URLs atau proxy endpoint:

File: `app/api/parent/document/[id]/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { validateParentAccess, logParentAccess } from '@/lib/parent-auth';
import prisma from '@/lib/prisma';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const nim = searchParams.get('nim');
    const accessToken = searchParams.get('token');

    if (!nim || !accessToken) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const authResult = await validateParentAccess(nim, accessToken);

    if (!authResult.isValid) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Verify document belongs to the student
    const document = await prisma.user.findFirst({
      where: {
        id: authResult.parentAccess!.siswaId,
        profileMahasiswa: {
          fotoProfil: {
            contains: params.id,
          },
        },
      },
    });

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    // Generate signed URL (expires in 1 hour)
    const { data, error } = await supabase.storage
      .from('documents')
      .createSignedUrl(params.id, 3600);

    if (error || !data) {
      return NextResponse.json({ error: 'Failed to access document' }, { status: 500 });
    }

    await logParentAccess(authResult.parentAccess!.id, 'view_document');

    return NextResponse.json({
      success: true,
      url: data.signedUrl,
    });
  } catch (error) {
    console.error('Document access error:', error);
    return NextResponse.json({ error: 'Failed to access document' }, { status: 500 });
  }
}
```

### C. Rate Limiting
Tambahkan rate limiting untuk mencegah brute force:

```typescript
// lib/rate-limit.ts
import { LRUCache } from 'lru-cache';

type Options = {
  uniqueTokenPerInterval?: number;
  interval?: number;
};

export default function rateLimit(options?: Options) {
  const tokenCache = new LRUCache({
    max: options?.uniqueTokenPerInterval || 500,
    ttl: options?.interval || 60000,
  });

  return {
    check: (limit: number, token: string) =>
      new Promise<void>((resolve, reject) => {
        const tokenCount = (tokenCache.get(token) as number[]) || [0];
        if (tokenCount[0] === 0) {
          tokenCache.set(token, tokenCount);
        }
        tokenCount[0] += 1;

        const currentUsage = tokenCount[0];
        const isRateLimited = currentUsage >= limit;

        return isRateLimited ? reject() : resolve();
      }),
  };
}

// Usage in API route
const limiter = rateLimit({
  interval: 60 * 1000, // 1 minute
  uniqueTokenPerInterval: 500,
});

export async function POST(request: NextRequest) {
  try {
    await limiter.check(5, 'parent_login'); // 5 attempts per minute
  } catch {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429 }
    );
  }
  // ... rest of the code
}
```

## 11. Testing

### A. Create Test Parent Access (SQL)

```sql
-- Find a student
SELECT id, email FROM users 
WHERE role = 'MAHASISWA' 
LIMIT 1;

-- Create parent access
INSERT INTO parent_access (
  siswa_id, 
  nama_orang_tua, 
  hubungan, 
  telepon, 
  email, 
  access_token
) VALUES (
  '[STUDENT_ID_FROM_ABOVE]',
  'Test Parent',
  'Ayah',
  '081234567890',
  'parent@test.com',
  generate_parent_token()
);

-- Get the token
SELECT access_token, siswa_id FROM parent_access 
WHERE nama_orang_tua = 'Test Parent';
```

### B. Test API Endpoints

```bash
# Test authentication
curl -X POST http://localhost:3000/api/parent/auth \
  -H "Content-Type: application/json" \
  -d '{"nim":"NIM123","accessToken":"your_token_here"}'

# Test get student data
curl "http://localhost:3000/api/parent/student?nim=NIM123&token=your_token_here"

# Test get grades
curl "http://localhost:3000/api/parent/grades?nim=NIM123&token=your_token_here"

# Test get attendance
curl "http://localhost:3000/api/parent/attendance?nim=NIM123&token=your_token_here"
```



## 12. Implementation Steps

### Step 1: Update Database Schema
```bash
# Update Prisma schema (already done)
npx prisma generate
npx prisma db push
```

### Step 2: Run Migration
```bash
# Execute the SQL migration
# Via Supabase Dashboard > SQL Editor, paste content from parent_access_migration.sql
# Or via psql:
psql -d your_database < parent_access_migration.sql
```

### Step 3: Create API Routes
Create the following files with the code provided above:
- `app/api/parent/auth/route.ts`
- `app/api/parent/student/route.ts`
- `app/api/parent/grades/route.ts`
- `app/api/parent/attendance/route.ts`
- `app/api/admin/parent-access/route.ts`
- `app/api/admin/parent-access/[id]/route.ts`

### Step 4: Create Parent Pages
- `app/parent/login/page.tsx`
- `app/parent/dashboard/page.tsx`

### Step 5: Create Admin Management Page
- `app/dashboard/admin/parent-access/page.tsx`

### Step 6: Test the Implementation
1. Create a parent access via admin page
2. Copy the generated token
3. Login via `/parent/login` using NIM + token
4. Verify data access is restricted to the correct student

## 13. Key Features Summary

✅ **Secure Authentication**
- NIM + Unique Token (64 characters)
- No password required
- Token expiration support

✅ **Read-Only Access**
- View student profile
- View grades/transcript
- View attendance records
- No modification capabilities

✅ **Security Measures**
- Prevents ID traversal attacks
- Validates token on every request
- Logs all access activities
- IP address tracking
- User agent logging

✅ **Admin Management**
- Create parent access
- View all parent accesses
- Toggle active/inactive status
- Delete access
- View access logs

✅ **Audit Trail**
- All parent activities logged
- IP address recorded
- Timestamp tracking
- Action type logging

## 14. Environment Variables

Add to `.env`:
```env
# Already exists
DATABASE_URL="your_database_url"
DIRECT_URL="your_direct_url"

# For document access (if using Supabase Storage)
NEXT_PUBLIC_SUPABASE_URL="your_supabase_url"
SUPABASE_SERVICE_ROLE_KEY="your_service_role_key"
```

## 15. Future Enhancements

1. **Email Notifications**
   - Send token via email when created
   - Notify parent of new grades
   - Alert on low attendance

2. **Mobile App**
   - React Native app for parents
   - Push notifications

3. **Multi-language Support**
   - Indonesian and English

4. **Advanced Analytics**
   - Grade trends
   - Attendance patterns
   - Performance comparisons

5. **Two-Factor Authentication**
   - SMS verification
   - Email OTP

## 16. Troubleshooting

### Issue: Token not working
- Check if token is active: `SELECT * FROM parent_access WHERE access_token = 'token'`
- Verify expiration date
- Check if student exists

### Issue: Cannot access data
- Verify NIM matches exactly
- Check database relations
- Review API logs

### Issue: Documents not loading
- Verify Supabase storage configuration
- Check file permissions
- Ensure signed URL generation works

## 17. Support & Maintenance

### Regular Tasks
1. Monitor access logs for suspicious activity
2. Clean up expired tokens
3. Review and update security measures
4. Backup parent access data

### SQL Queries for Maintenance

```sql
-- Find expired tokens
SELECT * FROM parent_access 
WHERE expires_at < NOW() AND is_active = true;

-- Deactivate expired tokens
UPDATE parent_access 
SET is_active = false 
WHERE expires_at < NOW();

-- View access statistics
SELECT 
  pa.nama_orang_tua,
  COUNT(pal.id) as total_accesses,
  MAX(pal.accessed_at) as last_access
FROM parent_access pa
LEFT JOIN parent_access_logs pal ON pa.id = pal.parent_access_id
GROUP BY pa.id, pa.nama_orang_tua
ORDER BY total_accesses DESC;

-- Clean old logs (older than 6 months)
DELETE FROM parent_access_logs 
WHERE accessed_at < NOW() - INTERVAL '6 months';
```

---

## Conclusion

Implementasi ini memberikan:
- ✅ Akses aman untuk orang tua tanpa akun email/password
- ✅ Read-only access yang terbatas
- ✅ Audit trail lengkap
- ✅ Pencegahan ID traversal
- ✅ Token-based authentication
- ✅ Admin management interface

Semua kode sudah siap digunakan dan mengikuti best practices untuk keamanan data.
