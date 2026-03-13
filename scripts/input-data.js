/**
 * Script untuk memasukkan data nilai, deskripsi capaian, dan catatan guru
 * 
 * Cara menjalankan:
 * node scripts/input-data.js
 * 
 * Pastikan:
 * 1. Server sudah berjalan
 * 2. Anda sudah login dan memiliki session cookie
 * 3. Update GURU_ID, SISWA_IDS, dan MATA_KULIAH_IDS sesuai dengan data di database
 */

const fetch = require('node-fetch');

// Konfigurasi
const API_BASE_URL = 'http://localhost:3000/api';
const SESSION_COOKIE = process.env.SESSION_COOKIE || ''; // Set via environment variable

// ID yang perlu diupdate sesuai database
const GURU_ID = process.env.GURU_ID || '';
const SISWA_DATA = [
  { nim: '25.15.00214', nama: 'Abdullah Revo Al-Haris', id: '' },
  { nim: '25.15.00215', nama: 'Andi Indra Praseyta', id: '' },
  { nim: '25.15.00216', nama: 'Dzaky Rabbani', id: '' },
  { nim: '25.15.00217', nama: 'Hasbi Bezgy Nur', id: '' },
  { nim: '25.15.00218', nama: 'Ifadus Syahidin F.H. El Maududy', id: '' },
  { nim: '25.15.00219', nama: 'Moh. Musa Kholief S.', id: '' },
  { nim: '25.15.00220', nama: 'Moh. Nauval Alaudin', id: '' },
  { nim: '25.15.00221', nama: 'Moh. Salman Alfariyi', id: '' },
  { nim: '25.15.00222', nama: 'Muh. Fikri Arsyad', id: '' },
  { nim: '25.15.00223', nama: 'Muh. Ranaufal Fajri', id: '' },
  { nim: '25.15.00224', nama: 'Sayyid Naabih Musyaffa', id: '' },
  { nim: '25.15.00225', nama: 'Alika Gazella Putri Istimaz', id: '' },
  { nim: '25.15.00226', nama: 'Najwa Aulia Sassykirana', id: '' },
  { nim: '25.15.00227', nama: 'Nilna Armina', id: '' },
  { nim: '25.15.00228', nama: 'Nusaiba Zakiyah', id: '' },
  { nim: '25.15.00229', nama: 'Rif\'ah Syamilah', id: '' },
];

const MATA_KULIAH_DATA = [
  { nama: 'Desain Kreatif Digital', id: '' },
  { nama: 'UI/UX Design 1', id: '' },
  { nama: 'Desain Kreatif AI', id: '' },
];

