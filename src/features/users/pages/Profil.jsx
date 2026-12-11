import { useState, useEffect } from 'react'
import { nomsRoles } from '../../auth/roles'
import { useAppel } from '../../../shared/hooks/useAppel'
import toast from 'react-hot-toast'
import { getMe, resendVerification } from '../api'
function formaterDate(date) {
  if (!date) return 'Jamais'

  return new Date(date).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function Profil() {
  const [profil, setProfil] = useState(null)
  const { erreurs, chargement, appeler } = useAppel(true)

  useEffect(() => {
    appeler(async () => {
      const data = await getMe()
      setProfil(data)
    })
  }, [])

    async function renvoyerVerification() {
    await appeler(async () => {
      await resendVerification()
      toast.success('Email de vérification envoyé.')
    })
  }

  return (
    <>
      <div className="view-header">
        <div>
          <span className="eyebrow">Compte connecté</span>
          <h2 className="view-title">Mon profil</h2>
        </div>
      </div>

      {chargement && <p>Chargement...</p>}

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      {profil && (
        <div className="white-card">
          <div className="profil-entete">
            <span className="user-avatar-circle large">{profil.name.charAt(0).toUpperCase()}</span>
            <div>
              <h3>{profil.name}</h3>
              <p>{profil.email}</p>
              <span className="pill-ice">{nomsRoles[profil.role]}</span>
            </div>
          </div>

          <div className="setting-row">
            <div>
              <strong>Membre depuis</strong>
              <small>{formaterDate(profil.created_at)}</small>
            </div>
          </div>
          <div className="setting-row">
            <div>
              <strong>Dernière connexion</strong>
              <small>{formaterDate(profil.last_login_at)}</small>
            </div>
          </div>
                   <div className="setting-row">
            <div>
              <strong>Adresse e-mail</strong>
              <small>{profil.email_verified ? 'Vérifiée' : 'Non vérifiée'}</small>
            </div>
            {!profil.email_verified && (
              <button type="button" className="btn-outline btn-sm" onClick={renvoyerVerification}>
                Renvoyer l’email
              </button>
            )}
          </div>
        </div>
      )}
    </>
  )
}