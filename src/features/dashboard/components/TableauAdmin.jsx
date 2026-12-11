import { BookOpen, GraduationCap, MailWarning, ShieldAlert, UserPlus, Users } from 'lucide-react'
import ActionsRapides from '../../../shared/components/ActionsRapides'
import CarteStat from '../../../shared/components/CarteStat'
import PanneauCarte from '../../../shared/components/PanneauCarte'
import RepartitionBarres from '../../../shared/components/RepartitionBarres'

export default function TableauAdmin({ donnees }) {
  const { users, courses, enrollments, lives } = donnees

  return (
    <>
      <div className="stats-grille">
        <CarteStat Icone={Users} valeur={users.total} libelle="Utilisateurs" ton="bleu" note={users.new_last_7_days + ' nouveaux cette semaine'} />
        <CarteStat Icone={GraduationCap} valeur={users.teachers} libelle="Enseignants" ton="violet" />
        <CarteStat Icone={BookOpen} valeur={users.learners} libelle="Apprenants" ton="vert" />
        <CarteStat Icone={ShieldAlert} valeur={users.inactive} libelle="Comptes désactivés" ton={users.inactive > 0 ? 'rouge' : 'vert'} />
        <CarteStat Icone={MailWarning} valeur={users.unverified} libelle="E-mails non vérifiés" ton={users.unverified > 0 ? 'or' : 'vert'} />
      </div>

      <div className="tableau-colonnes">
        <div className="tableau-colonnes egales">
          <PanneauCarte titre="Utilisateurs par rôle">
            <RepartitionBarres
              lignes={[
                { libelle: 'Apprenants', valeur: users.learners, ton: 'vert' },
                { libelle: 'Enseignants', valeur: users.teachers, ton: 'violet' },
                { libelle: 'Administrateurs', valeur: users.admins, ton: 'bleu' },
              ]}
            />
          </PanneauCarte>
          <PanneauCarte titre="Cours par statut" sousTitre={courses.total + ' au total'}>
            <RepartitionBarres
              lignes={[
                { libelle: 'Publiés', valeur: courses.published, ton: 'vert' },
                { libelle: 'Brouillons', valeur: courses.draft, ton: 'or' },
                { libelle: 'Archivés', valeur: courses.archived, ton: 'bleu' },
              ]}
            />
          </PanneauCarte>
          <PanneauCarte titre="Inscriptions" sousTitre={enrollments.total + ' au total'}>
            <RepartitionBarres
              lignes={[
                { libelle: 'Acceptées', valeur: enrollments.approved, ton: 'vert' },
                { libelle: 'En attente', valeur: enrollments.pending, ton: 'or' },
                { libelle: 'Refusées', valeur: enrollments.rejected, ton: 'rouge' },
              ]}
            />
          </PanneauCarte>
          <PanneauCarte titre="Lives" sousTitre={lives.total + ' au total'}>
            <RepartitionBarres
              lignes={[
                { libelle: 'Programmés', valeur: lives.scheduled, ton: 'bleu' },
                { libelle: 'En cours', valeur: lives.live, ton: 'violet' },
                { libelle: 'Terminés', valeur: lives.ended, ton: 'vert' },
              ]}
            />
          </PanneauCarte>
        </div>

        <PanneauCarte titre="Raccourcis">
          <ActionsRapides
            actions={[
              { to: '/admin', texte: 'Gérer les utilisateurs', description: 'Rôles, comptes, sessions', Icone: Users },
              { to: '/admin', texte: 'Ajouter un utilisateur', description: 'Créer un compte', Icone: UserPlus },
              { to: '/enseignant', texte: 'Tous les cours', description: 'Studio de cours', Icone: BookOpen },
            ]}
          />
        </PanneauCarte>
      </div>
    </>
  )
}
