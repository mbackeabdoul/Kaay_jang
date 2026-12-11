import { UserCheck } from 'lucide-react'
import BarreRecherche from '../../../shared/components/BarreRecherche'
import EtatVide from '../../../shared/components/EtatVide'
import FiltresPastilles from '../../../shared/components/FiltresPastilles'
import Pagination from '../../../shared/components/Pagination'
import { useDemandes } from '../hooks/useDemandes'
import TableauDemandes from '../components/TableauDemandes'
import '../../../styles/admin.css'
import '../../../styles/composants.css'

const FILTRES = [
  { cle: 'pending', texte: 'En attente' },
  { cle: 'approved', texte: 'Acceptées' },
  { cle: 'rejected', texte: 'Refusées' },
]

const MESSAGES_VIDES = {
  pending: 'Aucune demande en attente.',
  approved: 'Aucune inscription acceptée.',
  rejected: 'Aucune demande refusée.',
}

export default function Demandes() {
  const demandes = useDemandes()
  const { chargement, erreurs, recherche } = demandes

  return (
    <>
      <div className="view-header">
        <div>
          <span className="eyebrow">Studio Pédagogique</span>
          <h2 className="view-title">Demandes d’inscription</h2>
          <p className="view-sub">Acceptez ou refusez les apprenants qui veulent suivre vos cours.</p>
        </div>
      </div>

      <FiltresPastilles options={FILTRES} valeur={demandes.statut} surChoix={demandes.setStatut} etiquette="Filtrer par statut" />

      <BarreRecherche
        valeur={demandes.saisie}
        surChangement={demandes.setSaisie}
        tropCourt={demandes.tropCourt}
        placeholder="Rechercher un apprenant ou un cours (3 lettres minimum)"
      />

      {chargement && demandes.demandes.length === 0 && <p>Chargement...</p>}

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      {!chargement && erreurs.length === 0 && demandes.demandes.length === 0 && (
        <EtatVide
          Icone={UserCheck}
          titre="Rien à afficher"
          texte={recherche ? 'Aucune demande ne correspond à « ' + recherche + ' ».' : MESSAGES_VIDES[demandes.statut]}
        />
      )}

      {demandes.demandes.length > 0 && (
        <TableauDemandes
          demandes={demandes.demandes}
          surAccepter={demandes.accepter}
          surRefuser={demandes.refuser}
          surRetirer={demandes.retirerAcces}
        />
      )}

      <Pagination meta={demandes.meta} surChangement={demandes.changerPage} />
    </>
  )
}
