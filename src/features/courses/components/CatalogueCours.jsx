import { SearchX } from 'lucide-react'
import BarreRecherche from '../../../shared/components/BarreRecherche'
import EtatVide from '../../../shared/components/EtatVide'
import Pagination from '../../../shared/components/Pagination'
import { useCatalogue } from '../hooks/useCatalogue'
import CarteCours from './CarteCours'
import FiltresCategories from './FiltresCategories'
import '../../../styles/cartes-cours.css'

const COURS_PAR_PAGE = 9

export default function CatalogueCours() {
  const catalogue = useCatalogue(COURS_PAR_PAGE)
  const { courses, meta, chargement, erreurs, recherche, categorie } = catalogue

  const aucunResultat = !chargement && erreurs.length === 0 && courses.length === 0

  return (
    <>
      <div className="catalogue-outils">
        <BarreRecherche
          valeur={catalogue.saisie}
          surChangement={catalogue.setSaisie}
          tropCourt={catalogue.tropCourt}
          placeholder="Rechercher un cours"
        />
        <FiltresCategories
          categories={catalogue.categories}
          categorie={categorie}
          surChoix={catalogue.setCategorie}
        />
      </div>

      {meta && courses.length > 0 && (
        <p className="catalogue-resume">
          {meta.total} cours · page {meta.page} sur {meta.total_pages}
        </p>
      )}

      {chargement && courses.length === 0 && <p>Chargement des cours...</p>}

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      {aucunResultat && (
        <EtatVide
          Icone={SearchX}
          titre="Aucun cours trouvé"
          texte={
            recherche
              ? 'Aucun cours ne correspond à « ' + recherche + ' ». Essayez un autre mot.'
              : categorie !== 'all'
                ? 'Cette catégorie ne contient pas encore de cours.'
                : 'Les premiers cours arrivent bientôt.'
          }
        />
      )}

      <div className="cours-grille">
        {courses.map((cours) => (
          <CarteCours key={cours.id} cours={cours} />
        ))}
      </div>

      <Pagination meta={meta} surChangement={catalogue.changerPage} />
    </>
  )
}
