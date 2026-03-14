import jsPDF from 'jspdf';

interface StudentInfo {
  nama: string;
  nim: string;
  ttl: string;
}

interface CourseData {
  no: number;
  materi: string;
  kkm: number;
  nilai: number;
  keterangan: string;
}

/**
 * Generate 1-page PDF for Dwi Wulan with professional design
 */
export const generateSimpleDwiWulanPDF = (
  studentInfo: StudentInfo,
  dwiWulanName: string,
  courses: CourseData[]
) => {
  const doc = new jsPDF('p', 'mm', 'a4');
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  let yPosition = 10;

  // Top blue bar
  doc.setFillColor(0, 51, 153);
  doc.rect(0, 0, pageWidth, 8, 'F');

  // Yellow accent
  doc.setFillColor(255, 193, 7);
  doc.rect(0, 8, pageWidth, 3, 'F');

  yPosition = 15;

  // Header - Logo and Title
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 51, 153);
  doc.text('ELFAN AI ACADEMY', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 5;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(0, 0, 0);
  doc.text('Pendidikan Vokasi Berbasis Adab & AI', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 4;

  doc.setFontSize(8);
  doc.text('Jl. Semenarejo Gg. Melon No.05 RT/RW 08/21', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 3;
  doc.text('Kel. Cemani Kec. Grogol Kab. Sukoharjo Jawa Tengah', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 4;

  doc.setFontSize(7);
  doc.setTextColor(100, 100, 100);
  doc.text('bismillahirrahmanirrahim', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 6;

  // Decorative line
  doc.setDrawColor(0, 51, 153);
  doc.setLineWidth(0.5);
  doc.line(margin - 5, yPosition, pageWidth - (margin - 5), yPosition);
  yPosition += 5;

  // Report Title
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('LAPORAN HASIL ASSESMENT', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 5;

  doc.setFontSize(11);
  doc.text('ELFAN AI ACADEMY', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 5;

  doc.setFontSize(10);
  doc.text(`Periodik ${dwiWulanName}`, pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 8;

  // Student Information
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  const labelX = margin;
  const valueX = margin + 30;

  doc.text('Nama', labelX, yPosition);
  doc.text(':', labelX + 20, yPosition);
  doc.text(studentInfo.nama, valueX, yPosition);
  yPosition += 6;

  doc.text('NIM', labelX, yPosition);
  doc.text(':', labelX + 20, yPosition);
  doc.text(studentInfo.nim, valueX, yPosition);
  yPosition += 6;

  doc.text('TTL', labelX, yPosition);
  doc.text(':', labelX + 20, yPosition);
  doc.text(studentInfo.ttl, valueX, yPosition);
  yPosition += 6;

  doc.text('Periodik', labelX, yPosition);
  doc.text(':', labelX + 20, yPosition);
  doc.text(dwiWulanName, valueX, yPosition);
  yPosition += 10;

  // Section Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('A. Uji Kompetensi', margin, yPosition);
  yPosition += 7;

  // Table
  const colWidths = [10, 60, 18, 18, 50];
  const tableStartX = margin - 2;
  const tableStartY = yPosition;
  const rowHeight = 7;

  // Draw table borders and content
  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(0.3);
  doc.setFontSize(9);

  // Header row
  doc.setFont('helvetica', 'bold');
  doc.setFillColor(220, 220, 220);

  let xPos = tableStartX;
  // No column
  doc.rect(xPos, yPosition, colWidths[0], rowHeight, 'FD');
  doc.text('No', xPos + 2, yPosition + 4.5);

  // Materi column
  xPos += colWidths[0];
  doc.rect(xPos, yPosition, colWidths[1], rowHeight, 'FD');
  doc.text('Materi', xPos + 2, yPosition + 4.5);

  // KKM column
  xPos += colWidths[1];
  doc.rect(xPos, yPosition, colWidths[2], rowHeight, 'FD');
  doc.text('KKM', xPos + 5, yPosition + 4.5);

  // Nilai column
  xPos += colWidths[2];
  doc.rect(xPos, yPosition, colWidths[3], rowHeight, 'FD');
  doc.text('Nilai', xPos + 5, yPosition + 4.5);

  // Keterangan column
  xPos += colWidths[3];
  doc.rect(xPos, yPosition, colWidths[4], rowHeight, 'FD');
  doc.text('Keterangan', xPos + 2, yPosition + 4.5);

  yPosition += rowHeight;

  // Data rows
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setFillColor(255, 255, 255);

  courses.forEach((course) => {
    xPos = tableStartX;

    // No
    doc.rect(xPos, yPosition, colWidths[0], rowHeight, 'FD');
    doc.text(course.no.toString(), xPos + 3, yPosition + 4.5);

    // Materi
    xPos += colWidths[0];
    doc.rect(xPos, yPosition, colWidths[1], rowHeight, 'FD');
    doc.text(course.materi, xPos + 2, yPosition + 4.5);

    // KKM
    xPos += colWidths[1];
    doc.rect(xPos, yPosition, colWidths[2], rowHeight, 'FD');
    doc.text(course.kkm.toString(), xPos + 6, yPosition + 4.5);

    // Nilai
    xPos += colWidths[2];
    doc.rect(xPos, yPosition, colWidths[3], rowHeight, 'FD');
    doc.text(course.nilai.toString(), xPos + 6, yPosition + 4.5);

    // Keterangan
    xPos += colWidths[3];
    doc.rect(xPos, yPosition, colWidths[4], rowHeight, 'FD');
    doc.text(course.keterangan, xPos + 2, yPosition + 4.5);

    yPosition += rowHeight;
  });

  // Total row
  xPos = tableStartX;
  doc.setFont('helvetica', 'bold');
  doc.setFillColor(240, 240, 240);

  // Merge cells for "Jumlah"
  doc.rect(xPos, yPosition, colWidths[0] + colWidths[1], rowHeight, 'FD');
  doc.text('Jumlah', xPos + 2, yPosition + 4.5);

  xPos += colWidths[0] + colWidths[1];

  // KKM (empty)
  doc.rect(xPos, yPosition, colWidths[2], rowHeight, 'FD');
  xPos += colWidths[2];

  // Total Nilai
  const totalNilai = courses.reduce((sum, c) => sum + c.nilai, 0);
  doc.rect(xPos, yPosition, colWidths[3], rowHeight, 'FD');
  doc.text(totalNilai.toString(), xPos + 6, yPosition + 4.5);

  xPos += colWidths[3];

  // Keterangan (empty)
  doc.rect(xPos, yPosition, colWidths[4], rowHeight, 'FD');

  yPosition += rowHeight;

  // Average row
  xPos = tableStartX;
  doc.setFillColor(240, 240, 240);

  // Merge cells for "Rata-rata"
  doc.rect(xPos, yPosition, colWidths[0] + colWidths[1], rowHeight, 'FD');
  doc.text('Rata-rata', xPos + 2, yPosition + 4.5);

  xPos += colWidths[0] + colWidths[1];

  // KKM (empty)
  doc.rect(xPos, yPosition, colWidths[2], rowHeight, 'FD');
  xPos += colWidths[2];

  // Average Nilai
  const avgNilai = courses.length > 0 ? (totalNilai / courses.length).toFixed(1) : '0';
  doc.rect(xPos, yPosition, colWidths[3], rowHeight, 'FD');
  doc.text(avgNilai, xPos + 6, yPosition + 4.5);

  xPos += colWidths[3];

  // Keterangan (empty)
  doc.rect(xPos, yPosition, colWidths[4], rowHeight, 'FD');

  yPosition = pageHeight - 25;

  // Footer line
  doc.setDrawColor(0, 51, 153);
  doc.setLineWidth(0.5);
  doc.line(0, yPosition, pageWidth, yPosition);

  // Footer content
  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);

  yPosition += 3;
  doc.text('www.elfanaiacacemy.com', margin, yPosition);
  yPosition += 3;
  doc.text('elfanaiacacemy', margin, yPosition);
  yPosition += 3;
  doc.text('elfanaiacacemy', margin, yPosition);
  yPosition += 3;
  doc.text('elfanaiacacemy', margin, yPosition);
  yPosition += 3;
  doc.text('0823-3888-1575', margin, yPosition);

  // Bottom blue bar
  doc.setFillColor(0, 51, 153);
  doc.rect(0, pageHeight - 5, pageWidth, 5, 'F');

  // Yellow accent at bottom
  doc.setFillColor(255, 193, 7);
  doc.rect(0, pageHeight - 8, pageWidth, 3, 'F');

  return doc;
};
