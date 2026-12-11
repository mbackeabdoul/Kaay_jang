import RouteProtegee from '../auth/components/RouteProtegee'
import Administration from './pages/Administration'
import Profil from './pages/Profil'
export const routesUsers = [
  {
    path: '/admin',
    element: (
      <RouteProtegee roles={['admin']}>
        <Administration />
      </RouteProtegee>
    ),
  },
    {
    path: '/profil',
    element: (
      <RouteProtegee>
        <Profil />
      </RouteProtegee>
    ),
  },
]