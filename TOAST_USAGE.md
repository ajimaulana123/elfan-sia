# Toast Notification System - Panduan Penggunaan

Sistem notifikasi toast global telah ditambahkan ke aplikasi untuk menampilkan pesan success, error, warning, dan info di semua halaman.

## Setup

Toast Provider sudah ditambahkan di `app/layout.tsx`, jadi toast dapat digunakan di semua komponen client-side.

## Cara Menggunakan

### 1. Import useToast Hook

```tsx
'use client'

import { useToast } from '@/components/ui/toast'
```

### 2. Gunakan Hook di Component

```tsx
export default function MyComponent() {
  const { showToast } = useToast()
  
  // ... rest of component
}
```

### 3. Tampilkan Toast

```tsx
// Success Toast
showToast('success', 'Data berhasil disimpan!')

// Error Toast
showToast('error', 'Gagal menyimpan data')

// Warning Toast
showToast('warning', 'Perhatian: Data akan dihapus')

// Info Toast
showToast('info', 'Informasi penting')
```

## Contoh Implementasi

### Create Operation

```tsx
const handleCreate = async (data: any) => {
  try {
    const response = await fetch('/api/resource/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    const result = await response.json()

    if (result.success) {
      showToast('success', 'Data berhasil ditambahkan!')
      router.refresh()
    } else {
      showToast('error', result.message || 'Gagal menambahkan data')
    }
  } catch (error) {
    showToast('error', 'Terjadi kesalahan saat menambahkan data')
  }
}
```

### Update Operation

```tsx
const handleUpdate = async (id: string, data: any) => {
  try {
    const response = await fetch(`/api/resource/update`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...data }),
    })

    const result = await response.json()

    if (result.success) {
      showToast('success', 'Data berhasil diperbarui!')
      router.refresh()
    } else {
      showToast('error', result.message || 'Gagal memperbarui data')
    }
  } catch (error) {
    showToast('error', 'Terjadi kesalahan saat memperbarui data')
  }
}
```

### Delete Operation

```tsx
const handleDelete = async (id: string, name: string) => {
  if (!confirm(`Apakah Anda yakin ingin menghapus "${name}"?`)) {
    return
  }

  try {
    const response = await fetch(`/api/resource/delete?id=${id}`, {
      method: 'DELETE',
    })

    const result = await response.json()

    if (result.success) {
      showToast('success', 'Data berhasil dihapus!')
      router.refresh()
    } else {
      showToast('error', result.message || 'Gagal menghapus data')
    }
  } catch (error) {
    showToast('error', 'Terjadi kesalahan saat menghapus data')
  }
}
```

### Validation Error

```tsx
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  
  if (!formData.name) {
    showToast('warning', 'Nama harus diisi!')
    return
  }
  
  if (!formData.email) {
    showToast('warning', 'Email harus diisi!')
    return
  }
  
  // Continue with submission
}
```

## Fitur Toast

- **Auto-dismiss**: Toast otomatis hilang setelah 5 detik
- **Manual close**: User dapat menutup toast dengan klik tombol X
- **Multiple toasts**: Dapat menampilkan beberapa toast sekaligus
- **Animated**: Smooth slide-down animation
- **Responsive**: Posisi fixed di top-right, responsive di mobile
- **Styled**: Gradient background dengan icon yang sesuai tipe

## Tipe Toast

1. **success** (hijau): Untuk operasi yang berhasil
2. **error** (merah): Untuk error atau kegagalan
3. **warning** (kuning): Untuk peringatan
4. **info** (biru): Untuk informasi umum

## Best Practices

1. Gunakan pesan yang jelas dan spesifik
2. Gunakan tipe toast yang sesuai dengan konteks
3. Jangan terlalu panjang, maksimal 1-2 kalimat
4. Untuk error, sertakan informasi yang membantu user memahami masalah
5. Untuk success, konfirmasi aksi yang telah dilakukan

## Contoh Pesan yang Baik

✅ **Good:**
- "Data mahasiswa berhasil ditambahkan!"
- "Gagal menyimpan: Email sudah terdaftar"
- "Profile berhasil diperbarui!"
- "Mata kuliah berhasil dihapus!"

❌ **Bad:**
- "Success" (terlalu umum)
- "Error occurred" (tidak informatif)
- "Something went wrong" (tidak spesifik)
- "Data berhasil disimpan ke database dengan ID 12345..." (terlalu teknis)
