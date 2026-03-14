import jsPDF from 'jspdf';
import 'jspdf-autotable';

interface StudentInfo {
  nama: string;
  nim: string;
  tempatLahir: string;
  tanggalLahir: string;
}

interface CourseData {
  no: number;
  materi: string;
  kkm: number;
  nilai: number;
  keterangan: string;
}

interface AspekPenilaian {
  no: number;
  aspek: string;
  nilai: string;
}

interface Keaktifan {
  bulan: string;
  hadir: number;
  sakit: number;
  izin: number;
  tanpaKeterangan: number;
}

interface AspekAdab {
  no: number;
  aspek: string;
  nilai: string;
  deskripsi: string;
}

// Helper function to format date
const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
};

// Helper function to format TTL
const formatTTL = (tempatLahir: string, tanggalLahir: string): string => {
  return `${tempatLahir}, ${formatDate(tanggalLahir)}`;
};

// Helper function to group attendance by month
const groupAttendanceByMonth = (presensi: any[]): Keaktifan[] => {
  const monthMap = new Map<string, { hadir: number; sakit: number; izin: number; tanpaKeterangan: number }>();

  presensi.forEach(p => {
    const date = new Date(p.tanggal);
    const monthKey = `${date.toLocaleString('id-ID', { month: 'long' })} ${date.getFullYear()}`;

    if (!monthMap.has(monthKey)) {
      monthMap.set(monthKey, { hadir: 0, sakit: 0, izin: 0, tanpaKeterangan: 0 });
    }

    const month = monthMap.get(monthKey)!;
    switch (p.status) {
      case 'HADIR':
        month.hadir++;
        break;
      case 'SAKIT':
        month.sakit++;
        break;
      case 'IZIN':
        month.izin++;
        break;
      case 'TANPA_KETERANGAN':
        month.tanpaKeterangan++;
        break;
    }
  });

  return Array.from(monthMap.entries()).map(([bulan, data]) => ({
    bulan,
    ...data,
  }));
};

/**
 * Generate PDF for a single Dwi Wulan period
 */
