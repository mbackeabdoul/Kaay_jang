import { useState, useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { verifyEmail } from '../api'
import AuthLayout from '../components/AuthLayout'
import { useAppel } from '../../../shared/hooks/useAppel'

export default function VerifierEmail() {
  const [params] = useSearchParams()
  const token = params.get('token')
  const [verifie, setVerifie] = useState(false)
  const { erreurs, chargement, appeler } = useAppel(true)


  const dejaEnvoye = useRef(false)

  useEffect(() => {
    if (!token || dejaEnvoye.current) return
    dejaEnvoye.current = true

    appeler(async () => {
      await verifyEmail(token)
      setVerifie(true)
    })
  }, [token])

  if (!token) {
    return (
      <AuthLayout titre="Lien invalide" sousTitre="Ce lien de vérification est incomplet.">
        <p className="auth-bascule">
          <Link to="/connexion">Retour à la connexion</Link>
        </p>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout titre="Vérification de l’adresse" sousTitre="">
      {chargement && <p>Vérification en cours...</p>}

      {verifie && <p className="form-succes">Votre adresse email est vérifiée. Merci !</p>}

      {erreurs.length > 0 && (
        <>
          <ul className="form-erreurs">
            {erreurs.map((erreur, index) => (
              <li key={index}>{erreur}</li>
            ))}
          </ul>
          <p>
            Le lien a peut-être expiré. Connectez-vous puis demandez un nouvel email depuis votre
            profil.
          </p>
        </>
      )}

      <p className="auth-bascule">
        <Link to="/connexion">Aller à la connexion</Link>
      </p>
    </AuthLayout>
  )
}