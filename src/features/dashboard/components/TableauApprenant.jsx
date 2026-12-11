import { BookOpen, CheckCircle2, Clock, Compass, Radio, Video, XCircle } from 'lucide-react'
import ActionsRapides from '../../../shared/components/ActionsRapides'
import CarteStat from '../../../shared/components/CarteStat'
import PanneauCarte from '../../../shared/components/PanneauCarte'
import ProchainsLives from './ProchainsLives'

export default function TableauApprenant({ donnees }) {
  const { enrollments, lives_en_cours: livesEnCours, prochains_lives: prochains } = donnees

  return (
    <>
      <div className="stats-grille">
        <CarteStat Icone={CheckCircle2} valeur={enrollments.approved} libelle="Cours acceptés" ton="vert" />
        <CarteStat Icone={Clock} valeur={enrollments.pending} libelle="Demandes en attente" ton="or" />
        <CarteStat Icone={XCircle} valeur={enrollments.rejected} libelle="Demandes refusées" ton="rouge" />
        <CarteStat Icone={Radio} valeur={livesEnCours} libelle="Lives en cours" ton="violet" />
      </div>

      <div className="tableau-colonnes">
        <ProchainsLives lives={prochains} lienLive={() => '/lives'} texteLien="Voir" />

        <PanneauCarte titre="Raccourcis">
          <ActionsRapides
            actions={[
              { to: '/mes-cours', texte: 'Mes cours', description: 'Suivre mes inscriptions', Icone: BookOpen },
              { to: '/catalogue', texte: 'Explorer le catalogue', description: 'Trouver un nouveau cours', Icone: Compass },
              { to: '/lives', texte: 'Lives en direct', description: 'Rejoindre une séance', Icone: Video },
            ]}
          />
        </PanneauCarte>
      </div>
    </>
  )
}
