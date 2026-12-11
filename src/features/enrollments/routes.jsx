import RouteProtegee from '../auth/components/RouteProtegee'
import MesCours from './pages/MesCours'
import Demandes from './pages/Demandes'
export const routesEnrollments = [
  {
    path: '/mes-cours',
    element: (
      <RouteProtegee roles={['learner']}>
        <MesCours />
      </RouteProtegee>
    ),
  },
    {
    path: '/enseignant/demandes',
    element: (
      <RouteProtegee roles={['teacher', 'admin']}>
        <Demandes />
      </RouteProtegee>
    ),
  },
]