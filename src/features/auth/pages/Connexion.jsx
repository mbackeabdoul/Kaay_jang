import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Mail, Lock } from 'lucide-react'
import { login } from '../api'
import { validerConnexion } from '../validations'
import { useAuth } from '../AuthContext'
import { accueilParRole } from '../roles'
import AuthLayout from '../components/AuthLayout'
import Champ from '../../../shared/components/Champ'
import { useAppel } from '../../../shared/hooks/useAppel'

export default function Connexion() {
  const [form, setForm] = useState({ email: '', password: '' })
  const { erreurs, setErreurs, chargement, appeler } = useAppel()
  const { enregistrer } = useAuth()
  const navigate = useNavigate()

  function changer(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function envoyer(event) {
    event.preventDefault()

  const messages = validerConnexion(form)
    if (messages.length > 0) {
      setErreurs(messages)
      return
    }

    const reussi = await appeler(async () => {
      const data = await login(form)
      enregistrer(data)
      toast.success('Bienvenue ' + data.user.name)
      navigate(accueilParRole[data.user.role] || '/')
    })

    if (!reussi) {
      setForm({ ...form, password: '' })
    }
  }

  return (
    <AuthLayout
      titre="Bon retour sur Kaay Jang"
      sousTitre="Connectez-vous pour reprendre votre apprentissage."
    >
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
          valeur={form.email}
          changer={changer}
          placeholder="khoudoss@gmail.com"
          Icone={Mail}
        />
        <Champ
          label="Mot de passe"
          name="password"
          type="password"
          valeur={form.password}
          changer={changer}
          placeholder="••••••••"
          Icone={Lock}
        />

        <button type="submit" className="btn-royal auth-submit-btn" disabled={chargement}>
          {chargement ? 'Chargement...' : 'Se connecter'}
        </button>
      </form>

        <p className="auth-bascule">
        <Link to="/mot-de-passe-oublie">Mot de passe oublié ?</Link>
      </p>
      <p className="auth-bascule">
        Pas encore de compte ? <Link to="/inscription">Créer un compte</Link>
      </p>
    </AuthLayout>
  )
}