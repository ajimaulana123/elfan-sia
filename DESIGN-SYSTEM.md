# Design System - Mata Kuliah Management

## Overview
Desain modern dan menarik menggunakan Tailwind CSS dengan fokus pada user experience yang baik, visual hierarchy yang jelas, dan interaksi yang smooth.

## Design Principles

### 1. Color Palette
- **Primary**: Blue-Purple gradient (Blue 600 → Purple 600)
- **Secondary**: Yellow-Orange gradient (Yellow 500 → Orange 500)
- **Success**: Green (Green 500-700)
- **Warning**: Yellow-Orange (Yellow 50-800)
- **Error**: Red-Pink gradient (Red 500 → Pink 500)
- **Neutral**: Gray scale (50-900)

### 2. Gradients
```css
/* Background gradients */
bg-gradient-to-br from-blue-50 via-white to-purple-50

/* Card backgrounds */
bg-white/80 backdrop-blur

/* Button gradients */
bg-gradient-to-r from-blue-600 to-purple-600
bg-gradient-to-r from-yellow-500 to-orange-500
bg-gradient-to-r from-red-500 to-pink-500

/* Header gradients */
bg-gradient-to-r from-blue-600 to-purple-600 (Create Form)
bg-gradient-to-r from-purple-600 to-blue-600 (List)
bg-gradient-to-r from-yellow-500 to-orange-500 (Assign Form)
```

### 3. Shadows & Effects
```css
/* Card shadows */
shadow-lg (default)
hover:shadow-xl (on hover)

/* Button shadows */
shadow-md (default)
hover:shadow-lg (on hover)

/* Backdrop blur */
backdrop-blur (for glassmorphism effect)
```

### 4. Spacing & Layout
- Container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Section spacing: `space-y-6`
- Card padding: `p-6`
- Form spacing: `space-y-6`

## Components

### 1. Page Layout (MataKuliahManagement)
```tsx
<div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    {/* Header with title and description */}
    {/* Content cards */}
  </div>
</div>
```

**Features:**
- Full-screen gradient background
- Responsive container
- Clear page header with title and subtitle

### 2. Card Headers
```tsx
<CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
  <CardTitle className="text-xl flex items-center gap-2">
    <svg>...</svg>
    Title
  </CardTitle>
</CardHeader>
```

**Features:**
- Gradient background
- White text
- Icon + text layout
- Rounded top corners

### 3. Form Inputs
```tsx
<Input className="border-gray-300 focus:border-blue-500 focus:ring-blue-500 transition-colors" />
```

**Features:**
- Gray border default
- Blue focus state
- Smooth transitions
- Consistent sizing

### 4. Buttons

#### Primary Button (Add/Create)
```tsx
<Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02]">
  Add Course
</Button>
```

#### Update Button (Assign)
```tsx
<Button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold shadow-md hover:shadow-lg transition-all">
  Assign Prodi
</Button>
```

#### Destructive Button (Delete)
```tsx
<Button className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 shadow-md hover:shadow-lg transition-all">
  <svg>...</svg>
</Button>
```

**Features:**
- Gradient backgrounds
- Hover effects
- Shadow transitions
- Icon support
- Loading states

### 5. Alert Messages

#### Success
```tsx
<div className="bg-green-50 text-green-700 text-sm p-4 rounded-lg flex items-start gap-3">
  <svg className="w-5 h-5 flex-shrink-0 mt-0.5">...</svg>
  <span>Success message</span>
</div>
```

#### Error
```tsx
<div className="bg-red-50 text-red-600 text-sm p-4 rounded-lg flex items-start gap-3">
  <svg className="w-5 h-5 flex-shrink-0 mt-0.5">...</svg>
  <span>Error message</span>
</div>
```

#### Warning
```tsx
<div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 shadow-sm">
  <svg className="w-5 h-5 text-yellow-600">...</svg>
  <span>Warning message</span>
</div>
```

**Features:**
- Icon + text layout
- Colored backgrounds
- Rounded corners
- Proper spacing

### 6. Mata Kuliah Cards
```tsx
<div className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200">
  {/* Card content */}
</div>
```

**Features:**
- Subtle gradient background
- Rounded corners (xl)
- Hover effects
- Border transitions
- Generous padding

### 7. Prodi Assignment Cards
```tsx
<div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
  {/* Prodi info */}
</div>
```

**Features:**
- Gradient background
- Code badge with gradient
- Icon indicators
- Hover shadow effect

### 8. Status Badges

#### Active
```tsx
<Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 font-semibold">
  Active
</Badge>
```

#### Inactive
```tsx
<Badge className="bg-gray-200 text-gray-600 px-3 py-1 font-semibold">
  Inactive
</Badge>
```

### 9. Loading States

#### Spinner
```tsx
<svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
</svg>
```

#### Empty State
```tsx
<div className="text-center py-12">
  <svg className="w-16 h-16 text-gray-300 mx-auto mb-4">...</svg>
  <p className="text-gray-500 font-medium">No data</p>
  <p className="text-gray-400 text-sm mt-1">Description</p>
</div>
```

### 10. Checkboxes
```tsx
<input 
  type="checkbox" 
  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
/>
```

**Features:**
- Larger size (w-5 h-5)
- Blue accent color
- Rounded corners
- Focus ring

## Icons

Using Heroicons (outline style) for consistency:
- Plus icon: Add/Create actions
- Clipboard: List/Document
- Building: Program Studi
- User: Guru/Teacher
- Clock: Time/SKS
- Tag: Blok
- Trash: Delete
- X: Close/Cancel
- Check: Success
- Exclamation: Warning
- X-Circle: Error

## Animations

### Transitions
```css
transition-all duration-300
transition-colors
transition-shadow
```

### Hover Effects
```css
hover:shadow-lg
hover:scale-[1.02]
hover:border-blue-200
hover:bg-gray-50
```

### Loading Animations
```css
animate-spin (spinner)
animate-in slide-in-from-top (alerts)
```

## Responsive Design

### Breakpoints
- Mobile: default
- Tablet: `md:` (768px)
- Desktop: `lg:` (1024px)

### Grid Layouts
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  {/* Responsive 1 col → 2 cols */}
</div>
```

## Accessibility

### Focus States
- All interactive elements have visible focus states
- Focus ring: `focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20`

### Color Contrast
- Text on colored backgrounds meets WCAG AA standards
- White text on gradient backgrounds
- Dark text on light backgrounds

### Semantic HTML
- Proper heading hierarchy
- Form labels associated with inputs
- Button types specified
- ARIA labels where needed

## Best Practices

1. **Consistency**: Use the same patterns across all components
2. **Spacing**: Maintain consistent spacing (4, 6, 8, 12 units)
3. **Colors**: Stick to the defined color palette
4. **Shadows**: Use shadow hierarchy (sm → md → lg → xl)
5. **Transitions**: Keep animations smooth and subtle
6. **Icons**: Always pair icons with text for clarity
7. **Feedback**: Provide visual feedback for all interactions
8. **Loading**: Show loading states for async operations
9. **Empty States**: Design helpful empty states
10. **Errors**: Make error messages clear and actionable

## Future Enhancements

- [ ] Dark mode support
- [ ] More animation variants
- [ ] Custom illustrations for empty states
- [ ] Skeleton loaders
- [ ] Toast notifications
- [ ] Modal animations
- [ ] Drag and drop interactions
- [ ] Advanced filtering UI
- [ ] Data visualization components
