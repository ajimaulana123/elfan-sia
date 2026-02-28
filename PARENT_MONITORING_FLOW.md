# Parent Monitoring - Visual Flow


## 🔄 Complete System Flow

### 1. Admin Creates Parent Access

```
┌─────────────────────────────────────────────────────────────┐
│                    ADMIN WORKFLOW                            │
└─────────────────────────────────────────────────────────────┘

Admin Dashboard
    ↓
Navigate to /dashboard/admin/parent-access
    ↓
Click "Create Access" (Blue Button)
    ↓
Fill Form:
  - Student NIM
  - Parent Name
  - Relationship (Father/Mother/Guardian)
  - Phone (optional)
  - Email (optional)
    ↓
Submit Form
    ↓
POST /api/admin/parent-access
    ↓
System:
  1. Find student by NIM
  2. Generate secure 64-char token
  3. Create parent_access record
  4. Return token to admin
    ↓
Admin receives token
    ↓
Admin shares NIM + Token with parent
(via WhatsApp, Email, SMS, etc.)
```

### 2. Parent Login Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    PARENT LOGIN FLOW                         │
└─────────────────────────────────────────────────────────────┘

Parent receives NIM + Token
    ↓
Visit /parent/login
    ↓
Enter Credentials:
  - Student NIM: "2024001"
  - Access Token: "abc123...xyz789"
    ↓
Click "Login" (Blue Button)
    ↓
POST /api/parent/auth
    ↓
validateParentAccess(nim, token)
    ↓
┌─────────────────────────────────┐
│  VALIDATION PROCESS             │
│  1. Find student by NIM         │
│  2. Find parent_access record   │
│  3. Check token matches         │
│  4. Check is_active = true      │
│  5. Check not expired           │
│  6. Update laion steps!
arent_access_id = pa.id
WHERE pa.id = 'uuid-parent-1'
ORDER BY pal.accessed_at DESC;
```

---

## 🎯 Key Takeaways

1. **Token-based auth** - No passwords needed
2. **Secure by design** - siswaId from validation, not request
3. **Full audit trail** - Every action logged
4. **Admin control** - Create, activate, deactivate, delete
5. **Read-only access** - Parents can only view
6. **Isolated data** - Each parent sees only their student

## 📖 Next Steps

Refer to `PARENT_MONITORING_QUICKSTART.md` for implementat                      │
│ action: "view_grades"                                        │
│ ip_address: "192.168.1.100"                                  │
│ user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)..."  │
│ accessed_at: 2024-02-28 10:30:10                             │
└──────────────────────────────────────────────────────────────┘

Query to view parent activity:
SELECT 
  pa.nama_orang_tua,
  pal.action,
  pal.accessed_at,
  pal.ip_address
FROM parent_access_logs pal
JOIN parent_access pa ON pal.p                    │
│ parent_access_id: uuid-parent-1                              │
│ action: "view_profile"                                       │
│ ip_address: "192.168.1.100"                                  │
│ user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)..."  │
│ accessed_at: 2024-02-28 10:30:05                             │
├──────────────────────────────────────────────────────────────┤
│ id: uuid-log-3                                               │
│ parent_access_id: uuid-parent-1        ──────────────┐
│ id: uuid-log-1                                               │
│ parent_access_id: uuid-parent-1                              │
│ action: "login"                                              │
│ ip_address: "192.168.1.100"                                  │
│ user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)..."  │
│ accessed_at: 2024-02-28 10:30:00                             │
├──────────────────────────────────────────────────────────────┤
│ id: uuid-log-2                            Status: 401
    │
    ├─ NIM and Token don't match
    │  → Error: "Invalid or expired access token"
    │  → Status: 401
    │
    └─ All valid
       → Success: Return parent data
       → Status: 200
```

### 10. Audit Trail Example

