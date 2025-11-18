import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Card } from '../../components/Card'
import { Input } from '../../components/Input'
import { Button } from '../../components/Button'
import { validateLoginForm } from '../../utils/validators'
import { getUsers } from '../../services/auth'
import { setStorageItem } from '../../utils/storage'

const AUTH_STORAGE_KEY = 'auth'

export const Login = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [generalError, setGeneralError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setGeneralError('')

    // Validate the form inputs
    const validation = validateLoginForm({ email, password })
    if (!validation.valid) {
      setErrors(validation.errors)
      return
    }

    setIsLoading(true)
    try {
      // Fetch users from the auth service
      const usersData = await getUsers()
      const found = usersData.find((u) => u.email === email && u.password === password)

      if (!found) {
        setGeneralError('Invalid email or password')
        setIsLoading(false)
        return
      }

      // Successfully authenticated, set auth state in storage
      const authState = {
        user: found,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      }
      setStorageItem(AUTH_STORAGE_KEY, authState)

      // Navigate to appropriate route based on user role
      navigate({
        to: found.role === 'admin' ? '/admin/dashboard' : '/user/dashboard',
      })
    } catch (error) {
      setGeneralError((error as Error).message)
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">TanStack</h1>
          <p className="text-gray-600 mt-2">Sign in to your account</p>
        </div>

        {generalError && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {generalError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            placeholder="Enter your email"
          />

          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            placeholder="Enter your password"
          />

          <Button type="submit" isLoading={isLoading} className="w-full">
            Sign In
          </Button>
        </form>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-2">Demo Credentials:</p>
          <div className="space-y-1 text-xs text-gray-700">
            <p>
              <strong>Admin:</strong> admin@example.com / admin123
            </p>
            <p>
              <strong>user:</strong> user@example.com / user123
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
