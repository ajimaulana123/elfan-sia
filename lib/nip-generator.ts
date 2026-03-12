import prisma from './prisma'

export async function generateNIP(): Promise<string> {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const prefix = `${year}.${month}.${day}.`

  const lastProfile = await prisma.profile_staff.findFirst({
    where: {
      nip: {
        not: null,
      },
    },
    orderBy: {
      nip: 'desc',
    },
  })

  let sequence = 1
  if (lastProfile && lastProfile.nip) {
    const parts = lastProfile.nip.split('.')
    if (parts.length === 4) {
      const lastSequence = parseInt(parts[3])
      if (!isNaN(lastSequence)) {
        sequence = lastSequence + 1
      }
    }
  }

  const sequenceStr = String(sequence).padStart(5, '0')
  return `${prefix}${sequenceStr}`
}

export function validateNIPFormat(nip: string): boolean {
  const nipRegex = /^\d{4}\.\d{2}\.\d{2}\.\d{5}$/
  return nipRegex.test(nip)
}

export function parseNIP(nip: string): { year: string; month: string; day: string; sequence: string } | null {
  if (!validateNIPFormat(nip)) {
    return null
  }
  const parts = nip.split('.')
  return {
    year: parts[0],
    month: parts[1],
    day: parts[2],
    sequence: parts[3],
  }
}
