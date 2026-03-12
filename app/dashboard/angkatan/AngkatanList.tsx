'use client';

import { useState } from 'react';
import { Pencil, Trash2, Users, Calendar } from 'lucide-react';

interface DwiWulan {
  id: string;
  dwiWulanKe: number;
  nama: string;
  status: string;
}

interface SemesterAngkatan {
  id: string;
  nama: string;
  dwi_wulan: DwiWulan[];
}

interface Angkatan {
  id: string;
  tahun: number;
  angkatanKe: number;
  kode: string;
  nama: string | null;
  tanggalMulai: string;
  tanggalSelesai: string | null;
  status: string;
  keterangan: string | null;
  semester_angkatan: SemesterAngkatan[];
  _count: {
    profile_mahasiswa: number;
  };
}

interface AngkatanListProps {
  angkatanList: Angkatan[];
  onEdit: (angkatan: Angkatan) => void;
  onDelete: (id: string) => void;
  onRefresh: () => void;
}

export default function AngkatanList({ angkatanList, onEdit, onDelete, onRefresh }: AngkatanListProps) {
  const getStatusBadge = (status: string) => {
    const styles = {
      AKTIF: 'bg-green-100 text-green-700',
      SELESAI: 'bg-gray-100 text-gray-700',
      DITUNDA: 'bg-yellow-100 text-yellow-700',
    };
    return styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-700';
  };

  const getDwiWulanStatus = (dwiWulanList: DwiWulan[]) => {
    const aktif = dwiWulanList.filter(dw => dw.status === 'AKTIF').length;
    const selesai = dwiWulanList.filter(dw => dw.status === 'SELESAI').length;
    const belum = dwiWulanList.filter(dw => dw.status === 'BELUM_MULAI').length;
    
    return { aktif, selesai, belum, total: dwiWulanList.length };
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="space-y-4">
      {angkatanList.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500">No angkatan data available</p>
        </div>
      ) : (
        angkatanList.map((angkatan) => {
          const allDwiWulan = angkatan.semester_angkatan.flatMap(s => s.dwi_wulan);
          const dwiWulanStatus = getDwiWulanStatus(allDwiWulan);

          return (
            <div
              key={angkatan.id}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {angkatan.nama || `Angkatan ${angkatan.tahun} Batch ${angkatan.angkatanKe}`}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(angkatan.status)}`}>
                      {angkatan.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {formatDate(angkatan.tanggalMulai)} - {formatDate(angkatan.tanggalSelesai)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{angkatan._count.profile_mahasiswa} students</span>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600">
                    <p className="mb-1">
                      <span className="font-medium">Code:</span> {angkatan.kode}
                    </p>
                    <p className="mb-2">
                      <span className="font-medium">Semester:</span> {angkatan.semester_angkatan.length}
                    </p>
                    
                    {allDwiWulan.length > 0 && (
                      <div className="flex items-center gap-2 mt-2">
                        <span className="font-medium">Dwi Wulan:</span>
                        <div className="flex gap-2">
                          {dwiWulanStatus.selesai > 0 && (
                            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                              {dwiWulanStatus.selesai} Completed
                            </span>
                          )}
                          {dwiWulanStatus.aktif > 0 && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                              {dwiWulanStatus.aktif} Active
                            </span>
                          )}
                          {dwiWulanStatus.belum > 0 && (
                            <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                              {dwiWulanStatus.belum} Upcoming
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {angkatan.keterangan && (
                    <p className="text-sm text-gray-500 mt-2 italic">{angkatan.keterangan}</p>
                  )}
                </div>

                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => onEdit(angkatan)}
                    className="p-2 text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50 rounded transition-colors"
                    title="Edit"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to delete this angkatan?')) {
                        onDelete(angkatan.id);
                      }
                    }}
                    className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
