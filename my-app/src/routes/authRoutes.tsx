import { createRoute } from '@tanstack/react-router'
import { rootRoute } from './root'
import {Login} from '../pages/auth/Login'

export const authRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: Login,
})
