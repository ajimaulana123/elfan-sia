import { redirect } from 'next/navigation'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import ProfileForm from './ProfileForm'

export default async function ProfilePage() {
  const session = await verifySession()

  if (!session) {
    redirect('/login')
  }

  // Only GURU and ADMIN can access profile
  if (session.role === 'MAHASISWA') {
    redirect('/dashboard')
  }

  const profile = await prisma.profile_staff.findUnique({
    where: { userId: session.userId },
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
            Profile Saya
          </h1>
          <p className="text-gray-600">Kelola informasi profil Anda</p>
        </div>
        
        <ProfileForm 
          profile={profile} 
          userRole={session.role}
          userEmail={session.email}
        />
      </div>
    </div>
  )
}
