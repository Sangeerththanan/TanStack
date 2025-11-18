import { createRoute } from '@tanstack/react-router'
import { rootRoute } from './root'
import { AdminDashboard } from '../pages/admin/AdminDashboard'

export const adminDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/dashboard',
  component: AdminDashboard,
})
