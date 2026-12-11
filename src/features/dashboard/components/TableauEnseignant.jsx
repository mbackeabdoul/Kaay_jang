import { BookOpen, FilePlus2, GraduationCap, Radio, UserCheck, Users, Video } from 'lucide-react'
import ActionsRapides from '../../../shared/components/ActionsRapides'
import CarteStat from '../../../shared/components/CarteStat'
import PanneauCarte from '../../../shared/components/PanneauCarte'
import RepartitionBarres from '../../../shared/components/RepartitionBarres'
import ProchainsLives from './ProchainsLives'

export default function TableauEnseignant({ donnees }) {
  const { courses, requests_pending: demandes, learners, lives, prochains_lives: prochains } = donnees

  return (
    <>
      <div className="stats-grille">
        <CarteStat Icone={GraduationCap} valeur={courses.published} libelle="Cours publiés" ton="bleu" note={courses.total + ' cours au total'} />
        <CarteStat Icone={UserCheck} valeur={demandes} libelle="Demandes à traiter" ton={demandes > 0 ? 'or' : 'vert'} />
        <CarteStat Icone={Users} valeur={learners} libelle="Apprenants inscrits" ton="vert" />
        <CarteStat Icone={Radio} valeur={lives.live} libelle="Lives en cours" ton="violet" note={lives.scheduled + ' programmés'} />
      </div>

      <div className="tableau-colonnes">
        <ProchainsLives lives={prochains} lienLive={(live) => '/lives/' + live.id + '/salle'} texteLien="Gérer" />

        <PanneauCarte titre="Raccourcis">
          <ActionsRapides
            actions={[
              { to: '/enseignant/cours/nouveau', texte: 'Nouveau cours', description: 'Créer et publier un cours', Icone: FilePlus2 },
              { to: '/enseignant/demandes', texte: 'Demandes d’inscription', description: demandes + ' en attente', Icone: UserCheck },
              { to: '/enseignant/lives', texte: 'Programmer un live', description: 'Planifier une séance', Icone: Video },
              { to: '/enseignant', texte: 'Mes cours', description: 'Modifier mes cours', Icone: BookOpen },
            ]}
          />
        </PanneauCarte>
      </div>

      <div className="tableau-colonnes egales">
        <PanneauCarte titre="Mes cours par statut">
          <RepartitionBarres
            lignes={[
              { libelle: 'Publiés', valeur: courses.published, ton: 'vert' },
              { libelle: 'Brouillons', valeur: courses.draft, ton: 'or' },
              { libelle: 'Archivés', valeur: courses.archived, ton: 'bleu' },
            ]}
          />
        </PanneauCarte>
        <PanneauCarte titre="Mes lives par statut">
          <RepartitionBarres
            lignes={[
              { libelle: 'Programmés', valeur: lives.scheduled, ton: 'bleu' },
              { libelle: 'En cours', valeur: lives.live, ton: 'violet' },
              { libelle: 'Terminés', valeur: lives.ended, ton: 'vert' },
            ]}
          />
        </PanneauCarte>
      </div>
    </>
  )
}
