 Data copied, not moved
✅ Verification at each step
teness)

### Phase 3: Code Update (GRADUAL)
- [ ] Create helper functions for profile access
- [ ] Update API endpoints one by one
- [ ] Update components one by one

### Phase 4: Cleanup (AFTER VERIFICATION)
- [ ] Backup old profiles table
- [ ] Remove old profiles table from schema

## Rollback Plan
If anything goes wrong:
1. Keep old `profiles` table intact
2. Drop new tables
3. Revert schema changes
4. Restore from backup

## Safety Measures
✅ Old table remains untouched
✅ New tables created separately
✅ untuk ADMIN, GURU, KARYAWAN
- `profile_mahasiswa` untuk MAHASISWA

## Timeline & Steps

### Phase 1: Preparation (SAFE - No Breaking Changes)
- [x] Create migration plan
- [ ] Backup current schema
- [ ] Create new tables alongside old table
- [ ] Verify new tables created successfully

### Phase 2: Data Migration (SAFE - Data Duplication)
- [ ] Copy data from profiles to profile_staff (for staff roles)
- [ ] Copy data from profiles to profile_mahasiswa (for mahasiswa)
- [ ] Verify data integrity (count, compleerview
Memisahkan tabel `profiles` menjadi:
- `profile_staff`# Migration Plan: Split Profile Table

## Ov