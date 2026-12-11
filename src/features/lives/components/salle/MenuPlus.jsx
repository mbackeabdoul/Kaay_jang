import { useRef, useState } from 'react'
import { ClipboardList, Ellipsis, Info, Maximize, MicOff, Minimize, UserCheck } from 'lucide-react'
import { useFermetureAuClic } from '../../hooks/useFermetureAuClic'

export default function MenuPlus({
  estHote,
  connecte,
  appelPresence,
  nombreConfirmations,
  pleinEcran,
  surAppelPresence,
  surQuiz,
  surCouperTous,
  surPleinEcran,
  surDiagnostic,
}) {
  const [ouvert, setOuvert] = useState(false)
  const refMenu = useRef(null)

  useFermetureAuClic(ouvert, refMenu, () => setOuvert(false))

  function choisir(action) {
    return () => {
      action()
      setOuvert(false)
    }
  }

  return (
    <div className="menu-plus" ref={refMenu}>
      <button
        type="button"
        className={ouvert ? 'controle-btn partage' : 'controle-btn'}
        onClick={() => setOuvert(!ouvert)}
        aria-haspopup="menu"
        aria-expanded={ouvert}
        title="Plus d’options"
        aria-label="Plus d’options"
      >
        <Ellipsis size={22} />
        {appelPresence && <span className="controle-badge">{nombreConfirmations}</span>}
      </button>

      {ouvert && (
        <div className="menu-plus-liste" role="menu">
          {estHote && (
            <>
              <p className="menu-plus-titre">Outils du professeur</p>
              <button type="button" role="menuitem" className="menu-plus-item" disabled={!connecte} onClick={choisir(surAppelPresence)}>
                <UserCheck size={18} />
                {appelPresence ? 'Terminer l’appel de présence' : 'Appel de présence'}
              </button>
              <button type="button" role="menuitem" className="menu-plus-item" disabled={!connecte} onClick={choisir(surQuiz)}>
                <ClipboardList size={18} />
                Quiz
              </button>
              <button type="button" role="menuitem" className="menu-plus-item" disabled={!connecte} onClick={choisir(surCouperTous)}>
                <MicOff size={18} />
                Couper tous les micros
              </button>
              <hr className="menu-plus-separateur" />
            </>
          )}
          <button type="button" role="menuitem" className="menu-plus-item" onClick={choisir(surPleinEcran)}>
            {pleinEcran ? <Minimize size={18} /> : <Maximize size={18} />}
            {pleinEcran ? 'Quitter le plein écran' : 'Plein écran'}
          </button>
          <button type="button" role="menuitem" className="menu-plus-item" onClick={choisir(surDiagnostic)}>
            <Info size={18} />
            Infos de connexion
          </button>
        </div>
      )}
    </div>
  )
}
