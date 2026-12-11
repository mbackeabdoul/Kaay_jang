import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PanelRightClose, PanelRightOpen } from 'lucide-react'
import toast from 'react-hot-toast'
import { rejoindreLive, terminerLive } from '../api'
import { useAppel } from '../../../shared/hooks/useAppel'
import SalleLive from '../components/SalleLive'
import EcranEssai from '../components/EcranEssai'
import PanneauAttente from '../components/PanneauAttente'

export default function PageSalle() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [acces, setAcces] = useState(null)
  const [reglages, setReglages] = useState(null)
  const [panneauOuvert, setPanneauOuvert] = useState(true)
  const [nombreDemandesEnAttente, setNombreDemandesEnAttente] = useState(0)
  const finParLeProfesseur = useRef(false)
  const { erreurs, chargement, appeler } = useAppel(true)

  useEffect(() => {
    let annule = false

    appeler(async () => {
      const reponse = await rejoindreLive(id)
      if (!annule) setAcces(reponse)
    })

    return () => {
      annule = true
    }
  }, [id])

  const estHote = acces?.role === 'host'
  const pageDeRetour = estHote ? '/enseignant/lives' : '/lives'

  function surSortie(raison, message) {
    if (raison === 'coupure' && !finParLeProfesseur.current) {
      toast.error(message)
    }
    navigate(pageDeRetour)
  }

  async function terminer() {
    if (!window.confirm('Terminer le live pour tout le monde ?')) return

    finParLeProfesseur.current = true
    const reussi = await appeler(async () => {
      await terminerLive(id)
      toast.success('Live terminé.')
    })

    if (reussi) navigate(pageDeRetour)
  }

  return (
    <div className="salle-ecran">
      <div className="salle-entete">
        <h2 className="view-title">Cours en direct</h2>

        {estHote && (
          <div className="studio-row-actions">
            <button
              type="button"
              className="btn-outline btn-sm"
              aria-expanded={panneauOuvert}
              aria-controls="salle-attente-panel"
              title={nombreDemandesEnAttente + ' demande(s) en attente'}
              onClick={() => setPanneauOuvert((ouvert) => !ouvert)}
            >
              {panneauOuvert ? <PanelRightClose size={16} /> : <PanelRightOpen size={16} />}
              {panneauOuvert ? "Fermer la salle d'attente" : "Ouvrir la salle d'attente"}
              {nombreDemandesEnAttente > 0 && (
                <span className="attente-badge" aria-label={nombreDemandesEnAttente + ' demandes à accepter'}>
                  {nombreDemandesEnAttente}
                </span>
              )}
            </button>
            <button type="button" className="btn-royal btn-sm" onClick={terminer}>
              Terminer le live
            </button>
          </div>
        )}
      </div>

      {chargement && <p>Entrée dans la salle...</p>}

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      {acces && (
        <div className="salle-corps">
          {reglages ? (
            <SalleLive
              reglages={reglages}
              liveId={id}
              jeton={acces.token}
              urlLivekit={acces.livekit_url}
              estHote={estHote}
              surSortie={surSortie}
            />
          ) : (
            <EcranEssai estHote={estHote} surEntrer={setReglages} />
          )}

          {/* Toujours monté : la salle d'attente continue de se mettre à jour même fermée. */}
          {estHote && (
            <div
              id="salle-attente-panel"
              className={panneauOuvert ? 'salle-cote' : 'salle-cote ferme'}
              hidden={!panneauOuvert}
              aria-hidden={!panneauOuvert}
              inert={!panneauOuvert}
            >
              <PanneauAttente
                liveId={id}
                surNombreEnAttente={setNombreDemandesEnAttente}
                fermer={() => setPanneauOuvert(false)}
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}