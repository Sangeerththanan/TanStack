import type { User } from '../types/user'
import { getStorageItem, setStorageItem } from '../utils/storage'

const USERS_STORAGE_KEY = 'users'

export const getUsers = async (): Promise<User[]> => {
    const response = await fetch('/mock/users.json')
    const defaultUsers: User[] = await response.json()
  return getStorageItem<User[]>(USERS_STORAGE_KEY, defaultUsers)
}

export const addUser = async (user: User) => {
  const users = await getUsers()
  users.push(user)
  setStorageItem(USERS_STORAGE_KEY, users)
  return user
}
