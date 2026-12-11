import { useState, useEffect } from 'react'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import Notifications from '../../features/enrollments/components/Notifications'
import MenuUtilisateur from '../../features/auth/components/MenuUtilisateur'

export default function Topbar({ menuOuvert, basculerMenu }) {
  const [ouvert, setOuvert] = useState('')

  useEffect(() => {
    function fermer() {
      setOuvert('')
    }

    document.addEventListener('click', fermer)
    return () => document.removeEventListener('click', fermer)
    
  }, [])

  function basculer(event, nom) {
    event.stopPropagation()
    setOuvert(ouvert === nom ? '' : nom)
  }

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="sidebar-toggle"
          aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOuvert}
          aria-controls="app-sidebar"
          onClick={basculerMenu}
        >
          {menuOuvert ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
        </button>
      </div>

      <div className="topbar-right">
        <Notifications ouvert={ouvert === 'notif'} basculer={(event) => basculer(event, 'notif')} />
        <MenuUtilisateur ouvert={ouvert === 'user'} basculer={(event) => basculer(event, 'user')} />
      </div>
    </header>
  )
}