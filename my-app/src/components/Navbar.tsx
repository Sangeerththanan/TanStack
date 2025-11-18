import { Link } from '@tanstack/react-router'
import type { User } from '../types/user'

interface NavbarProps {
  user: User | null
  onLogout: () => void
}

export const Navbar = ({ user, onLogout }: NavbarProps) => {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold hover:text-blue-100">
          TanStack
        </Link>

        {user ? (
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              {/* Admin and User links */}
              {user.role === 'admin' ? (
                <Link to="/admin/dashboard" className="hover:text-blue-100">
                  Dashboard
                </Link>
              ) : (
                <Link to="/user/dashboard" className="hover:text-blue-100">
                  Dashboard
                </Link>
              )}
            </div>
            <span className="text-sm">
              {user.name} ({user.role})
            </span>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link to="/login" className="hover:text-blue-100">
              Login
            </Link>
            <Link to="/signup" className="hover:text-blue-100">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
