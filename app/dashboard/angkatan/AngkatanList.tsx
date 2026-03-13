'use client';

import { useState } from 'react';
import { Pencil, Trash2, Users, Calendar } from 'lucide-react';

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
  _count: {
    profile_mahasiswa: number;
  };
  _dwiWulanCount?: number;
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
        <div className="backdrop-blur-sm bg-white/90 rounded-2xl border-2 border-dashed border-gray-300 p-12 text-center">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <p className="text-gray-500 text-lg">No angkatan data available</p>
          <p className="text-gray-400 text-sm mt-1">Create your first angkatan to get started</p>
        </div>
      ) : (
        angkatanList.map((angkatan) => {
          const dwiWulanCount = angkatan._dwiWulanCount || 0;

          return (
            <div
              key={angkatan.id}
              className="backdrop-blur-sm bg-white/90 border-2 border-gray-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
                      {angkatan.tahun.toString().slice(-2)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {angkatan.nama || `Angkatan ${angkatan.tahun} Batch ${angkatan.angkatanKe}`}
                      </h3>
                      <p className="text-sm text-gray-600">Code: {angkatan.kode}</p>
                    </div>
                    <span className={`ml-auto px-4 py-1.5 rounded-full text-sm font-semibold ${getStatusBadge(angkatan.status)}`}>
                      {angkatan.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-3 border border-blue-200">
                      <p className="text-xs text-blue-600 font-semibold mb-1">Period</p>
                      <p className="text-sm font-bold text-blue-900">
                        {formatDate(angkatan.tanggalMulai)} - {formatDate(angkatan.tanggalSelesai)}
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-3 border border-green-200">
                      <p className="text-xs text-green-600 font-semibold mb-1">Students</p>
                      <p className="text-sm font-bold text-green-900">{angkatan._count.profile_mahasiswa}</p>
                    </div>
                    <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-3 border border-orange-200">
                      <p className="text-xs text-orange-600 font-semibold mb-1">Dwi Wulan</p>
                      <p className="text-sm font-bold text-orange-900">{dwiWulanCount}</p>
                    </div>
                  </div>

                  {dwiWulanCount > 0 && (
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm font-semibold text-gray-700">Dwi Wulan Status:</span>
                      <div className="flex gap-2 flex-wrap">
                        <span className="text-xs bg-gray-200 text-gray-800 px-3 py-1 rounded-full font-medium">
                          Total: {dwiWulanCount}
                        </span>
                      </div>
                    </div>
                  )}

                  {angkatan.keterangan && (
                    <p className="text-sm text-gray-600 italic bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
                      📝 {angkatan.keterangan}
                    </p>
                  )}
                </div>

                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => onEdit(angkatan)}
                    className="p-2.5 text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50 rounded-lg transition-all border border-yellow-200 hover:border-yellow-300 shadow-sm hover:shadow-md"
                    title="Edit"
                  >
                    <Pencil className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to delete this angkatan?')) {
                        onDelete(angkatan.id);
                      }
                    }}
                    className="p-2.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all border border-red-200 hover:border-red-300 shadow-sm hover:shadow-md"
                    title="Delete"
                  >
                    <Trash2 className="w-5 h-5" />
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
