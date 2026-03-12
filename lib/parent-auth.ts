import prisma from '@/lib/prisma';
import { headers } from 'next/headers';
import crypto from 'crypto';

export interface ParentAuthResult {
  isValid: boolean;
  parentAccess?: {
    id: string;
    siswaId: string;
    namaOrangTua: string;
    hubungan: string;
  };
  error?: string;
}

/**
 * Generate a secure random token for parent access
 */
export function generateParentToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Generate token from date of birth
 * Format: DDMMYYYY (e.g., 15082005)
 */
export function generateTokenFromDOB(dateOfBirth: Date | string): string {
  const date = typeof dateOfBirth === 'string' ? new Date(dateOfBirth) : dateOfBirth;
  
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  
  return `${day}${month}${year}`;
}

/**
 * Validate parent access token and NIM
 */
export async function validateParentAccess(
  nim: string,
  accessToken: string
): Promise<ParentAuthResult> {
  try {
    console.log('[validateParentAccess] Starting validation:', { nim, tokenLength: accessToken.length });

    // Find student by NIM
    const siswa = await prisma.users.findFirst({
      where: {
        role: 'MAHASISWA',
        profile_mahasiswa: {
          nim: nim,
        },
      },
      select: {
        id: true,
      },
    });

    console.log('[validateParentAccess] Student found:', { found: !!siswa, siswa_id: siswa?.id });

    if (!siswa) {
      return {
        isValid: false,
        error: 'Student not found',
      };
    }

    // Find parent access with matching token and student ID
    const parentAccess = await prisma.parent_access.findFirst({
      where: {
        siswa_id: siswa.id,
        access_token: accessToken,
        is_active: true,
        OR: [
          { expires_at: null },
          { expires_at: { gt: new Date() } },
        ],
      },
      select: {
        id: true,
        siswa_id: true,
        nama_orang_tua: true,
        hubungan: true,
      },
    });

    console.log('[validateParentAccess] Parent access found:', { 
      found: !!parentAccess, 
      parentId: parentAccess?.id 
    });

    if (!parentAccess) {
      return {
        isValid: false,
        error: 'Invalid or expired access token',
      };
    }

    // Update last access time
    await prisma.parent_access.update({
      where: { id: parentAccess.id },
      data: { last_access_at: new Date() },
    });

    return {
      isValid: true,
      parentAccess: {
        id: parentAccess.id,
        siswaId: parentAccess.siswa_id,
        namaOrangTua: parentAccess.nama_orang_tua,
        hubungan: parentAccess.hubungan,
      },
    };
  } catch (error) {
    console.error('[validateParentAccess] Error:', error);
    return {
      isValid: false,
      error: 'Authentication failed',
    };
  }
}

/**
 * Log parent access activity
 */
export async function logParentAccess(
  parentAccessId: string,
  action: string
): Promise<void> {
  try {
    const headersList = await headers();
    const ipAddress = headersList.get('x-forwarded-for') || 
                     headersList.get('x-real-ip') || 
                     'unknown';
    const userAgent = headersList.get('user-agent') || 'unknown';

    await prisma.parent_access_logs.create({
      data: {
        id: crypto.randomUUID(),
        parent_access_id: parentAccessId,
        action,
        ip_address: ipAddress,
        user_agent: userAgent,
      },
    });
  } catch (error) {
    console.error('Failed to log parent access:', error);
  }
}

/**
 * Get student data by parent access (secure)
 */
export async function getStudentDataForParent(siswaId: string) {
  try {
    console.log('[getStudentDataForParent] Fetching data for siswa_id:', siswaId);
    
    const studentData = await prisma.users.findUnique({
      where: {
        id: siswaId,
        role: 'MAHASISWA',
      },
      select: {
        id: true,
        email: true,
        profile_mahasiswa: {
          select: {
            nim: true,
            namaLengkap: true,
            telepon: true,
            jenisKelamin: true,
            tempatLahir: true,
            tanggalLahir: true,
            angkatanString: true,
            semester: true,
            statusMahasiswa: true,
            fotoProfil: true,
            alamat: true,
            prodis: {
              select: {
                nama: true,
                jenjang: true,
              },
            },
          },
        },
      },
    });

    console.log('[getStudentDataForParent] Result:', { 
      found: !!studentData,
      hasProfile: !!studentData?.profile_mahasiswa,
      nim: studentData?.profile_mahasiswa?.nim
    });

    return studentData;
  } catch (error) {
    console.error('[getStudentDataForParent] Error:', error);
    throw error;
  }
}
