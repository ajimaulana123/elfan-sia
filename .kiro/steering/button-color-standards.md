---
inclusion: always
---

# Button Color Standards

Use consistent button colors based on their function:

## Primary Actions (Add/Create/Submit)
- **Color**: Blue (bg-blue-600 hover:bg-blue-700)
- **Component**: `<Button>` default or `className="bg-blue-600 hover:bg-blue-700"`
- **Examples**: Add Data, Create, Submit Form, Save

## Destructive Actions (Delete/Remove)
- **Color**: Red (text-red-600 hover:text-red-700 or bg-red-600 hover:bg-red-700)
- **Component**: `<Button variant="destructive">` or `className="text-red-600 hover:text-red-700"`
- **Examples**: Delete, Remove

## Edit/Update Actions
- **Color**: Yellow (text-yellow-600 hover:text-yellow-700 or bg-yellow-500 hover:bg-yellow-600)
- **Component**: `className="text-yellow-600 hover:text-yellow-700"` or `<Button className="bg-yellow-500 hover:bg-yellow-600">`
- **Examples**: Edit, Update

## Cancel Actions
- **Color**: Gray border (border-gray-300 hover:bg-gray-50)
- **Component**: `<Button variant="outline">` or `className="border border-gray-300 hover:bg-gray-50"`
- **Examples**: Cancel, Back

## Secondary Actions
- **Color**: Gray (bg-gray-100 hover:bg-gray-200)
- **Component**: `<Button variant="secondary">`
- **Examples**: View Details, Download

## Success Messages
- **Background**: bg-green-50 with text-green-700
- **Examples**: Success notifications

## Error Messages
- **Background**: bg-red-50 with text-red-600
- **Examples**: Error notifications

## Button Text Language
- All button text must be in English
- Use consistent terminology:
  - "Add" or "Create" for adding new items
  - "Save" for saving changes
  - "Update" for updating existing items
  - "Delete" or "Remove" for deletion
  - "Cancel" for canceling actions
  - "Back" for navigation back
  - "Edit" for editing items
