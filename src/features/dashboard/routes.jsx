import RouteProtegee from '../auth/components/RouteProtegee'
import TableauDeBord from './pages/TableauDeBord'

export const routesDashboard = [
  {
    path: '/tableau-de-bord',
    element: (
      <RouteProtegee>
        <TableauDeBord />
      </RouteProtegee>
    ),
  },
]
