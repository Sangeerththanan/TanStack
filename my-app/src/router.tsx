import { createRouter, RouterProvider } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { rootRoute } from './routes/root'
import { authRoute } from './routes/authRoutes'
import { adminDashboardRoute } from './routes/adminRoutes'
import { userDashboardRoute } from './routes/userRoutes'


const routeTree = rootRoute.addChildren([
    authRoute,
    adminDashboardRoute,
    userDashboardRoute,
])

export const router = createRouter({
    routeTree,
})

const queryClient = new QueryClient()

export const AppRouterProvider = () => (
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>
)
