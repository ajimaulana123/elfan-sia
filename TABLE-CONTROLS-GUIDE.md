# Table Controls Guide

## Overview
Komponen reusable untuk menambahkan fitur filter, search, pagination, dan show entries ke semua tabel di project.

## Features

### 1. **Show Entries**
- Dropdown untuk memilih jumlah data per halaman
- Options: 10, 25, 50, 100
- Default: 10 entries

### 2. **Search**
- Real-time search dengan debounce
- Search icon di kiri
- Clear button (X) di kanan saat ada input
- Placeholder: "Search..."

### 3. **Filters**
- Multiple filter support
- Dropdown untuk setiap filter
- Customizable options per filter
- Auto-reset pagination saat filter berubah

### 4. **Pagination**
- Previous/Next buttons
- Page numbers dengan smart display
- Shows: "Showing X to Y of Z entries"
- Gradient active page button
- Ellipsis (...) untuk banyak halaman

## Component: TableControls

### Location
```
components/ui/table-controls.tsx
```

### Props

```typescript
type TableControlsProps = {
  // Search
  searchValue: string
  onSearchChange: (value: string) => void
  
  // Entries per page
  entriesPerPage: number
  onEntriesChange: (value: number) => void
  
  // Pagination
  totalEntries: number
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  
  // Filters (optional)
  filterOptions?: {
    label: string
    value: string
    options: { label: string; value: string }[]
    onChange: (value: string) => void
  }[]
}
```

## Usage Example

### 1. Import Component
```typescript
import { TableControls } from '@/components/ui/table-controls'
```

### 2. Add State
```typescript
const [searchQuery, setSearchQuery] = useState('')
const [statusFilter, setStatusFilter] = useState('all')
const [entriesPerPage, setEntriesPerPage] = useState(10)
const [currentPage, setCurrentPage] = useState(1)
```

### 3. Filter Logic
```typescript
const filteredData = useMemo(() => {
  let filtered = [...data]

  // Search
  if (searchQuery) {
    filtered = filtered.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  // Filter
  if (statusFilter !== 'all') {
    filtered = filtered.filter(item => item.status === statusFilter)
  }

  return filtered
}, [data, searchQuery, statusFilter])
```

### 4. Pagination Logic
```typescript
const totalPages = Math.ceil(filteredData.length / entriesPerPage)

const paginatedData = useMemo(() => {
  const startIndex = (currentPage - 1) * entriesPerPage
  return filteredData.slice(startIndex, startIndex + entriesPerPage)
}, [filteredData, currentPage, entriesPerPage])
```

### 5. Reset Page on Filter Change
```typescript
useEffect(() => {
  setCurrentPage(1)
}, [searchQuery, statusFilter, entriesPerPage])
```

### 6. Render Component
```typescript
<TableControls
  searchValue={searchQuery}
  onSearchChange={setSearchQuery}
  entriesPerPage={entriesPerPage}
  onEntriesChange={setEntriesPerPage}
  totalEntries={filteredData.length}
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={setCurrentPage}
  filterOptions={[
    {
      label: 'Status',
      value: statusFilter,
      options: [
        { label: 'All Status', value: 'all' },
        { label: 'Active', value: 'active' },
        { label: 'Inactive', value: 'inactive' }
      ],
      onChange: setStatusFilter
    }
  ]}
/>
```

### 7. Use Paginated Data in Table
```typescript
<tbody>
  {paginatedData.map((item) => (
    <tr key={item.id}>
      {/* table cells */}
    </tr>
  ))}
</tbody>
```

## Implementation in MataKuliahTable

### State Management
```typescript
// Table controls state
const [searchQuery, setSearchQuery] = useState('')
const [statusFilter, setStatusFilter] = useState('all')
const [prodiFilter, setProdiFilter] = useState('all')
const [entriesPerPage, setEntriesPerPage] = useState(10)
const [currentPage, setCurrentPage] = useState(1)
```

