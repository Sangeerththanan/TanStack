import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { User } from '../types/user'
import {
  fetchAllUsers,
  addUserService,
  updateUserService,
  deleteUserService,
  getUserById,
} from '../services/user'

// Query Keys
export const USERS_QUERY_KEY = ['users']
export const USER_QUERY_KEY = (id: string) => ['user', id]

/**
 * Query hook to fetch all users
 */
export const useFetchUsers = () => {
  return useQuery({
    queryKey: USERS_QUERY_KEY,
    queryFn: fetchAllUsers,
  })
}

/**
 * Query hook to fetch a single user by ID
 */
export const useFetchUser = (id: string) => {
  return useQuery({
    queryKey: USER_QUERY_KEY(id),
    queryFn: () => getUserById(id),
    enabled: !!id,
  })
}

/**
 * Mutation hook to add a new user
 */
export const useAddUserMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (newUser: Omit<User, 'id'>) => addUserService(newUser),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY })
    },
    onError: (error) => {
      console.error('Failed to add user:', error)
    },
  })
}

/**
 * Mutation hook to update an existing user
 */
export const useUpdateUserMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<User> }) =>
      updateUserService(id, data),
    onSuccess: (updatedUser) => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY })
      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY(updatedUser.id) })
    },
    onError: (error) => {
      console.error('Failed to update user:', error)
    },
  })
}

/**
 * Mutation hook to delete a user
 */
export const useDeleteUserMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteUserService(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY })
    },
    onError: (error) => {
      console.error('Failed to delete user:', error)
    },
  })
}
