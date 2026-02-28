'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ParentAccess {
  id: string;
  namaOrangTua: string;
  hubungan: string;
  accessToken: string;
  isActive: boolean;
  siswa: {
    profileMahasiswa: {
      nim: string;
      namaLengkap: string;
    };
  };
}

export default function ParentAccessManagement() {
  const [parentAccesses, setParentAccesses] = useState<ParentAccess[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nim: '',
    namaOrangTua: '',
    hubungan: 'Ayah',
    telepon: '',
    email: '',
    useDOB: true, // Default menggunakan tanggal lahir
  });

  useEffect(() => {
    fetchParentAccesses();
  }, []);

  const fetchParentAccesses = async () => {
    try {
      const response = await fetch('/api/admin/parent-access');
      const data = await response.json();
      if (data.success) {
        setParentAccesses(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/admin/parent-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert(`Access created!\n\nToken: ${data.data.accessToken}\n\nPlease save this token securely.`);
        setShowForm(false);
        fetchParentAccesses();
        setFormData({
          nim: '',
          namaOrangTua: '',
          hubungan: 'Ayah',
          telepon: '',
          email: '',
          useDOB: true,
        });
      } else {
        alert(data.error || 'Failed to create access');
      }
    } catch (error) {
      console.error('Create error:', error);
      alert('Failed to create access');
    }
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    try {
      const response = await fetch(`/api/admin/parent-access/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !currentStatus }),
      });

      if (response.ok) {
        fetchParentAccesses();
      }
    } catch (error) {
      console.error('Toggle error:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this access?')) return;

    try {
      const response = await fetch(`/api/admin/parent-access/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchParentAccesses();
      }
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Parent Access Management</h1>
        <Button 
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : 'Create Access'}
        </Button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Create Parent Access</h2>
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Student NIM</label>
              <Input
                value={formData.nim}
                onChange={(e) => setFormData({ ...formData, nim: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Parent Name</label>
              <Input
                value={formData.namaOrangTua}
                onChange={(e) => setFormData({ ...formData, namaOrangTua: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Relationship</label>
              <select
                className="w-full border rounded-md p-2"
                value={formData.hubungan}
                onChange={(e) => setFormData({ ...formData, hubungan: e.target.value })}
              >
                <option value="Ayah">Father</option>
                <option value="Ibu">Mother</option>
                <option value="Wali">Guardian</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Phone</label>
              <Input
                value={formData.telepon}
                onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="useDOB"
                checked={formData.useDOB}
                onChange={(e) => setFormData({ ...formData, useDOB: e.target.checked })}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <label htmlFor="useDOB" className="text-sm font-medium">
                Use student&apos;s date of birth as token (DDMMYYYY)
              </label>
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                Create
              </Button>
              <Button 
                type="button"
                onClick={() => setShowForm(false)}
                variant="outline"
                className="border-gray-300 hover:bg-gray-50"
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Parent Access List</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="space-y-4">
            {parentAccesses.map((access) => (
              <div key={access.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="font-medium">{access.namaOrangTua}</p>
                    <p className="text-sm text-gray-500">
                      {access.hubungan} - {access.siswa.profileMahasiswa.namaLengkap}
                    </p>
                    <p className="text-sm text-gray-500">
                      NIM: {access.siswa.profileMahasiswa.nim}
                    </p>
                    <p className="text-xs font-mono bg-gray-100 p-2 rounded">
                      Token: {access.accessToken}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={access.isActive ? 'secondary' : 'outline'}
                      onClick={() => handleToggleActive(access.id, access.isActive)}
                    >
                      {access.isActive ? 'Active' : 'Inactive'}
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(access.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
