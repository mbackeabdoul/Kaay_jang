import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout() {
  const [menuOuvert, setMenuOuvert] = useState(() => window.matchMedia('(min-width: 901px)').matches)

  useEffect(() => {
    const media = window.matchMedia('(min-width: 901px)')
    function adapterAuViewport() {
      setMenuOuvert(media.matches)
    }

    media.addEventListener('change', adapterAuViewport)
    return () => media.removeEventListener('change', adapterAuViewport)
  }, [])

  function fermerMenuSurMobile() {
    if (window.matchMedia('(max-width: 900px)').matches) setMenuOuvert(false)
  }

  return (
    <div className={menuOuvert ? 'app-shell sidebar-ouvert' : 'app-shell sidebar-ferme'}>
      <Sidebar ouvert={menuOuvert} fermer={fermerMenuSurMobile} />
      {menuOuvert && (
        <button
          type="button"
          className="sidebar-backdrop open"
          aria-label="Fermer le menu"
          onClick={() => setMenuOuvert(false)}
        />
      )}

      <div className="main-area">
        <Topbar menuOuvert={menuOuvert} basculerMenu={() => setMenuOuvert((ouvert) => !ouvert)} />

        <main className="content-stage">
          <section className="view active">
            <Outlet />
          </section>
        </main>
      </div>
    </div>
  )
}