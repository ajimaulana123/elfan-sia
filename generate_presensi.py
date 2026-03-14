#!/usr/bin/env python3
"""
Script untuk generate data presensi dari 1 Des 2025 - 31 Jan 2026
Jumlah kehadiran disesuaikan dengan data yang dikirimkan
"""

from datetime import datetime, timedelta
import json

# Data siswa dengan jumlah kehadiran yang diinginkan
siswa_data = [
    {"nim": "25.15.00214", "nama": "Abdullah Revo Al-Haris", "hadir": 13, "sakit": 1, "izin": 0, "alfa": 6},
    {"nim": "25.15.00215", "nama": "Andi Indra Prasetya", "hadir": 19, "sakit": 0, "izin": 0, "alfa": 0},
    {"nim": "25.15.00216", "nama": "Dzaky Rabbani", "hadir": 14, "sakit": 0, "izin": 1, "alfa": 4},
    {"nim": "25.15.00217", "nama": "Hasbi Bezgy Nur", "hadir": 15, "sakit": 1, "izin": 3, "alfa": 1},
    {"nim": "25.15.00218", "nama": "Ifadus Syahidin F.H. El Maududy", "hadir": 17, "sakit": 2, "izin": 0, "alfa": 0},
    {"nim": "25.15.00219", "nama": "Moh. Musa Kholief S", "hadir": 16, "sakit": 1, "izin": 1, "alfa": 2},
    {"nim": "25.15.00220", "nama": "Moh. Nauval Alaudin", "hadir": 18, "sakit": 0, "izin": 1, "alfa": 0},
    {"nim": "25.15.00221", "nama": "Moh. Salman Alfariyi", "hadir": 12, "sakit": 4, "izin": 0, "alfa": 3},
    {"nim": "25.15.00222", "nama": "Muh. Fikri Arsyad", "hadir": 15, "sakit": 4, "izin": 0, "alfa": 0},
    {"nim": "25.15.00223", "nama": "Muh. Ranaufal Fajri", "hadir": 17, "sakit": 0, "izin": 0, "alfa": 2},
    {"nim": "25.15.00224", "nama": "Sayid Naabih Musyaffa", "hadir": 18, "sakit": 1, "izin": 0, "alfa": 0},
    {"nim": "25.15.00225", "nama": "Alika Gazella Putri Istimaz", "hadir": 16, "sakit": 3, "izin": 0, "alfa": 0},
    {"nim": "25.15.00226", "nama": "Najwa Aulia Sassykirana", "hadir": 18, "sakit": 1, "izin": 0, "alfa": 0},
    {"nim": "25.15.00227", "nama": "Nilna Armina", "hadir": 19, "sakit": 0, "izin": 0, "alfa": 0},
    {"nim": "25.15.00228", "nama": "Nusaiba Zakiyah", "hadir": 13, "sakit": 6, "izin": 1, "alfa": 0},
    {"nim": "25.15.00229", "nama": "Rif'ah Syamilah", "hadir": 13, "sakit": 3, "izin": 4, "alfa": 0},
]

# Generate working days (Senin-Jumat) dari 1 Des 2025 - 31 Jan 2026
start_date = datetime(2025, 12, 1)
end_date = datetime(2026, 1, 31)

working_days = []
current_date = start_date
while current_date <= end_date:
    # 0 = Monday, 6 = Sunday
    if current_date.weekday() < 5:  # Monday to Friday
        working_days.append(current_date.date())
    current_date += timedelta(days=1)

print(f"Total working days (Mon-Fri): {len(working_days)}")
print(f"Date range: {working_days[0]} to {working_days[-1]}")
print()

# Generate presensi data
presensi_records = []

for siswa in siswa_data:
    hadir_count = siswa["hadir"]
    sakit_count = siswa["sakit"]
    izin_count = siswa["izin"]
    alfa_count = siswa["alfa"]
    
    total = hadir_count + sakit_count + izin_count + alfa_count
    
    print(f"{siswa['nim']} - {siswa['nama']}")
    print(f"  Hadir: {hadir_count}, Sakit: {sakit_count}, Izin: {izin_count}, Alfa: {alfa_count} (Total: {total})")
    
    # Create status list
    statuses = (
        ["HADIR"] * hadir_count +
        ["SAKIT"] * sakit_count +
        ["IZIN"] * izin_count +
        ["ALFA"] * alfa_count
    )
    
    # Assign to working days
    for i, day in enumerate(working_days[:total]):
        presensi_records.append({
            "nim": siswa["nim"],
            "nama": siswa["nama"],
            "tanggal": day.isoformat(),
            "status": statuses[i]
        })

print(f"\nTotal presensi records: {len(presensi_records)}")

# Save to JSON for reference
with open("presensi_data.json", "w") as f:
    json.dump(presensi_records, f, indent=2)

print("Data saved to presensi_data.json")

# Generate SQL INSERT statements
sql_statements = []
for record in presensi_records:
    sql = f"""
INSERT INTO presensi (id, siswaId, guruId, mataKuliahId, tanggal, status, keterangan, createdAt, updatedAt, deletedAt, dwiWulanId)
SELECT 
  gen_random_uuid(),
  pm.userId,
  (SELECT id FROM users WHERE role = 'GURU' LIMIT 1),
  (SELECT id FROM mata_kuliah LIMIT 1),
  '{record['tanggal']}'::date,
  '{record['status']}'::\"StatusPresensi\",
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL
FROM profile_mahasiswa pm
WHERE pm.nim = '{record['nim']}'
ON CONFLICT DO NOTHING;
"""
    sql_statements.append(sql)

# Save SQL to file
with open("presensi_insert.sql", "w") as f:
    f.write("\n".join(sql_statements))

print("SQL statements saved to presensi_insert.sql")
