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
    const siswa = await prisma.user.findFirst({
      where: {
        role: 'MAHASISWA',
        profileMahasiswa: {
          nim: nim,
        },
      },
      select: {
        id: true,
      },
    });

    console.log('[validateParentAccess] Student found:', { found: !!siswa, siswaId: siswa?.id });

    if (!siswa) {
      return {
        isValid: false,
        error: 'Student not found',
      };
    }

    // Find parent access with matching token and student ID
    const parentAccess = await prisma.parentAccess.findFirst({
      where: {
        siswaId: siswa.id,
        accessToken: accessToken,
        isActive: true,
        OR: [
          { expiresAt: null },
          { expiresAt: { gt: new Date() } },
        ],
      },
      select: {
        id: true,
        siswaId: true,
        namaOrangTua: true,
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
    await prisma.parentAccess.update({
      where: { id: parentAccess.id },
      data: { lastAccessAt: new Date() },
    });

    return {
      isValid: true,
      parentAccess,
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

    await prisma.parentAccessLog.create({
      data: {
        parentAccessId,
        action,
        ipAddress,
        userAgent,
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
  return await prisma.user.findUnique({
    where: {
      id: siswaId,
      role: 'MAHASISWA',
    },
    select: {
      id: true,
      email: true,
      profileMahasiswa: {
        select: {
          nim: true,
          namaLengkap: true,
          telepon: true,
          jenisKelamin: true,
          tempatLahir: true,
          tanggalLahir: true,
          angkatan: true,
          semester: true,
          statusMahasiswa: true,
          fotoProfil: true,
          prodi: {
            select: {
              nama: true,
              jenjang: true,
            },
          },
        },
      },
    },
  });
}
