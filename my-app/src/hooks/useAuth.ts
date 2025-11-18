import { useNavigate } from '@tanstack/react-router'
import { useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useState } from 'react'
import type { AuthState } from '../types/user'
import { getUsers } from '../services/auth'
import { getStorageItem, setStorageItem } from '../utils/storage'

const AUTH_STORAGE_KEY = 'auth'

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
}

export const useAuth = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [state, setState] = useState<AuthState>(() => 
    getStorageItem<AuthState>(AUTH_STORAGE_KEY, initialState)
  )

  // Sync state with localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      const storedState = getStorageItem<AuthState>(AUTH_STORAGE_KEY, initialState)
      setState(storedState)
    }

    // Listen for storage changes (for cross-tab sync)
    window.addEventListener('storage', handleStorageChange)
    
    // Also check for changes in localStorage on focus
    const handleFocus = () => {
      const storedState = getStorageItem<AuthState>(AUTH_STORAGE_KEY, initialState)
      setState(storedState)
    }
    
    window.addEventListener('focus', handleFocus)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('focus', handleFocus)
    }
  }, [])

  const updateState = (newState: Partial<AuthState>) => {
    const updated = { ...state, ...newState }
    setState(updated)
    setStorageItem(AUTH_STORAGE_KEY, updated)
  }

  const login = useCallback(async (email: string, password: string) => {
    updateState({ isLoading: true, error: null })
    try {
      // Fetch users data using the service function
      const usersData = await getUsers()
      const found = usersData.find(
        (u) => u.email === email && u.password === password
      )

      if (!found) {
        throw new Error('Invalid credentials')
      }

      // Update state after successful login
      updateState({ user: found, isAuthenticated: true, isLoading: false, error: null })
      navigate({ to: found.role === 'admin' ? '/admin/dashboard' : '/user/dashboard' })
    } catch (error) {
      updateState({ error: (error as Error).message, isLoading: false })
    }
  }, [navigate])

  const logout = useCallback(() => {
    updateState({ user: null, isAuthenticated: false, isLoading: false, error: null })
    queryClient.clear()
    navigate({ to: '/login' })
  }, [navigate, queryClient])

  return {
    ...state,
    login,
    logout,
  }
}
