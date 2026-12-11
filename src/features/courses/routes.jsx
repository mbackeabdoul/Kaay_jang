import RouteProtegee from '../auth/components/RouteProtegee'
import Studio from './pages/Studio'
import Accueil from './pages/Accueil'
import Catalogue from './pages/Catalogue'
import DetailCours from './pages/DetailCours'
import EditionCours from './pages/EditionCours'
export const routesCoursesPubliques = [
  { path: '/', element: <Accueil /> },
  { path: '/catalogue', element: <Catalogue /> },
  { path: '/cours/:id', element: <DetailCours /> },
]

export const routesCourses = [
  {
    path: '/enseignant',
    element: (
      <RouteProtegee roles={['teacher', 'admin']}>
        <Studio />
      </RouteProtegee>
    ),
  },
    {
    path: '/enseignant/cours/nouveau',
    element: (
      <RouteProtegee roles={['teacher', 'admin']}>
        <EditionCours />
      </RouteProtegee>
    ),
  },
  {
    path: '/enseignant/cours/:id',
    element: (
      <RouteProtegee roles={['teacher', 'admin']}>
        <EditionCours />
      </RouteProtegee>
    ),
  },
]