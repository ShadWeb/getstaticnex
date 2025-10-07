import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'

interface User {
  email: string;
  id: string;
  username: string;
  age: number;
}

const fetchUser = async (id: string): Promise<User> => {
  const res = await fetch(`/api/users/${id}`)
  
  if (!res.ok) {
    throw new Error(`خطا در دریافت اطلاعات: ${res.status}`)
  }
  
  const data: User = await res.json()
  return data
}

function UserProfile() {
  const router = useRouter()
  const { id } = router.query
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    if (id) {
      loadUserData()
    }
  }, [id])

  const loadUserData = async () => {
    try {
      setLoading(true)
      setError('')
      const userData = await fetchUser(id as string)
      setUser(userData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطای ناشناخته رخ داده است')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-sm mx-auto mt-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
          {error}
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="max-w-sm mx-auto mt-8">
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
          کاربری یافت نشد
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto mt-8 mb-8 text-black">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg text-black overflow-hidden">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold mx-2">پروفایل کاربر</h1>
          </div>

          {/* User Info */}
          <div className="bg-white bg-opacity-10 p-6 rounded-xl text-black backdrop-blur-sm">
            <InfoRow label="شناسه کاربری" value={user.id} />
            <InfoRow label="نام کاربری" value={user.username} />
            <InfoRow label="ایمیل" value={user.email} />
            <InfoRow label="سن" value={`${user.age} سال`} />
          </div>

          {/* Status Badge */}
          <div className="mt-6 flex justify-center">
            <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg text-sm font-medium">
              {user.age >= 18 ? 'کاربر بزرگسال' : 'کاربر نوجوان'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Component for displaying user info rows
const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex justify-between items-center py-3 border-b border-white border-opacity-20 last:border-b-0">
    <span className="text-black text-opacity-80 font-medium">{label}</span>
    <span className="text-black font-semibold">{value}</span>
  </div>
)

export default UserProfile