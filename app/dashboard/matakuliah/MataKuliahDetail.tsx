'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'

type MataKuliah = {
  id: string
  nama: string
  sks: number | null
  deskripsi: string | null
  status: boolean
  createdAt: Date
  updatedAt: Date
  mata_kuliah_prodi?: {
    id: string
    code: string
    blokKe: string | null
    prodis: {
      id: string
      code: string | null
      nama: string
      jenjang: string
    }
    pengajaran_mata_kuliah: {
      users: {
        id: string
        email: string
        profile_staff: {
          namaLengkap: string | null
        } | null
      }
    }[]
  }[]
}

export default function MataKuliahDetail({
  mataKuliah,
  onClose
}: {
  mataKuliah: MataKuliah
  onClose: () => void
}) {
  return (
    <Card className="border border-gray-200 bg-white shadow-sm">
      <CardHeader className="border-b border-gray-200 bg-gray-50 py-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Detail Mata Kuliah
          </CardTitle>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg p-2 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        {/* Basic Info */}
        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{mataKuliah.nama}</h2>
              {mataKuliah.deskripsi && (
                <p className="text-gray-700 leading-relaxed">{mataKuliah.deskripsi}</p>
              )}
            </div>
            <Badge 
              className={`${
                mataKuliah.status 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-gray-100 text-gray-600'
              } px-3 py-1.5 font-medium text-sm border-0`}
            >
              {mataKuliah.status ? 'Active' : 'Inactive'}
            </Badge>
          </div>

          {mataKuliah.sks && (
            <div className="flex items-center gap-2 text-blue-700">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-bold text-lg">{mataKuliah.sks} SKS</span>
            </div>
          )}
        </div>

        {/* Program Studi */}
        {mataKuliah.mata_kuliah_prodi && mataKuliah.mata_kuliah_prodi.length > 0 ? (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <h3 className="text-lg font-bold text-gray-900">Program Studi</h3>
              <span className="text-sm text-gray-500">({mataKuliah.mata_kuliah_prodi.length} prodi)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mataKuliah.mata_kuliah_prodi.map((mkp) => (
                <div key={mkp.id} className="bg-white rounded-lg p-5 border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{mkp.prodis.nama}</h4>
                      <p className="text-sm text-gray-500">{mkp.prodis.jenjang}</p>
                    </div>
                    <span className="font-mono font-bold text-white bg-blue-600 px-3 py-1.5 rounded text-sm">
                      {mkp.code}
                    </span>
                  </div>

                  {mkp.blokKe && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-3 bg-gray-50 rounded p-2 border border-gray-200">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                      <span className="font-semibold">Blok Dwi Wulan:</span>
                      <span>{mkp.blokKe}</span>
                    </div>
                  )}

                  {mkp.pengajaran_mata_kuliah && mkp.pengajaran_mata_kuliah.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Guru Pengajar:
                      </div>
                      <ul className="space-y-1">
                        {mkp.pengajaran_mata_kuliah.map((p, idx) => (
                          <li key={idx} className="text-sm text-gray-700 flex items-center gap-2 bg-gray-50 rounded p-2 border border-gray-200">
                            <svg className="w-3 h-3 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            {p.users.profile_staff?.namaLengkap || p.users.email}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-yellow-50 rounded-lg p-6 text-center border border-yellow-200">
            <svg className="w-12 h-12 text-yellow-600 mx-auto mb-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <p className="text-yellow-800 font-semibold">
              Mata kuliah ini belum terhubung dengan program studi
            </p>
          </div>
        )}

        {/* Metadata */}
        <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600 border border-gray-200">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-semibold">Created:</span> {new Date(mataKuliah.createdAt).toLocaleDateString('id-ID')}
            </div>
            <div>
              <span className="font-semibold">Updated:</span> {new Date(mataKuliah.updatedAt).toLocaleDateString('id-ID')}
            </div>
          </div>
        </div>

        {/* Close Button */}
        <Button
          onClick={onClose}
          variant="outline"
          className="w-full"
        >
          Close
        </Button>
      </CardContent>
    </Card>
  )
}
