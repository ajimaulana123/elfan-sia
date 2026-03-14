'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

type Siswa = {
  id: string
  email: string
  profileMahasiswa?: {
    namaLengkap: string | null
    nip: string | null
  } | null
  profile?: {
    namaLengkap: string | null
    nip: string | null
  } | null
}

type Props = {
  mataKuliahId: string
  siswaList: Siswa[]
  onSuccess: () => void
  onClose: () => void
}

type DaySchedule = {
  day: number // 0=Sunday, 1=Monday, etc
  enabled: boolean
}

export default function BulkPresensiSchedule({ mataKuliahId, siswaList, onSuccess, onClose }: Props) {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [defaultStatus, setDefaultStatus] = useState<'HADIR' | 'SAKIT' | 'IZIN' | 'ALFA'>('HADIR')
  const [loading, setLoading] = useState(false)
  const [schedule, setSchedule] = useState<DaySchedule[]>([
    { day: 0, enabled: false }, // Sunday
    { day: 1, enabled: true },  // Monday
    { day: 2, enabled: false }, // Tuesday
    { day: 3, enabled: false }, // Wednesday
    { day: 4, enabled: false }, // Thursday
    { day: 5, enabled: false }, // Friday
    { day: 6, enabled: false }, // Saturday
  ])

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const dayNamesShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const toggleDay = (dayIndex: number) => {
    setSchedule(prev =>
      prev.map(s => s.day === dayIndex ? { ...s, enabled: !s.enabled } : s)
    )
  }

  const generateDates = () => {
    if (!startDate || !endDate) return []

    const dates: Date[] = []
    const start = new Date(startDate)
    const end = new Date(endDate)
    const enabledDays = schedule.filter(s => s.enabled).map(s => s.day)

    if (enabledDays.length === 0) {
      alert('Please select at least one day of the week')
      return []
    }

    let current = new Date(start)
    while (current <= end) {
      if (enabledDays.includes(current.getDay())) {
        dates.push(new Date(current))
      }
      current.setDate(current.getDate() + 1)
    }

    return dates
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const dates = generateDates()
      
      if (dates.length === 0) {
        alert('No dates generated. Please check your date range and schedule.')
        setLoading(false)
        return
      }

      if (dates.length > 100) {
        if (!confirm(`This will create ${dates.length} attendance records for ${siswaList.length} students (${dates.length * siswaList.length} total records). Continue?`)) {
          setLoading(false)
          return
        }
      }

      let successCount = 0
      let failCount = 0

      // Process in batches to avoid overwhelming the server
      for (const date of dates) {
        const dateStr = date.toISOString().split('T')[0]
        
        const promises = siswaList.map(siswa =>
          fetch('/api/presensi/create', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              siswa_id: siswa.id,
              mataKuliahId,
              tanggal: dateStr,
              status: defaultStatus,
            }),
          })
        )

        const results = await Promise.all(promises)
        successCount += results.filter(r => r.ok).length
        failCount += results.filter(r => !r.ok).length
      }

      alert(`Completed!\nSuccess: ${successCount} records\nFailed: ${failCount} records\nTotal dates: ${dates.length}`)
      onSuccess()
      onClose()
    } catch (error) {
      console.error('Error creating bulk attendance:', error)
      alert('An error occurred while creating attendance records')
    } finally {
      setLoading(false)
    }
  }

  const previewDates = generateDates().slice(0, 10)
  const totalDates = generateDates().length

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Bulk Attendance Schedule</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Date Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Start Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full border rounded-md px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                End Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full border rounded-md px-3 py-2"
                required
              />
            </div>
          </div>

          {/* Day Selection */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Select Class Days <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-7 gap-2">
              {schedule.map((day, index) => (
                <button
                  key={day.day}
                  type="button"
                  onClick={() => toggleDay(day.day)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    day.enabled
                      ? 'bg-blue-500 text-white border-blue-600'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <div className="text-xs font-medium">{dayNamesShort[index]}</div>
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Select the days when this class meets
            </p>
          </div>

          {/* Default Status */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Default Status <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {(['HADIR', 'SAKIT', 'IZIN', 'ALFA'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setDefaultStatus(status)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    defaultStatus === status
                      ? status === 'HADIR' ? 'bg-green-500 text-white border-green-600' :
                        status === 'SAKIT' ? 'bg-yellow-500 text-white border-yellow-600' :
                        status === 'IZIN' ? 'bg-blue-500 text-white border-blue-600' :
                        'bg-red-500 text-white border-red-600'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {status === 'HADIR' && 'Present'}
                  {status === 'SAKIT' && 'Sick'}
                  {status === 'IZIN' && 'Permission'}
                  {status === 'ALFA' && 'Absent'}
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          {startDate && endDate && totalDates > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">Preview</h4>
              <div className="space-y-2 text-sm text-blue-800">
                <p>
                  <span className="font-medium">Total class meetings:</span> {totalDates} days
                </p>
                <p>
                  <span className="font-medium">Total students:</span> {siswaList.length}
                </p>
                <p>
                  <span className="font-medium">Total records to create:</span> {totalDates * siswaList.length}
                </p>
                <div>
                  <span className="font-medium">First 10 dates:</span>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {previewDates.map((date, i) => (
                      <span key={i} className="inline-block px-2 py-1 bg-blue-100 rounded text-xs">
                        {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    ))}
                    {totalDates > 10 && (
                      <span className="inline-block px-2 py-1 bg-blue-200 rounded text-xs font-medium">
                        +{totalDates - 10} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Warning */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex gap-2">
              <svg className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div className="text-sm text-yellow-800">
                <p className="font-medium mb-1">Important Notes:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>This will create attendance records for ALL students in this class</li>
                  <li>Duplicate dates will be skipped automatically</li>
                  <li>You can edit individual records later if needed</li>
                  <li>Large date ranges may take a few moments to process</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 justify-end pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={loading || !startDate || !endDate || totalDates === 0}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {loading ? 'Creating...' : `Create ${totalDates} Meetings`}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
