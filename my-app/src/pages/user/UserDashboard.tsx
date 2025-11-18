import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useFetchUser, useUpdateUserMutation } from '../../hooks/useUserMutations'
import { Card } from '../../components/Card'
import { Button } from '../../components/Button'
import { Input } from '../../components/Input'
import type { User } from '../../types/user'

export const UserDashboard = () => {
  const { user: authUser } = useAuth()
  const { data: user, isLoading } = useFetchUser(authUser?.id || '')
  const updateUserMutation = useUpdateUserMutation()

  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState<Partial<User>>({
    name: user?.name || '',
    email: user?.email || '',
    password: user?.password || '',
  })

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!authUser?.id) return

    if (!formData.name || !formData.email || !formData.password) {
      alert('Please fill all fields')
      return
    }

    await updateUserMutation.mutateAsync({
      id: authUser.id,
      data: formData as Partial<User>,
    })
    setIsEditing(false)
  }

  if (isLoading) {
    return <div className="text-center py-8">Loading profile...</div>
  }

  if (!user) {
    return <div className="text-center py-8 text-red-600">User not found</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">User Dashboard</h1>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)} className="bg-blue-600 hover:bg-blue-700">
            Edit Profile
          </Button>
        )}
      </div>

      {/* Profile Card */}
      <Card>
        <h2 className="text-2xl font-semibold mb-6 text-gray-900">My Profile</h2>

        {isEditing ? (
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <Input
              label="Name"
              type="text"
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter your name"
            />
            <Input
              label="Email"
              type="email"
              value={formData.email || ''}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Enter your email"
            />
            <Input
              label="Password"
              type="password"
              value={formData.password || ''}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Enter your password"
            />
            <div className="flex gap-2">
              <Button
                type="submit"
                isLoading={updateUserMutation.isPending}
                className="flex-1"
              >
                Save Changes
              </Button>
              <Button
                type="button"
                onClick={() => {
                  setIsEditing(false)
                  setFormData({
                    name: user.name,
                    email: user.email,
                    password: user.password,
                  })
                }}
                className="flex-1 bg-gray-500 hover:bg-gray-600"
              >
                Cancel
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Name</p>
                <p className="text-lg font-semibold text-gray-900">{user.name}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Email</p>
                <p className="text-lg font-semibold text-gray-900">{user.email}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Role</p>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    user.role === 'admin'
                      ? 'bg-purple-100 text-purple-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {user.role}
                </span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">User ID</p>
                <p className="text-lg font-semibold text-gray-900">{user.id}</p>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Welcome Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Welcome, {user.name}!</h3>
        <p className="text-gray-600">
          You are logged in as a <span className="font-semibold">{user.role}</span> user. You can view and manage your profile information here.
        </p>
      </Card>
    </div>
  )
}
