import { Outlet, createRootRoute } from '@tanstack/react-router'
import { Navbar } from '../components/Navbar'
import { useAuth } from '../hooks/useAuth'

const RootComponent = () => {
    const { user, logout } = useAuth()
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar user={user} onLogout={logout} />
        <main className="flex-1 max-w-7xl mx-auto w-full p-4">
            <Outlet />
        </main>
        </div>
    )
}

export const rootRoute = createRootRoute({
  component: RootComponent,
})