### Filter Options
```typescript
// Get unique prodi for filter
const prodiOptions = useMemo(() => {
  const prodis = new Set<string>()
  mataKuliah.forEach(mk => {
    mk.mata_kuliah_prodi?.forEach(mkp => {
      prodis.add(JSON.stringify({ id: mkp.prodis.id, nama: mkp.prodis.nama }))
    })
  })
  return [
    { label: 'All Prodi', value: 'all' },
    ...Array.from(prodis).map(p => {
      const prodi = JSON.parse(p)
      return { label: prodi.nama, value: prodi.id }
    })
  ]
}, [mataKuliah])
```

### Search Implementation
```typescript
// Search in: nama, deskripsi, code, prodi nama
if (searchQuery) {
  const query = searchQuery.toLowerCase()
  filtered = filtered.filter(mk =>
    mk.nama.toLowerCase().includes(query) ||
    mk.deskripsi?.toLowerCase().includes(query) ||
    mk.mata_kuliah_prodi?.some(mkp => 
      mkp.code.toLowerCase().includes(query) ||
      mkp.prodis.nama.toLowerCase().includes(query)
    )
  )
}
```

### Empty State with Clear Filters
```typescript
{filteredMataKuliah.length === 0 ? (
  <div className="text-center py-12">
    <p>No results found</p>
    <Button
      onClick={() => {
        setSearchQuery('')
        setStatusFilter('all')
        setProdiFilter('all')
      }}
      variant="outline"
    >
      Clear Filters
    </Button>
  </div>
) : (
  // Table content
)}
```

## Styling

### Design System
- **Input borders**: Gray 300 with blue focus
- **Dropdowns**: Consistent with inputs
- **Active page**: Blue-purple gradient
- **Buttons**: Outline variant for pagination
- **Spacing**: Consistent 4-unit spacing

### Responsive
- Mobile: Stacked layout
- Tablet: 2-column layout
- Desktop: Full horizontal layout

## Best Practices

### 1. Performance
- Use `useMemo` for filtered and paginated data
- Debounce search if needed for large datasets
- Reset page to 1 when filters change

### 2. UX
- Show "No results" with clear filters button
- Display entry count: "Showing X to Y of Z"
- Disable prev/next when at boundaries
- Smart pagination (show ... for many pages)

### 3. Accessibility
- Proper labels for all inputs
- Keyboard navigation support
- Focus states on all interactive elements
- ARIA labels where needed

## Adding to Other Tables

### Step 1: Copy State Setup
```typescript
const [searchQuery, setSearchQuery] = useState('')
const [filter1, setFilter1] = useState('all')
const [entriesPerPage, setEntriesPerPage] = useState(10)
const [currentPage, setCurrentPage] = useState(1)
```

### Step 2: Implement Filter Logic
```typescript
const filteredData = useMemo(() => {
  // Your filter logic here
}, [data, searchQuery, filter1])
```

### Step 3: Implement Pagination
```typescript
const totalPages = Math.ceil(filteredData.length / entriesPerPage)
const paginatedData = useMemo(() => {
  const startIndex = (currentPage - 1) * entriesPerPage
  return filteredData.slice(startIndex, startIndex + entriesPerPage)
}, [filteredData, currentPage, entriesPerPage])
```

### Step 4: Add TableControls Component
```typescript
<TableControls
  searchValue={searchQuery}
  onSearchChange={setSearchQuery}
  entriesPerPage={entriesPerPage}
  onEntriesChange={setEntriesPerPage}
  totalEntries={filteredData.length}
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={setCurrentPage}
  filterOptions={[/* your filters */]}
/>
```

### Step 5: Use Paginated Data
```typescript
{paginatedData.map((item) => (
  // render item
))}
```

## Tables to Update

- [x] Mata Kuliah Table
- [ ] Angkatan Table
- [ ] Prodi Table
- [ ] Guru Table
- [ ] Siswa Table
- [ ] Nilai Table
- [ ] Presensi Table
- [ ] Perwalian Table

## Future Enhancements

- [ ] Export to CSV/Excel
- [ ] Column sorting
- [ ] Column visibility toggle
- [ ] Saved filter presets
- [ ] Advanced search with operators
- [ ] Bulk actions
- [ ] Keyboard shortcuts