export const generateDwiWulanPDF = (
  studentInfo: StudentInfo,
  dwiWulanName: string,
  dwiWulanKe: number,
  courses: CourseData[],
  aspekPenilaian: AspekPenilaian[],
  keaktifan: Keaktifan[],
  aspekAdab: AspekAdab[],
  catatanGuru: string = ''
) => {
  const doc = new jsPDF('p', 'mm', 'a4');
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - 2 * margin;

  // Helper function to add header
  const addHeader = (yPos: number) => {
    // Blue header bar
    doc.setFillColor(0, 51, 153);
    doc.rect(margin - 5, yPos, pageWidth - 2 * (margin - 5), 25, 'F');

    // Yellow accent bar
    doc.setFillColor(255, 193, 7);
    doc.rect(margin - 5, yPos + 25, pageWidth - 2 * (margin - 5), 3, 'F');

    // Title
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text('ELFAN AI ACADEMY', pageWidth / 2, yPos + 8, { align: 'center' });

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('Pendidikan Vokasi Berbasis Adab & AI', pageWidth / 2, yPos + 15, { align: 'center' });

    doc.setFontSize(7);
    doc.text('Jl. Semenarejo Gg. Melon No.05 RT/RW 08/21, Kel. Cemani Kec. Grogol Kab. Sukoharjo', pageWidth / 2, yPos + 21, { align: 'center' });

    doc.setTextColor(0, 0, 0);
    return yPos + 30;
  };

  // Helper function to add footer
  const addFooter = () => {
    const footerY = pageHeight - 20;

    // Footer line
    doc.setDrawColor(0, 51, 153);
    doc.setLineWidth(0.5);
    doc.line(margin - 5, footerY, pageWidth - (margin - 5), footerY);

    // Contact info
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 100, 100);
    doc.text('www.elfanaiacacemy.com | elfanaiacacemy | 0823-3888-1575', pageWidth / 2, footerY + 4, { align: 'center' });
  };

  // PAGE 1: Uji Kompetensi
  let yPosition = addHeader(10);

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('LAPORAN HASIL ASSESMENT', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 6;

  doc.setFontSize(10);
  doc.text(`${dwiWulanName}`, pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 10;

  // Student info
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Nama          :  ${studentInfo.nama}`, margin, yPosition);
  yPosition += 6;
  doc.text(`NIM           :  ${studentInfo.nim}`, margin, yPosition);
  yPosition += 6;
  doc.text(`TTL           :  ${formatTTL(studentInfo.tempatLahir, studentInfo.tanggalLahir)}`, margin, yPosition);
  yPosition += 10;

  // Section A: Uji Kompetensi
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('A. Uji Kompetensi', margin, yPosition);
  yPosition += 8;

  // Table for courses
  const tableData = courses.map(course => [
    course.no.toString(),
    course.materi,
    course.kkm.toString(),
    course.nilai.toString(),
    course.keterangan
  ]);

  (doc as any).autoTable({
    startY: yPosition,
    head: [['No', 'Mata Kuliah', 'KKM', 'Nilai', 'Keterangan']],
    body: tableData,
    margin: { left: margin, right: margin },
    theme: 'grid',
    headStyles: {
      fillColor: [0, 51, 153],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'center',
      fontSize: 9,
    },
    bodyStyles: {
      textColor: [0, 0, 0],
      fontSize: 8,
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 12 },
      1: { halign: 'left' },
      2: { halign: 'center', cellWidth: 18 },
      3: { halign: 'center', cellWidth: 18 },
      4: { halign: 'left' }
    },
    didDrawPage: (data: any) => {
      addFooter();
    }
  });

  yPosition = (doc as any).lastAutoTable.finalY + 8;

  // Total and Average
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  const totalNilai = courses.reduce((sum, c) => sum + c.nilai, 0);
  const avgNilai = (totalNilai / courses.length).toFixed(2);

  doc.text('Jumlah Nilai', margin, yPosition);
  doc.text(totalNilai.toString(), margin + 80, yPosition);
  yPosition += 6;

  doc.text('Rata-rata Nilai', margin, yPosition);
  doc.text(avgNilai, margin + 80, yPosition);

  addFooter();

  // PAGE 2: Aspek Kepribadian dan Keaktifan
  doc.addPage();
  yPosition = addHeader(10);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('B. Aspek Kepribadian Dan Keaktifan', margin, yPosition);
  yPosition += 8;

  // Aspek Penilaian Table
  const aspekTableData = aspekPenilaian.map(item => [
    item.no.toString(),
    item.aspek,
    item.nilai
  ]);

  (doc as any).autoTable({
    startY: yPosition,
    head: [['No.', 'Aspek Penilaian', 'Nilai']],
    body: aspekTableData,
    margin: { left: margin, right: margin },
    theme: 'grid',
    headStyles: {
      fillColor: [0, 51, 153],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 9,
    },
    bodyStyles: {
      fontSize: 8,
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 12 },
      1: { halign: 'left' },
      2: { halign: 'center', cellWidth: 20 }
    }
  });

  yPosition = (doc as any).lastAutoTable.finalY + 8;

  // Keaktifan Table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Keaktifan', margin, yPosition);
  yPosition += 6;

  const keaktifanTableData = keaktifan.map(item => [
    item.bulan,
    item.hadir.toString(),
    item.sakit.toString(),
    item.izin.toString(),
    item.tanpaKeterangan.toString()
  ]);

  (doc as any).autoTable({
    startY: yPosition,
    head: [['Bulan', 'Hadir', 'Sakit', 'Izin', 'Tanpa Keterangan']],
    body: keaktifanTableData,
    margin: { left: margin, right: margin },
    theme: 'grid',
    headStyles: {
      fillColor: [0, 51, 153],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 9,
    },
    bodyStyles: {
      fontSize: 8,
    },
    columnStyles: {
      0: { halign: 'center' },
      1: { halign: 'center' },
      2: { halign: 'center' },
      3: { halign: 'center' },
      4: { halign: 'center' }
    }
  });

  yPosition = (doc as any).lastAutoTable.finalY + 8;

  // Catatan Guru
  if (yPosition > pageHeight - 50) {
    doc.addPage();
    yPosition = addHeader(10);
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Catatan Guru Wali :', margin, yPosition);
  yPosition += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  const catatanLines = doc.splitTextToSize(catatanGuru || '(Tidak ada catatan)', contentWidth - 5);
  doc.text(catatanLines, margin + 2, yPosition);
  yPosition += catatanLines.length * 4 + 5;

  // Section C: Aspek Adab
  if (yPosition > pageHeight - 80) {
    doc.addPage();
    yPosition = addHeader(10);
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('C. Aspek Adab', margin, yPosition);
  yPosition += 8;

  const aspekAdabTableData = aspekAdab.map(item => [
    item.no.toString(),
    item.aspek,
    item.nilai,
    item.deskripsi
  ]);

  (doc as any).autoTable({
    startY: yPosition,
    head: [['No.', 'Aspek Penilaian', 'Nilai', 'Deskripsi']],
    body: aspekAdabTableData,
    margin: { left: margin, right: margin },
    theme: 'grid',
    headStyles: {
      fillColor: [0, 51, 153],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
    },
    bodyStyles: {
      fontSize: 7,
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 12 },
      1: { halign: 'left', cellWidth: 45 },
      2: { halign: 'center', cellWidth: 15 },
      3: { halign: 'left' }
    },
    didDrawPage: (data: any) => {
      addFooter();
    }
  });

  addFooter();

  // PAGE 3: Signatures and Notes
  doc.addPage();
  yPosition = addHeader(10);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.text('Catatan dari Musyrif', margin, yPosition);
  yPosition += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  const musyrifNotes = [
    '• Terus tingkatkan prestasi akademik dan non-akademik',
    '• Jaga konsistensi dalam menjalankan ibadah dan akhlak mulia',
    '• Manfaatkan waktu dengan sebaik-baiknya untuk belajar dan berkembang',
    '• Selalu terbuka untuk menerima masukan dan bimbingan'
  ];

  musyrifNotes.forEach(note => {
    doc.text(note, margin + 2, yPosition);
    yPosition += 5;
  });

  yPosition += 10;

  // Date
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const today = new Date();
  doc.text(`Sukoharjo, ${formatDate(today)}`, pageWidth - margin - 40, yPosition);
  yPosition += 15;

  // Signature section
  const signatureY = yPosition;
  const col1X = margin + 10;
  const col2X = pageWidth / 2 + 10;

  // Left column: Mudir
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Mudir', col1X, signatureY + 25);
  doc.setFontSize(8);
  doc.text('Ust. Rizal Al Maududy', col1X, signatureY + 30);

  // Right column: Dosen Wali
  doc.text('Dosen Wali', col2X, signatureY + 25);
  doc.setFontSize(8);
  doc.text('Ust. Qoid Asykari', col2X, signatureY + 30);

  // Founder signature
  yPosition = signatureY + 35;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Mengetahui,', col2X, yPosition);
  yPosition += 5;
  doc.text('Founder', col2X, yPosition);
  yPosition += 20;
  doc.setFontSize(8);
  doc.text('Ust. Junaedy Alfan', col2X, yPosition);

  addFooter();

  return doc;
};

export { groupAttendanceByMonth, formatTTL };
