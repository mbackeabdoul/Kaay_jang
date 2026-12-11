import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import EtatVide from '../../../shared/components/EtatVide'
import Pagination from '../../../shared/components/Pagination'
import { useMesInscriptions } from '../hooks/useMesInscriptions'
import CarteInscription from '../components/CarteInscription'
import '../../../styles/cartes-cours.css'
import '../../../styles/composants.css'

const FILTRES = [
  { cle: 'all', texte: 'Tous' },
  { cle: 'approved', texte: 'Acceptés' },
  { cle: 'pending', texte: 'En attente' },
  { cle: 'rejected', texte: 'Refusés' },
]

export default function MesCours() {
  const mesCours = useMesInscriptions()
  const { inscriptions, chargement, erreurs } = mesCours

  return (
    <>
      <div className="view-header">
        <div>
          <span className="eyebrow">Mon apprentissage</span>
          <h2 className="view-title">Mes cours inscrits</h2>
          <p className="view-sub">Retrouvez vos cours et suivez l’état de vos demandes.</p>
        </div>
        <Link to="/catalogue" className="btn-royal">
          Explorer le catalogue
        </Link>
      </div>

      {inscriptions.length > 0 && (
        <div className="filter-bar">
          {FILTRES.map((filtre) => (
            <button
              key={filtre.cle}
              type="button"
              className={mesCours.statut === filtre.cle ? 'filter-pill active' : 'filter-pill'}
              onClick={() => mesCours.choisirStatut(filtre.cle)}
            >
              {filtre.texte} ({mesCours.compteurs[filtre.cle]})
            </button>
          ))}
        </div>
      )}

      {chargement && <p>Chargement de vos cours...</p>}

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      {!chargement && erreurs.length === 0 && inscriptions.length === 0 && (
        <EtatVide
          Icone={BookOpen}
          titre="Aucun cours pour le moment"
          texte="Parcourez le catalogue et envoyez une demande d’inscription pour commencer."
          lien="/catalogue"
          texteLien="Explorer le catalogue"
        />
      )}

      {inscriptions.length > 0 && mesCours.inscriptionsDeLaPage.length === 0 && (
        <EtatVide Icone={BookOpen} titre="Aucun cours dans cette catégorie" texte="Changez de filtre pour voir vos autres cours." />
      )}

      <div className="cours-grille">
        {mesCours.inscriptionsDeLaPage.map((inscription) => (
          <CarteInscription key={inscription.id} inscription={inscription} />
        ))}
      </div>

      <Pagination meta={mesCours.meta} surChangement={mesCours.changerPage} />
    </>
  )
}