```
┌─────────────────────────────────────────────────────────────┐
│                    AUDIT TRAIL LOG                           │
└─────────────────────────────────────────────────────────────┘

parent_access_logs table:

┌────────────────────────────────────────────────                        │
└─────────────────────────────────────────────────────────────┘

Parent Login Attempt
    ↓
    ├─ NIM not found
    │  → Error: "Student not found"
    │  → Status: 401
    │
    ├─ Token not found
    │  → Error: "Invalid or expired access token"
    │  → Status: 401
    │
    ├─ Token inactive (isActive = false)
    │  → Error: "Invalid or expired access token"
    │  → Status: 401
    │
    ├─ Token expired (expiresAt < now)
    │  → Error: "Invalid or expired access token"
    │  →gged

3. DEACTIVATION (Optional)
   ↓
   Admin toggles isActive = false
   ↓
   Token no longer works
   ↓
   Parent cannot login

4. EXPIRATION (Optional)
   ↓
   expiresAt date reached
   ↓
   Token automatically invalid
   ↓
   Parent cannot login

5. DELETION
   ↓
   Admin deletes parent access
   ↓
   Token removed from database
   ↓
   All logs preserved (audit trail)
```

### 9. Error Handling Flow

```
┌─────────────────────────────────────────────────────────────┐
│                   ERROR SCENARIOS    ─────────────────────────────────────────────┐
│                    TOKEN LIFECYCLE                           │
└─────────────────────────────────────────────────────────────┘

1. CREATION
   ↓
   Admin creates parent access
   ↓
   System generates 64-char token
   crypto.randomBytes(32).toString('hex')
   ↓
   Token stored in database
   ↓
   Token shared with parent

2. ACTIVE USE
   ↓
   Parent logs in with token
   ↓
   Token validated on every request
   ↓
   lastAccessAt updated
   ↓
   Activities lo──────┼─────────┼────────┼──────────┼────────────┤
│ Admin    │   ✅    │   ✅   │    ✅    │    ✅      │
│ Guru     │   ✅    │   ✅   │    ✅    │    ✅      │
│ Siswa    │   ✅    │   ✅   │    ✅    │    ❌      │
│ Parent   │   ✅    │   ✅   │    ✅    │    ❌      │
└──────────┴─────────┴────────┴──────────┴────────────┘

Parent Access Scope:
  ✅ View own student's data only
  ❌ Cannot view other students
  ❌ Cannot modify any data
  ❌ Cannot access admin functions
```

### 8. Token Lifecycle

```
┌────────────────   │   Red        │   Blue      │
│  Button     │   Button     │   Button    │
│             │              │             │
└─────────────┴──────────────┴─────────────┘
```

### 7. Data Access Matrix

```
┌─────────────────────────────────────────────────────────────┐
│                  WHO CAN ACCESS WHAT                         │
└─────────────────────────────────────────────────────────────┘

┌──────────┬─────────┬────────┬──────────┬────────────┐
│ User     │ Profile │ Grades │ Attendance│ Modify    │
├──── Student name & NIM
  - Access token
  - Active status
  - Last access time
    ↓
Admin Actions:
    ↓
┌─────────────┬──────────────┬─────────────┐
│             │              │             │
│  Toggle     │   Delete     │   Create    │
│  Active     │   Access     │   New       │
│             │              │             │
│  PATCH      │   DELETE     │   POST      │
│  /api/...   │   /api/...   │   /api/...  │
│  /[id]      │   /[id]      │             │
│             │              │             │
│  Yellow  s NIM

const grades = await prisma.nilai.findMany({
  where: { siswaId: auth.parentAccess.siswaId }
          ↑
          Using siswaId from validated token, not from request!
});
```

### 6. Admin Management Flow

```
┌─────────────────────────────────────────────────────────────┐
│              ADMIN MANAGEMENT OPERATIONS                     │
└─────────────────────────────────────────────────────────────┘

View All Parent Accesses
    ↓
GET /api/admin/parent-access
    ↓
Display list with:
  - Parent name
  -en=abc...
                       ↑
                       User can change this!

const { siswaId, token } = request.query;
const grades = await prisma.nilai.findMany({
  where: { siswaId }  ← Attacker can access any student!
});


✅ SECURE CODE (Our implementation):
────────────────────────────────────
GET /api/parent/grades?nim=2024001&token=abc...

const { nim, token } = request.query;
const auth = await validateParentAccess(nim, token);
                    ↑
                    Validates token belongs to thir_agent)       │
│ VALUES (parentAccess.id, 'view_grades', '192.168...', ...) │
└──────────────────────────────────────────────────────────┘
    ↓
Return grades data to parent
```

### 5. Attack Prevention

