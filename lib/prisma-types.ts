// This file forces TypeScript to use the correct Prisma types
// Import this in files that use Prisma to ensure type safety

import { PrismaClient } from '@prisma/client'

export type MataKuliah = {
  id: string
  nama: string
  sks: number | null
  deskripsi: string | null
  status: boolean
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
}

export type MataKuliahProdi = {
  id: string
  mataKuliahId: string
  prodiId: string
  code: string
  blokKe: string | null
  status: boolean
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
}

export type PengajaranMataKuliah = {
  id: string
  guruId: string
  mataKuliahId: string | null
  mataKuliahProdiId: string | null
  semester: string | null
  tahunAjaran: string | null
  jumlahSiswa: number
  keterangan: string | null
  status: boolean
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
}

// Re-export PrismaClient
export { PrismaClient }
