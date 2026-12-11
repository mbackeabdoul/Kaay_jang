import { useRoutes, Navigate } from 'react-router-dom'
import { routesAuth } from '../features/auth/routes'
import { routesEnrollments } from '../features/enrollments/routes'
import { routesCourses, routesCoursesPubliques } from '../features/courses/routes'
import { routesUsers } from '../features/users/routes'
import { routesDashboard } from '../features/dashboard/routes'
import RouteProtegee from '../features/auth/components/RouteProtegee'
import Layout from './layout/Layout'
import LayoutPublic from './layout/LayoutPublic'
import { routesLives, routesLivesPubliques } from '../features/lives/routes'
export default function Router() {
  const pages = useRoutes([
    ...routesAuth,
    {
      element: <LayoutPublic />,
      // children: [...routesCoursesPubliques],
      children: [...routesCoursesPubliques, ...routesLivesPubliques],
    },
    {
      element: (
        <RouteProtegee>
          <Layout />
        </RouteProtegee>
      ),
      // children: [...routesEnrollments, ...routesCourses, ...routesUsers],
      children: [...routesDashboard, ...routesEnrollments, ...routesCourses, ...routesLives, ...routesUsers],
    },
    { path: '*', element: <Navigate to="/" /> },
  ])

  return pages
}