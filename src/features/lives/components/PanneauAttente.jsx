import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { X } from 'lucide-react'
import {
  getParticipants,
  admettreParticipant,
  refuserParticipant,
  retirerParticipant,
} from '../api'

const delaiRafraichissement = 4000

export default function PanneauAttente({ liveId, surNombreEnAttente, fermer }) {
  const [enAttente, setEnAttente] = useState([])
  const [admis, setAdmis] = useState([])
  const [erreur, setErreur] = useState('')

  async function charger() {
    try {
      const [demandesEnAttente, participantsAdmis] = await Promise.all([
        getParticipants(liveId, 'waiting'),
        getParticipants(liveId, 'admitted'),
      ])
      if (!Array.isArray(demandesEnAttente) || !Array.isArray(participantsAdmis)) {
        throw new Error('La liste des participants reçue est invalide.')
      }
      setEnAttente(demandesEnAttente)
      setAdmis(participantsAdmis)
      surNombreEnAttente(demandesEnAttente.length)
      setErreur('')
    } catch (error) {
      setErreur((error.messages && error.messages[0]) || error.message || 'Impossible de charger la liste.')
    }
  }

  useEffect(() => {
    charger()
    const minuteur = setInterval(charger, delaiRafraichissement)
    return () => clearInterval(minuteur)
  }, [liveId])

  async function decider(action, participant, message) {
    try {
      await action(liveId, participant.id)
      toast.success(message)
      charger()
    } catch (error) {
      toast.error((error.messages && error.messages[0]) || 'Action impossible.')
    }
  }

  function retirer(participant) {
    if (window.confirm('Retirer ' + participant.display_name + ' du live ?')) {
      decider(retirerParticipant, participant, participant.display_name + ' a été retiré.')
    }
  }

  return (
    <aside className="panneau-attente">
      <div className="panneau-attente-entete">
        <h3>Salle d’attente ({enAttente.length})</h3>
        <button type="button" className="btn-outline btn-sm" onClick={fermer} aria-label="Fermer la salle d’attente">
          <X size={16} />
          Fermer
        </button>
      </div>
      {erreur && <p className="form-erreurs">{erreur}</p>}
      {enAttente.length === 0 && <p className="panneau-vide">Personne n’attend.</p>}

      {enAttente.map((participant) => (
        <div key={participant.id} className="attente-ligne">
          <strong>{participant.display_name}</strong>
          <div className="studio-row-actions">
            <button
              type="button"
              className="btn-royal btn-sm"
              onClick={() => decider(admettreParticipant, participant, participant.display_name + ' est entré.')}
            >
              Accepter
            </button>
            <button
              type="button"
              className="btn-outline btn-sm"
              onClick={() => decider(refuserParticipant, participant, 'Demande refusée.')}
            >
              Refuser
            </button>
          </div>
        </div>
      ))}

      <h3>Dans le live ({admis.length})</h3>
      {admis.length === 0 && <p className="panneau-vide">Personne pour l’instant.</p>}

      {admis.map((participant) => (
        <div key={participant.id} className="attente-ligne">
          <strong>{participant.display_name}</strong>
          <button type="button" className="btn-outline btn-sm" onClick={() => retirer(participant)}>
            Retirer
          </button>
        </div>
      ))}
    </aside>
  )
}