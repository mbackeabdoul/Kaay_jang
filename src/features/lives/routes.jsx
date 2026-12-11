import RouteProtegee from '../auth/components/RouteProtegee'
import StudioLives from './pages/StudioLives'
import LivesApprenant from './pages/LivesApprenant'
import PageSalle from './pages/PageSalle'
import LienPublic from './pages/LienPublic'

export const routesLivesPubliques = [{ path: '/live/:code', element: <LienPublic /> }]

export const routesLives = [
  {
    path: '/enseignant/lives',
    element: (
      <RouteProtegee roles={['teacher']}>
        <StudioLives />
      </RouteProtegee>
    ),
  },
  {
    path: '/lives',
    element: (
      <RouteProtegee roles={['learner']}>
        <LivesApprenant />
      </RouteProtegee>
    ),
  },
  {
    path: '/lives/:id/salle',
    element: (
      <RouteProtegee roles={['teacher', 'learner']}>
        <PageSalle />
      </RouteProtegee>
    ),
  },
]