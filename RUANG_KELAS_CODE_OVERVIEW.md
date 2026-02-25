# Code Overview: Management Ruang Kelas

## Architecture

```
User (ADMIN) → Frontend Components → API Routes → Prisma → Database
```

## Data Flow

### 1. Create Flow
```
CreateRuangKelasForm.tsx
  → POST /api/ruang-kelas/create
    → Validate session & role
    → Check unique kodeRuangan
    → prisma.ruangKelas.create()
      → Database INSERT
  ← Return new ruang kelas
← Update UI & refresh list
```

### 2. Read Flow
```
RuangKelasList.tsx
  → GET /api/ruang-kelas
    → Validate session & role
    → prisma.ruangKelas.findMany({ where: { deletedAt: null } })
      → Database SELECT
  ← Return array of ruang kelas
← Display in table
```

### 3. Update Flow
```
RuangKelasList.tsx (inline edit)
  → PUT /api/ruang-kelas/update
    → Validate session & role
    → Check unique kodeRuangan (if changed)
    → prisma.ruangKelas.update()
      → Database UPDATE
  ← Return updated ruang kelas
← Update UI & refresh list
```

### 4. Delete Flow
```
RuangKelasList.tsx
  → DELETE /api/ruang-kelas/delete?id={id}
    → Validate session & role
    → prisma.ruangKelas.update({ data: { deletedAt: new Date() } })
      → Database UPDATE (soft delete)
  ← Return success message
← Remove from UI & refresh list
```

## Component Hierarchy

```
page.tsx (Auth & Role Check)
  └── RuangKelasManagement.tsx (State Management)
      ├── CreateRuangKelasForm.tsx (Create)
      └── RuangKelasList.tsx (Read, Update, Delete)
```

## State Management

### RuangKelasManagement.tsx
```typescript
const [refreshKey, setRefreshKey] = useState(0)

// Trigger refresh after CRUD operations
handleRuangKelasCreated() → setRefreshKey(prev => prev + 1)
handleRuangKelasUpdated() → setRefreshKey(prev => prev + 1)
handleRuangKelasDeleted() → setRefreshKey(prev => prev + 1)
```

### CreateRuangKelasForm.tsx
```typescript
const [isOpen, setIsOpen] = useState(false)
const [isLoading, setIsLoading] = useState(false)
const [error, setError] = useState('')
const [formData, setFormData] = useState({
  kodeRuangan: '',
  namaRuangan: '',
  kapasitas: '',
  lokasi: '',
  status: true,
})
```

### RuangKelasList.tsx
```typescript
const [ruangKelasList, setRuangKelasList] = useState<RuangKelas[]>([])
const [isLoading, setIsLoading] = useState(true)
const [error, setError] = useState('')
const [editingId, setEditingId] = useState<string | null>(null)
const [editFormData, setEditFormData] = useState({ ... })
```

## API Validation

All API routes include:

```typescript
// 1. Session verification
const session = await verifySession()

// 2. Role check
if (!session || session.role !== 'ADMIN') {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
}

// 3. Input validation
if (!kodeRuangan || !namaRuangan) {
  return NextResponse.json(
    { error: 'Kode ruangan dan nama ruangan wajib diisi' },
    { status: 400 }
  )
}

// 4. Business logic validation
const existingRuang = await prisma.ruangKelas.findUnique({
  where: { kodeRuangan }
})

if (existingRuang && !existingRuang.deletedAt) {
  return NextResponse.json(
    { error: 'Kode ruangan sudah digunakan' },
    { status: 400 }
  )
}
```

## Database Schema

```prisma
model RuangKelas {
  id           String    @id @default(uuid()) @db.Uuid
  kodeRuangan  String    @unique
  namaRuangan  String
  kapasitas    Int?
  lokasi       String?
  status       Boolean   @default(true)
  createdAt    DateTime  @default(now())
  updatedAt    DateTime  @updatedAt
  deletedAt    DateTime?

  @@map("ruang_kelas")
}
```

## Key Features

### 1. Soft Delete
```typescript
// Instead of DELETE
await prisma.ruangKelas.delete({ where: { id } })

// We use UPDATE with deletedAt
await prisma.ruangKelas.update({
  where: { id },
  data: { deletedAt: new Date() }
})

// Filter out deleted records
await prisma.ruangKelas.findMany({
  where: { deletedAt: null }
})
```

### 2. Unique Validation
```typescript
// Check if kode already exists
const existingRuang = await prisma.ruangKelas.findUnique({
  where: { kodeRuangan }
})

// For update, exclude current record
if (existingRuang && existingRuang.id !== id && !existingRuang.deletedAt) {
  throw new Error('Kode ruangan sudah digunakan')
}
```

### 3. Inline Editing
```typescript
// Toggle edit mode
const [editingId, setEditingId] = useState<string | null>(null)

// Render different UI based on edit mode
{editingId === ruangKelas.id ? (
  // Edit mode: show input fields
  <Input value={editFormData.kodeRuangan} ... />
) : (
  // View mode: show text
  <td>{ruangKelas.kodeRuangan}</td>
)}
```

## Error Handling

### Frontend
```typescript
try {
  const response = await fetch('/api/ruang-kelas/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })

  if (!response.ok) {
    const data = await response.json()
    throw new Error(data.error || 'Failed to create ruang kelas')
  }

  // Success handling
} catch (err) {
  setError(err instanceof Error ? err.message : 'An error occurred')
}
```

### Backend
```typescript
try {
  // Database operations
  const ruangKelas = await prisma.ruangKelas.create({ ... })
  return NextResponse.json(ruangKelas, { status: 201 })
} catch (error) {
  console.error('Error creating ruang kelas:', error)
  return NextResponse.json(
    { error: 'Failed to create ruang kelas' },
    { status: 500 }
  )
}
```

## Security

1. **Authentication**: All routes verify session
2. **Authorization**: Only ADMIN role can access
3. **Input Validation**: Required fields checked
4. **SQL Injection**: Prevented by Prisma ORM
5. **XSS**: React auto-escapes output

## Performance Considerations

1. **Soft Delete**: Keeps data integrity, allows recovery
2. **Unique Index**: Fast lookup for kodeRuangan
3. **Filtered Queries**: Only fetch non-deleted records
4. **Client-side State**: Minimize unnecessary API calls
5. **Optimistic UI**: Show loading states

## Testing Points

1. ✅ Session verification works
2. ✅ Role-based access control works
3. ✅ CRUD operations work correctly
4. ✅ Validation prevents invalid data
5. ✅ Soft delete preserves data
6. ✅ Unique constraint enforced
7. ✅ Error messages are clear
8. ✅ UI is responsive

## Common Patterns Used

1. **Server Components**: `page.tsx` for auth check
2. **Client Components**: Interactive forms & lists
3. **API Routes**: RESTful endpoints
4. **Prisma ORM**: Type-safe database access
5. **TypeScript**: Type safety throughout
6. **React Hooks**: useState, useEffect
7. **Async/Await**: Promise handling
8. **Error Boundaries**: Try-catch blocks

## Maintenance Tips

1. Keep API routes thin (business logic in services if needed)
2. Reuse validation logic
3. Consistent error handling
4. Clear naming conventions
5. Document complex logic
6. Test edge cases
7. Monitor performance
8. Keep dependencies updated
