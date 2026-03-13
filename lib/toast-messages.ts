/**
 * Toast Message Templates
 * 
 * File ini berisi template pesan toast yang konsisten untuk digunakan di seluruh aplikasi.
 * Gunakan fungsi-fungsi ini untuk memastikan pesan yang konsisten dan user-friendly.
 */

export const toastMessages = {
  // Success Messages
  success: {
    create: (entity: string) => `${entity} berhasil ditambahkan!`,
    update: (entity: string) => `${entity} berhasil diperbarui!`,
    delete: (entity: string) => `${entity} berhasil dihapus!`,
    save: (entity: string) => `${entity} berhasil disimpan!`,
    upload: (entity: string) => `${entity} berhasil diunggah!`,
    send: (entity: string) => `${entity} berhasil dikirim!`,
    approve: (entity: string) => `${entity} berhasil disetujui!`,
    reject: (entity: string) => `${entity} berhasil ditolak!`,
    activate: (entity: string) => `${entity} berhasil diaktifkan!`,
    deactivate: (entity: string) => `${entity} berhasil dinonaktifkan!`,
  },

  // Error Messages
  error: {
    create: (entity: string) => `Gagal menambahkan ${entity}`,
    update: (entity: string) => `Gagal memperbarui ${entity}`,
    delete: (entity: string) => `Gagal menghapus ${entity}`,
    save: (entity: string) => `Gagal menyimpan ${entity}`,
    upload: (entity: string) => `Gagal mengunggah ${entity}`,
    send: (entity: string) => `Gagal mengirim ${entity}`,
    load: (entity: string) => `Gagal memuat ${entity}`,
    fetch: (entity: string) => `Gagal mengambil data ${entity}`,
    network: 'Terjadi kesalahan jaringan. Silakan coba lagi.',
    server: 'Terjadi kesalahan server. Silakan coba lagi.',
    unauthorized: 'Anda tidak memiliki akses untuk melakukan aksi ini',
    validation: 'Data yang dimasukkan tidak valid',
    notFound: (entity: string) => `${entity} tidak ditemukan`,
    duplicate: (entity: string) => `${entity} sudah ada`,
    required: (field: string) => `${field} harus diisi`,
    invalid: (field: string) => `${field} tidak valid`,
    tooLarge: (field: string, maxSize: string) => `${field} terlalu besar. Maksimal ${maxSize}`,
    tooSmall: (field: string, minSize: string) => `${field} terlalu kecil. Minimal ${minSize}`,
  },

  // Warning Messages
  warning: {
    unsavedChanges: 'Anda memiliki perubahan yang belum disimpan',
    confirmDelete: (entity: string) => `Apakah Anda yakin ingin menghapus ${entity}?`,
    confirmAction: (action: string) => `Apakah Anda yakin ingin ${action}?`,
    limitReached: (limit: string) => `Batas ${limit} telah tercapai`,
    expiringSoon: (entity: string, time: string) => `${entity} akan berakhir dalam ${time}`,
  },

  // Info Messages
  info: {
    loading: (entity: string) => `Memuat ${entity}...`,
    processing: (action: string) => `Sedang memproses ${action}...`,
    noData: (entity: string) => `Tidak ada ${entity} yang tersedia`,
    empty: (entity: string) => `${entity} masih kosong`,
    comingSoon: 'Fitur ini akan segera hadir',
    maintenance: 'Sistem sedang dalam pemeliharaan',
  },
}

/**
 * Helper function untuk membuat pesan custom
 */
export const createToastMessage = {
  success: (message: string) => message,
  error: (message: string) => message,
  warning: (message: string) => message,
  info: (message: string) => message,
}

/**
 * Contoh penggunaan:
 * 
 * import { useToast } from '@/components/ui/toast'
 * import { toastMessages } from '@/lib/toast-messages'
 * 
 * const { showToast } = useToast()
 * 
 * // Success
 * showToast('success', toastMessages.success.create('Mahasiswa'))
 * 
 * // Error
 * showToast('error', toastMessages.error.delete('Mata Kuliah'))
 * 
 * // Warning
 * showToast('warning', toastMessages.warning.unsavedChanges)
 * 
 * // Info
 * showToast('info', toastMessages.info.loading('Data'))
 */
