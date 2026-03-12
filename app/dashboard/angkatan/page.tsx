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
    <div className="p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Angkatan Management</h1>
            <p className="text-gray-600 mt-1">
              Manage academic cohorts and their semester periods
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={fetchAngkatan}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Angkatan
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <AngkatanList
          angkatanList={angkatanList}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onRefresh={fetchAngkatan}
        />
      )}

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
