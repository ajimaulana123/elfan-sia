FT JOIN profile_mahasiswa pm ON u.id = pm."userId";
```

## Safety Measures
1. ✅ Old table remains untouched during migration
2. ✅ New tables created separately
3. ✅ Data copied, not moved
4. ✅ Verification at each step
5. ✅ Rollback plan ready
6. ✅ Gradual code updates

## Current Status
- Phase: 1 (Preparation)
- Safe to proceed: YES
- Backup required: YES
- Estimated time: 2-3 hours for full migration
 Check for missing profiles
SELECT u.id, u.email, u.role, 
  CASE 
    WHEN p.id IS NOT NULL THEN 'Has Old Profile'
    ELSE 'Missing Old Profile'
  END as old_profile_status,
  CASE 
    WHEN u.role IN ('ADMIN', 'GURU', 'KARYAWAN') AND ps.id IS NOT NULL THEN 'Has New Profile'
    WHEN u.role = 'MAHASISWA' AND pm.id IS NOT NULL THEN 'Has New Profile'
    ELSE 'Missing New Profile'
  END as new_profile_status
FROM users u
LEFT JOIN profiles p ON u.id = p."userId"
LEFT JOIN profile_staff ps ON u.id = ps."userId"
LEtore from backup if needed

## Data Verification Queries

```sql
-- Check counts match
SELECT 
  (SELECT COUNT(*) FROM profiles WHERE "userId" IN (
    SELECT id FROM users WHERE role IN ('ADMIN', 'GURU', 'KARYAWAN')
  )) as expected_staff_count,
  (SELECT COUNT(*) FROM profile_staff) as actual_staff_count,
  (SELECT COUNT(*) FROM profiles WHERE "userId" IN (
    SELECT id FROM users WHERE role = 'MAHASISWA'
  )) as expected_mahasiswa_count,
  (SELECT COUNT(*) FROM profile_mahasiswa) as actual_mahasiswa_count;

-- 3: Code Update (GRADUAL)
- [ ] Create helper functions for profile access
- [ ] Update API endpoints one by one
- [ ] Update components one by one
- [ ] Test each update thoroughly

### Phase 4: Cleanup (AFTER VERIFICATION)
- [ ] Backup old profiles table
- [ ] Remove old profiles table from schema
- [ ] Final verification

## Rollback Plan
If anything goes wrong:
1. Keep old `profiles` table intact
2. Drop new tables: `DROP TABLE profile_staff; DROP TABLE profile_mahasiswa;`
3. Revert schema changes
4. Res untuk MAHASISWA

## Timeline & Steps

### Phase 1: Preparation (SAFE - No Breaking Changes)
- [x] Create migration plan
- [ ] Backup current schema
- [ ] Create new tables alongside old table
- [ ] Verify new tables created successfully

### Phase 2: Data Migration (SAFE - Data Duplication)
- [ ] Copy data from profiles to profile_staff (for staff roles)
- [ ] Copy data from profiles to profile_mahasiswa (for mahasiswa)
- [ ] Verify data integrity (count, completeness)
- [ ] Create verification queries

### PhaseMemisahkan tabel `profiles` menjadi:
- `profile_staff` untuk ADMIN, GURU, KARYAWAN
- `profile_mahasiswa`Plan: Split Profile Table

## Overview
igration # M