// Data nilai untuk setiap mata kuliah
const NILAI_DATA = {
  'Desain Kreatif Digital': [
    { nim: '25.15.00214', formatif: 70, kompetensi: 75, portofolio: 92.5 },
    { nim: '25.15.00215', formatif: 70, kompetensi: 60, portofolio: 88.75 },
    { nim: '25.15.00216', formatif: 70, kompetensi: 65, portofolio: 80 },
    { nim: '25.15.00217', formatif: 70, kompetensi: 90, portofolio: 90 },
    { nim: '25.15.00218', formatif: 70, kompetensi: 90, portofolio: 87.5 },
    { nim: '25.15.00219', formatif: 70, kompetensi: 80, portofolio: 87.5 },
    { nim: '25.15.00220', formatif: 70, kompetensi: 85, portofolio: 91.25 },
    { nim: '25.15.00221', formatif: 70, kompetensi: 85, portofolio: 90 },
    { nim: '25.15.00222', formatif: 70, kompetensi: 85, portofolio: 84.75 },
    { nim: '25.15.00223', formatif: 70, kompetensi: 70, portofolio: 70 },
    { nim: '25.15.00224', formatif: 70, kompetensi: 80, portofolio: 93.75 },
    { nim: '25.15.00225', formatif: 70, kompetensi: 90, portofolio: 91.25 },
    { nim: '25.15.00226', formatif: 70, kompetensi: 95, portofolio: 88.75 },
    { nim: '25.15.00227', formatif: 70, kompetensi: 90, portofolio: 93.75 },
    { nim: '25.15.00228', formatif: 70, kompetensi: 90, portofolio: 92.5 },
    { nim: '25.15.00229', formatif: 70, kompetensi: 85, portofolio: 91.75 },
  ],
  'UI/UX Design 1': [
    { nim: '25.15.00214', formatif: 70, kompetensi: 80, portofolio: 80 },
    { nim: '25.15.00215', formatif: 70, kompetensi: 80, portofolio: 80 },
    { nim: '25.15.00216', formatif: 70, kompetensi: 72, portofolio: 72 },
    { nim: '25.15.00217', formatif: 70, kompetensi: 90, portofolio: 90 },
    { nim: '25.15.00218', formatif: 70, kompetensi: 87, portofolio: 87.25 },
    { nim: '25.15.00219', formatif: 70, kompetensi: 83, portofolio: 83 },
    { nim: '25.15.00220', formatif: 70, kompetensi: 88, portofolio: 88 },
    { nim: '25.15.00221', formatif: 70, kompetensi: 83, portofolio: 83 },
    { nim: '25.15.00222', formatif: 70, kompetensi: 83, portofolio: 83 },
    { nim: '25.15.00223', formatif: 70, kompetensi: 70, portofolio: 70 },
    { nim: '25.15.00224', formatif: 70, kompetensi: 87, portofolio: 87.25 },
    { nim: '25.15.00225', formatif: 70, kompetensi: 90, portofolio: 90 },
    { nim: '25.15.00226', formatif: 70, kompetensi: 88, portofolio: 88 },
    { nim: '25.15.00227', formatif: 70, kompetensi: 87, portofolio: 87.25 },
    { nim: '25.15.00228', formatif: 70, kompetensi: 87, portofolio: 87 },
    { nim: '25.15.00229', formatif: 70, kompetensi: 87, portofolio: 87.25 },
  ],
  'Desain Kreatif AI': [
    { nim: '25.15.00214', formatif: 70, kompetensi: 75, portofolio: 92.5 },
    { nim: '25.15.00215', formatif: 70, kompetensi: 60, portofolio: 88.75 },
    { nim: '25.15.00216', formatif: 70, kompetensi: 65, portofolio: 80 },
    { nim: '25.15.00217', formatif: 70, kompetensi: 90, portofolio: 90 },
    { nim: '25.15.00218', formatif: 70, kompetensi: 90, portofolio: 87.5 },
    { nim: '25.15.00219', formatif: 70, kompetensi: 80, portofolio: 87.5 },
    { nim: '25.15.00220', formatif: 70, kompetensi: 85, portofolio: 91.25 },
    { nim: '25.15.00221', formatif: 70, kompetensi: 85, portofolio: 90 },
    { nim: '25.15.00222', formatif: 70, kompetensi: 85, portofolio: 84.75 },
    { nim: '25.15.00223', formatif: 70, kompetensi: 70, portofolio: 70 },
    { nim: '25.15.00224', formatif: 70, kompetensi: 80, portofolio: 93.75 },
    { nim: '25.15.00225', formatif: 70, kompetensi: 90, portofolio: 91.25 },
    { nim: '25.15.00226', formatif: 70, kompetensi: 95, portofolio: 88.75 },
    { nim: '25.15.00227', formatif: 70, kompetensi: 90, portofolio: 93.75 },
    { nim: '25.15.00228', formatif: 70, kompetensi: 90, portofolio: 92.5 },
    { nim: '25.15.00229', formatif: 70, kompetensi: 85, portofolio: 91.75 },
  ],
};

console.log('Script untuk memasukkan data nilai, deskripsi capaian, dan catatan guru');
console.log('='.repeat(70));
console.log('\nPastikan:');
console.log('1. Server sudah berjalan di http://localhost:3000');
console.log('2. Anda sudah login dan memiliki session cookie');
console.log('3. Update GURU_ID, SISWA_IDS, dan MATA_KULIAH_IDS di script ini');
console.log('\nCara menjalankan:');
console.log('  export SESSION_COOKIE="your_session_cookie"');
console.log('  export GURU_ID="your_guru_id"');
console.log('  node scripts/input-data.js');
console.log('\n' + '='.repeat(70));
console.log('\nNOTA: Script ini adalah template. Silakan update dengan ID yang sesuai dari database Anda.');
console.log('Untuk memasukkan data secara manual, gunakan dashboard atau API dengan cURL.');
