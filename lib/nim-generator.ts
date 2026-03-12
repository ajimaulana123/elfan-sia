import prisma from './prisma'

export async function generateNIM(angkatan: string = '15'): Promise<string> {
  const now = new Date()
  const year = now.getFullYear().toString().slice(-2)
  const prefix = `${year}.${angkatan}.`

  const lastProfile = await prisma.profile_mahasiswa.findFirst({
    where: {
      nim: {
        startsWith: prefix,
      },
    },
    orderBy: {
      nim: 'desc',
    },
  })

  let sequence = 1
  if (lastProfile && lastProfile.nim) {
    const parts = lastProfile.nim.split('.')
    if (parts.length === 3) {
      const lastSequence = parseInt(parts[2])
      if (!isNaN(lastSequence)) {
        sequence = lastSequence + 1
      }
    }
  }

  const sequenceStr = String(sequence).padStart(5, '0')
  return `${prefix}${sequenceStr}`
}

export function validateNIMFormat(nim: string): boolean {
  const nimRegex = /^\d{2}\.\d{2}\.\d{5}$/
  return nimRegex.test(nim)
}

export function parseNIM(nim: string): { year: string; angkatan: string; sequence: string } | null {
  if (!validateNIMFormat(nim)) {
    return null
  }
  const parts = nim.split('.')
  return {
    year: parts[0],
    angkatan: parts[1],
    sequence: parts[2],
  }
}