```
┌─────────────────────────────────────────────────────────────┐
│           PREVENTING ID TRAVERSAL ATTACK                     │
└─────────────────────────────────────────────────────────────┘

❌ VULNERABLE CODE (Don't do this):
────────────────────────────────────
GET /api/parent/grades?siswaId=uuid-123&tok                                    │
│ ✅ SECURE: Using siswaId from token validation           │
│ ❌ INSECURE: Using siswaId from request params           │
└──────────────────────────────────────────────────────────┘
    ↓
┌──────────────────────────────────────────────────────────┐
│ Step 5: Log Activity                                     │
│ ───────────────────                                      │
│ INSERT INTO parent_access_logs                           │
│ (parent_access_id, action, ip_address, use   │
│ WHERE id = parentAccess.id                               │
└──────────────────────────────────────────────────────────┘
    ↓
┌──────────────────────────────────────────────────────────┐
│ Step 4: Query Data (SECURE)                              │
│ ───────────────────────────                              │
│ SELECT * FROM nilai                                      │
│ WHERE siswaId = 'uuid-123-456'  ← From validation!       │
│   AND deletedAt IS NULL                                  │
│                      resAt > NOW())           │
│                                                          │
│ Result: parentAccess record found                        │
└──────────────────────────────────────────────────────────┘
    ↓
┌──────────────────────────────────────────────────────────┐
│ Step 3: Update Last Access                               │
│ ──────────────────────────                               │
│ UPDATE parent_access                                     │
│ SET lastAccessAt = NOW()                              ─────────────────────────────────────────────────────┘
    ↓
┌──────────────────────────────────────────────────────────┐
│ Step 2: Find Parent Access                               │
│ ──────────────────────────                               │
│ SELECT * FROM parent_access                              │
│ WHERE siswaId = 'uuid-123-456'                           │
│   AND accessToken = 'abc123...'                          │
│   AND isActive = true                                    │
│   AND (expiresAt IS NULL OR expiess(nim, token)
    ↓
┌──────────────────────────────────────────────────────────┐
│ Step 1: Find Student                                     │
│ ────────────────────────                                 │
│ SELECT id FROM users                                     │
│ WHERE role = 'MAHASISWA'                                 │
│   AND profileMahasiswa.nim = '2024001'                   │
│                                                          │
│ Result: siswaId = "uuid-123-456"                         │
└─────                       ↓
                    Display Dashboard:
                    - Student Profile Card
                    - Attendance Statistics
                    - Recent Grades List
```

### 4. Security Validation Detail

```
┌─────────────────────────────────────────────────────────────┐
│              SECURITY VALIDATION PROCESS                     │
└─────────────────────────────────────────────────────────────┘

Request: GET /api/parent/grades?nim=2024001&token=abc123...
    ↓
validateParentAcc  Query presensi
    WHERE id =          WHERE siswaId =     WHERE siswaId =
    siswaId             siswaId             siswaId
         ↓                   ↓                   ↓
    Log activity        Log activity        Log activity
    'view_profile'      'view_grades'       'view_attendance'
         ↓                   ↓                   ↓
    Return data         Return data         Return data
         │                   │                   │
         └───────────────────┴───────────────────┘
         │ &token=abc...    │
│                   │                   │                  │
└────────┬──────────┴────────┬──────────┴────────┬─────────┘
         ↓                   ↓                   ↓
    Validate Token      Validate Token      Validate Token
         ↓                   ↓                   ↓
    Get siswaId         Get siswaId         Get siswaId
    from validation     from validation     from validation
         ↓                   ↓                   ↓
    Query profile       Query nilai       ↓
Get credentials from sessionStorage:
  - parent_nim
  - parent_token
    ↓
Make 3 Parallel API Calls:
    ↓
┌───────────────────┬───────────────────┬──────────────────┐
│                   │                   │                  │
│ GET /api/parent/  │ GET /api/parent/  │ GET /api/parent/ │
│     student       │     grades        │    attendance    │
│                   │                   │                  │
│ ?nim=2024001      │ ?nim=2024001      │ ?nim=2024001     │
│ &token=abc...     │ &token=abc... st_access_at       │
└─────────────────────────────────┘
    ↓
    ├─ ✅ Valid → Store in sessionStorage
    │              Redirect to /parent/dashboard
    │
    └─ ❌ Invalid → Show error message
                    "Invalid or expired access token"
```

### 3. Parent Dashboard Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                 PARENT DASHBOARD FLOW                        │
└─────────────────────────────────────────────────────────────┘

Parent Dashboard Loads
    