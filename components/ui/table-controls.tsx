'use client'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

type TableControlsProps = {
  searchValue: string
  onSearchChange: (value: string) => void
  entriesPerPage: number
  onEntriesChange: (value: number) => void
  totalEntries: number
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  filterOptions?: {
    label: string
    value: string
    options: { label: string; value: string }[]
    onChange: (value: string) => void
  }[]
}

export function TableControls({
  searchValue,
  onSearchChange,
  entriesPerPage,
  onEntriesChange,
  totalEntries,
  currentPage,
  totalPages,
  onPageChange,
  filterOptions = []
}: TableControlsProps) {
  const startEntry = totalEntries === 0 ? 0 : (currentPage - 1) * entriesPerPage + 1
  const endEntry = Math.min(currentPage * entriesPerPage, totalEntries)

  return (
    <div className="space-y-4">
      {/* Top Controls: Show entries, Filters, and Search */}
      <div className="space-y-3">
        {/* Row 1: Show entries and Filters */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Show entries */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 whitespace-nowrap">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => onEntriesChange(Number(e.target.value))}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors bg-white"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <span className="text-sm text-gray-600 whitespace-nowrap">entries</span>
          </div>

          {/* Filters */}
          {filterOptions.length > 0 && (
            <>
              {filterOptions.map((filter, index) => (
                <div key={index} className="flex items-center gap-2">
                  <label className="text-sm text-gray-600 whitespace-nowrap font-medium">
                    {filter.label}:
                  </label>
                  <select
                    value={filter.value}
                    onChange={(e) => filter.onChange(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors bg-white min-w-[140px]"
                  >
                    {filter.options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Row 2: Search */}
        <div className="relative w-full max-w-md">
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <Input
            type="text"
            placeholder="Search..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 pr-9 py-2 border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors w-full"
          />
          {searchValue && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Bottom: Info and Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-200">
        {/* Info - Always show */}
        <div className="text-sm text-gray-600">
          Showing <span className="font-medium text-gray-900">{startEntry}</span> to <span className="font-medium text-gray-900">{endEntry}</span> of <span className="font-medium text-gray-900">{totalEntries}</span> entries
        </div>

        {/* Pagination Buttons - Only show if more than 1 page */}
        {totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 h-9 text-sm"
            >
              Previous
            </Button>

            <div className="flex gap-1">
              {/* First page */}
              {currentPage > 3 && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(1)}
                    className="w-9 h-9 p-0"
                  >
                    1
                  </Button>
                  {currentPage > 4 && (
                    <span className="flex items-center px-2 text-gray-400 text-sm">...</span>
                  )}
                </>
              )}

              {/* Pages around current */}
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(
                  (page) =>
                    page === currentPage ||
                    page === currentPage - 1 ||
                    page === currentPage + 1 ||
                    page === currentPage - 2 ||
                    page === currentPage + 2
                )
                .map((page) => (
                  <Button
                    key={page}
                    variant={page === currentPage ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => onPageChange(page)}
                    className={`w-9 h-9 p-0 ${
                      page === currentPage
                        ? 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600'
                        : ''
                    }`}
                  >
                    {page}
                  </Button>
                ))}

              {/* Last page */}
              {currentPage < totalPages - 2 && (
                <>
                  {currentPage < totalPages - 3 && (
                    <span className="flex items-center px-2 text-gray-400 text-sm">...</span>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(totalPages)}
                    className="w-9 h-9 p-0"
                  >
                    {totalPages}
                  </Button>
                </>
              )}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 h-9 text-sm"
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
