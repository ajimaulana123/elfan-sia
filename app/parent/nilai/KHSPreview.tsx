'use client';

import { useState } from 'react';

interface CourseData {
  no: number;
  materi: string;
  kkm: number;
  nilai: number;
  keterangan: string;
}

interface KHSPreviewProps {
  studentName: string;
  studentNIM: string;
  studentTTL: string;
  dwiWulanName: string;
  courses: CourseData[];
}

export default function KHSPreview({ 
  studentName, 
  studentNIM,
  studentTTL,
  dwiWulanName,
  courses 
}: KHSPreviewProps) {
  const [isOpen, setIsOpen] = useState(false);

  const totalNilai = courses.reduce((sum, c) => sum + c.nilai, 0);
  const avgNilai = courses.length > 0 ? (totalNilai / courses.length).toFixed(1) : '0';

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        Preview
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">KHS Preview</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 p-2 rounded"
              >
                ✕
              </button>
            </div>

            <div className="p-8 space-y-6">
              {/* Top Bar */}
              <div className="border-b-4 border-blue-600 pb-4">
                {/* Logo and Title */}
                <div className="text-center mb-4">
                  <h3 className="text-2xl font-bold text-blue-600">ELFAN AI ACADEMY</h3>
                  <p className="text-sm text-gray-600">Pendidikan Vokasi Berbasis Adab & AI</p>
                  <p className="text-xs text-gray-500 mt-1">Jl. Semenarejo Gg. Melon No.05 RT/RW 08/21</p>
                  <p className="text-xs text-gray-500">Kel. Cemani Kec. Grogol Kab. Sukoharjo Jawa Tengah</p>
                </div>

                {/* Report Title */}
                <div className="text-center space-y-1">
                  <p className="text-lg font-bold">LAPORAN HASIL ASSESMENT</p>
                  <p className="text-base font-semibold">ELFAN AI ACADEMY</p>
                  <p className="text-base font-semibold">Periodik {dwiWulanName}</p>
                </div>
              </div>

              {/* Student Info */}
              <div className="space-y-2 text-sm">
                <div className="flex">
                  <span className="font-semibold w-24">Nama</span>
                  <span className="w-4">:</span>
                  <span className="flex-1">{studentName}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-24">NIM</span>
                  <span className="w-4">:</span>
                  <span className="flex-1">{studentNIM}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-24">TTL</span>
                  <span className="w-4">:</span>
                  <span className="flex-1">{studentTTL}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-24">Periodik</span>
                  <span className="w-4">:</span>
                  <span className="flex-1">{dwiWulanName}</span>
                </div>
              </div>

              {/* Section Title */}
              <div>
                <h4 className="font-bold text-sm mb-3">A. Uji Kompetensi</h4>

                {/* Table */}
                <div className="border border-gray-400">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-300 border-b border-gray-400">
                        <th className="border-r border-gray-400 p-2 text-center font-bold w-10">No</th>
                        <th className="border-r border-gray-400 p-2 text-left font-bold">Materi</th>
                        <th className="border-r border-gray-400 p-2 text-center font-bold w-16">KKM</th>
                        <th className="border-r border-gray-400 p-2 text-center font-bold w-16">Nilai</th>
                        <th className="p-2 text-left font-bold">Keterangan</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.map((course) => (
                        <tr key={course.no} className="border-b border-gray-400 hover:bg-gray-50">
                          <td className="border-r border-gray-400 p-2 text-center">{course.no}</td>
                          <td className="border-r border-gray-400 p-2">{course.materi}</td>
                          <td className="border-r border-gray-400 p-2 text-center">{course.kkm}</td>
                          <td className="border-r border-gray-400 p-2 text-center font-semibold">{course.nilai}</td>
                          <td className="p-2">{course.keterangan}</td>
                        </tr>
                      ))}
                      {/* Total Row */}
                      <tr className="bg-gray-200 border-b border-gray-400 font-bold">
                        <td colSpan={3} className="border-r border-gray-400 p-2 text-right">Jumlah</td>
                        <td className="border-r border-gray-400 p-2 text-center">{totalNilai}</td>
                        <td className="p-2"></td>
                      </tr>
                      {/* Average Row */}
                      <tr className="bg-gray-200 font-bold">
                        <td colSpan={3} className="border-r border-gray-400 p-2 text-right">Rata-rata</td>
                        <td className="border-r border-gray-400 p-2 text-center">{avgNilai}</td>
                        <td className="p-2"></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Footer Info */}
              <div className="border-t pt-4 text-xs text-gray-600 space-y-1">
                <p>www.elfanaiacacemy.com</p>
                <p>elfanaiacacemy</p>
                <p>0823-3888-1575</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
