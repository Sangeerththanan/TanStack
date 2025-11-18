import { createRoute } from '@tanstack/react-router'
import { rootRoute } from './root'
import { UserDashboard } from '../pages/user/UserDashboard'

export const userDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/user/dashboard',
  component: UserDashboard,
})
