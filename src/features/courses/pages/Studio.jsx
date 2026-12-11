import { Link } from 'react-router-dom'
import { FolderOpen } from 'lucide-react'
import BarreRecherche from '../../../shared/components/BarreRecherche'
import EtatVide from '../../../shared/components/EtatVide'
import FiltresPastilles from '../../../shared/components/FiltresPastilles'
import Pagination from '../../../shared/components/Pagination'
import { useStudioCours } from '../hooks/useStudioCours'
import LigneCours from '../components/studio/LigneCours'
import '../../../styles/composants.css'

const FILTRES = [
  { cle: 'all', texte: 'Tous' },
  { cle: 'published', texte: 'Publiés' },
  { cle: 'draft', texte: 'Brouillons' },
  { cle: 'archived', texte: 'Archivés' },
]

export default function Studio() {
  const studio = useStudioCours()
  const { cours, chargement, erreurs, recherche } = studio

  return (
    <>
      <div className="view-header">
        <div>
          <span className="eyebrow">Studio Pédagogique</span>
          <h2 className="view-title">Gestion des cours</h2>
          <p className="view-sub">Créez, publiez et organisez vos cours.</p>
        </div>
        <Link to="/enseignant/cours/nouveau" className="btn-royal">
          + Nouveau cours
        </Link>
      </div>

      <FiltresPastilles options={FILTRES} valeur={studio.filtre} surChoix={studio.setFiltre} etiquette="Filtrer par statut" />

      <BarreRecherche
        valeur={studio.saisie}
        surChangement={studio.setSaisie}
        tropCourt={studio.tropCourt}
        placeholder="Rechercher dans mes cours"
      />

      {chargement && cours.length === 0 && <p>Chargement...</p>}

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      {!chargement && erreurs.length === 0 && cours.length === 0 && (
        <EtatVide
          Icone={FolderOpen}
          titre={recherche ? 'Aucun résultat' : 'Aucun cours ici'}
          texte={recherche ? 'Aucun cours ne correspond à « ' + recherche + ' ».' : 'Créez votre premier cours pour le voir apparaître.'}
          lien={recherche ? undefined : '/enseignant/cours/nouveau'}
          texteLien="Créer un cours"
        />
      )}

      {cours.length > 0 && (
        <div className="tableau-donnees">
          <table>
            <thead>
              <tr>
                <th>Cours</th>
                <th>Statut</th>
                <th>Créé le</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cours.map((unCours) => (
                <LigneCours
                  key={unCours.id}
                  cours={unCours}
                  surPublier={studio.publier}
                  surArchiver={studio.archiver}
                  surSupprimer={studio.supprimer}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination meta={studio.meta} surChangement={studio.changerPage} />
    </>
  )
}
