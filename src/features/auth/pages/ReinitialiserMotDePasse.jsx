import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Lock } from 'lucide-react'
import { resetPassword } from '../api'
import { validerReinitialisation } from '../validations'
import AuthLayout from '../components/AuthLayout'
import Champ from '../../../shared/components/Champ'
import { useAppel } from '../../../shared/hooks/useAppel'

export default function ReinitialiserMotDePasse() {
  const [params] = useSearchParams()
  const token = params.get('token')
  const [form, setForm] = useState({ password: '', password_confirmation: '' })
  const { erreurs, setErreurs, chargement, appeler } = useAppel()
  const navigate = useNavigate()

  function changer(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function envoyer(event) {
    event.preventDefault()

    const messages = validerReinitialisation(form)
    if (messages.length > 0) {
      setErreurs(messages)
      return
    }

    const reussi = await appeler(async () => {
      await resetPassword({ token, ...form })
      toast.success('Mot de passe modifié. Vous pouvez vous connecter.')
      navigate('/connexion')
    })

    if (!reussi) {
      setForm({ password: '', password_confirmation: '' })
    }
  }

  if (!token) {
    return (
      <AuthLayout titre="Lien invalide" sousTitre="Ce lien de réinitialisation est incomplet.">
        <p className="auth-bascule">
          <Link to="/mot-de-passe-oublie">Demander un nouveau lien</Link>
        </p>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout titre="Nouveau mot de passe" sousTitre="Choisissez un mot de passe que vous n’avez pas déjà utilisé.">
      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      <form className="kj-form" onSubmit={envoyer} noValidate>
        <Champ
          label="Nouveau mot de passe"
          name="password"
          type="password"
          valeur={form.password}
          changer={changer}
          placeholder="••••••••"
          Icone={Lock}
        />
        <Champ
          label="Confirmer le mot de passe"
          name="password_confirmation"
          type="password"
          valeur={form.password_confirmation}
          changer={changer}
          placeholder="••••••••"
          Icone={Lock}
        />

        <button type="submit" className="btn-royal auth-submit-btn" disabled={chargement}>
          {chargement ? 'Enregistrement...' : 'Changer le mot de passe'}
        </button>
      </form>

      <p className="auth-bascule">
        Lien expiré ? <Link to="/mot-de-passe-oublie">Demander un nouveau lien</Link>
      </p>
    </AuthLayout>
  )
}