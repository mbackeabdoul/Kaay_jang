import { Outlet, useLocation } from 'react-router-dom'
import EnTetePublic from '../../shared/components/EnTetePublic'
import PiedDePage from '../../shared/components/PiedDePage'
import '../../styles/public.css'
import '../../styles/composants.css'

export default function LayoutPublic() {
  const { pathname } = useLocation()
  const estAccueil = pathname === '/'

  return (
    <div className="public-shell">
      <EnTetePublic />

      <main className="public-main">
        {estAccueil ? (
          <Outlet />
        ) : (
          <div className="public-contenu">
            <section className="view active">
              <Outlet />
            </section>
          </div>
        )}
      </main>

      <PiedDePage />
    </div>
  )
}
