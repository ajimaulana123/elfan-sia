'use client';

import { useState, useEffect } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import AngkatanList from './AngkatanList';
import AngkatanForm from './AngkatanForm';

export default function AngkatanPage() {
  const [angkatanList, setAngkatanList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedAngkatan, setSelectedAngkatan] = useState(null);

  const fetchAngkatan = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/angkatan');
      const data = await response.json();
      
      if (data.success) {
        setAngkatanList(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch angkatan:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAngkatan();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/angkatan/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchAngkatan();
      }
    } catch (error) {
      console.error('Failed to delete angkatan:', error);
    }
  };

  const handleEdit = (angkatan: any) => {
    setSelectedAngkatan(angkatan);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedAngkatan(null);
  };

  const handleSuccess = () => {
    fetchAngkatan();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 backdrop-blur-sm bg-white/90 rounded-2xl shadow-lg border border-white/20 p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Angkatan Management
                </h1>
                <p className="text-gray-600 mt-1 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Manage academic cohorts and their semester periods
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={fetchAngkatan}
                className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-gray-50 text-gray-700 rounded-xl border-2 border-gray-200 hover:border-blue-300 transition-all shadow-sm hover:shadow-md font-medium"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl transition-all shadow-lg hover:shadow-xl font-medium transform hover:-translate-y-0.5"
              >
                <Plus className="w-4 h-4" />
                Add Angkatan
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading angkatan data...</p>
            </div>
          </div>
        ) : (
          <AngkatanList
            angkatanList={angkatanList}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onRefresh={fetchAngkatan}
          />
        )}
      </div>

      {showForm && (
        <AngkatanForm
          angkatan={selectedAngkatan}
          onClose={handleCloseForm}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  );
}
