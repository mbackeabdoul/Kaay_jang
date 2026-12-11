import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { getEvenementsSecurite } from '../api'
import EtatVide from '../../../shared/components/EtatVide'
import { ShieldCheck } from 'lucide-react'

const LIBELLES = {
  'auth.user.admin_created': 'Compte créé par un administrateur',
  'auth.role.changed': 'Rôle modifié',
  'auth.account.activated': 'Compte réactivé',
  'auth.account.disabled': 'Compte désactivé',
  'auth.sessions.admin_revoked': 'Sessions fermées par un administrateur',
  'auth.login.success': 'Connexion réussie',
  'auth.login.failed': 'Connexion échouée',
  'auth.logout': 'Déconnexion',
  'auth.register': 'Inscription',
  'auth.email.verified': 'E-mail vérifié',
  'auth.password.reset': 'Mot de passe réinitialisé',
}

export default function TiroirJournal({ utilisateur, surFermer }) {
  const [evenements, setEvenements] = useState(null)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    let annule = false
    getEvenementsSecurite(utilisateur.id)
      .then((liste) => {
        if (!annule) setEvenements(liste)
      })
      .catch(() => {
        if (!annule) setErreur('Impossible de charger le journal.')
      })
    return () => {
      annule = true
    }
  }, [utilisateur.id])

  return (
    <>
      <div className="fenetre-fond" onClick={surFermer} aria-hidden="true" />
      <aside className="tiroir" role="dialog" aria-label={'Journal de ' + utilisateur.name}>
        <div className="tiroir-entete">
          <div>
            <h3>Journal de sécurité</h3>
            <small>{utilisateur.name}</small>
          </div>
          <button type="button" className="fenetre-fermer" onClick={surFermer} aria-label="Fermer">
            <X size={20} />
          </button>
        </div>

        <div className="tiroir-corps">
          {!evenements && !erreur && <p>Chargement...</p>}
          {erreur && <p className="form-erreurs">{erreur}</p>}
          {evenements && evenements.length === 0 && (
            <EtatVide Icone={ShieldCheck} titre="Aucun événement" texte="Rien à signaler pour ce compte." />
          )}
          {evenements &&
            evenements.map((evenement) => (
              <div key={evenement.id} className="journal-ligne">
                <strong>{LIBELLES[evenement.type] || evenement.type}</strong>
                <small>
                  {new Date(evenement.created_at).toLocaleString('fr-FR')}
                  {evenement.ip_address ? ' · ' + evenement.ip_address : ''}
                </small>
              </div>
            ))}
        </div>
      </aside>
    </>
  )
}
