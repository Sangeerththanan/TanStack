import type { User } from '../types/user'
import { getUsers } from './auth'
import { setStorageItem } from '../utils/storage'

const USERS_STORAGE_KEY = 'users'

/**
 * Fetch all users from storage
 */
export const fetchAllUsers = async (): Promise<User[]> => {
  return await getUsers()
}

/**
 * Create a new user
 */
export const addUserService = async (user: Omit<User, 'id'>): Promise<User> => {
  const users = await getUsers()
  const newUser: User = {
    ...user,
    id: Date.now().toString(),
  }
  users.push(newUser)
  setStorageItem(USERS_STORAGE_KEY, users)
  return newUser
}

/**
 * Update an existing user
 */
export const updateUserService = async (
  id: string,
  updatedData: Partial<User>
): Promise<User> => {
  const users = await getUsers()
  const index = users.findIndex((u) => u.id === id)

  if (index === -1) {
    throw new Error('User not found')
  }

  const updatedUser = { ...users[index], ...updatedData }
  users[index] = updatedUser
  setStorageItem(USERS_STORAGE_KEY, users)
  return updatedUser
}

/**
 * Delete a user by ID
 */
export const deleteUserService = async (id: string): Promise<void> => {
  const users = await getUsers()
  const filteredUsers = users.filter((u) => u.id !== id)

  if (filteredUsers.length === users.length) {
    throw new Error('User not found')
  }

  setStorageItem(USERS_STORAGE_KEY, filteredUsers)
}

/**
 * Get a single user by ID
 */
export const getUserById = async (id: string): Promise<User> => {
  const users = await getUsers()
  const user = users.find((u) => u.id === id)

  if (!user) {
    throw new Error('User not found')
  }

  return user
}
