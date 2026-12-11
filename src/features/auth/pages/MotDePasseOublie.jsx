import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { forgotPassword } from '../api'
import { validerMotDePasseOublie } from '../validations'
import AuthLayout from '../components/AuthLayout'
import Champ from '../../../shared/components/Champ'
import { useAppel } from '../../../shared/hooks/useAppel'

export default function MotDePasseOublie() {
  const [email, setEmail] = useState('')
  const [envoye, setEnvoye] = useState(false)
  const { erreurs, setErreurs, chargement, appeler } = useAppel()

  async function envoyer(event) {
    event.preventDefault()

    const messages = validerMotDePasseOublie(email)
    if (messages.length > 0) {
      setErreurs(messages)
      return
    }

    const reussi = await appeler(async () => {
      await forgotPassword(email.trim())
    })

    if (reussi) {
      setEnvoye(true)
    }
  }

  return (
    <AuthLayout
      titre="Mot de passe oublié"
      sousTitre="Entrez votre adresse, nous vous envoyons un lien pour en choisir un nouveau."
    >
      {envoye ? (
        <p className="form-succes">
          Si un compte existe avec cette adresse, un lien de réinitialisation vient d’être envoyé.
          Vérifiez votre boîte mail, et vos spams.
        </p>
      ) : (
        <>
          {erreurs.length > 0 && (
            <ul className="form-erreurs">
              {erreurs.map((erreur, index) => (
                <li key={index}>{erreur}</li>
              ))}
            </ul>
          )}

          <form className="kj-form" onSubmit={envoyer} noValidate>
            <Champ
              label="Adresse email"
              name="email"
              type="email"
              valeur={email}
              changer={(event) => setEmail(event.target.value)}
              placeholder="khoudoss@kaayjang.edu"
              Icone={Mail}
            />

            <button type="submit" className="btn-royal auth-submit-btn" disabled={chargement}>
              {chargement ? 'Envoi...' : 'Envoyer le lien'}
            </button>
          </form>
        </>
      )}

      <p className="auth-bascule">
        <Link to="/connexion">Retour à la connexion</Link>
      </p>
    </AuthLayout>
  )
}