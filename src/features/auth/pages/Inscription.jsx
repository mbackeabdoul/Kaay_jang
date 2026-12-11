import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { User, Mail, Lock } from 'lucide-react'
import { register } from '../api'
import { validerInscription } from '../validations'
import AuthLayout from '../components/AuthLayout'
import Champ from '../../../shared/components/Champ'
import { useAppel } from '../../../shared/hooks/useAppel'

const formulaireVide = {
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
}

export default function Inscription() {
  const [form, setForm] = useState(formulaireVide)
  const { erreurs, setErreurs, chargement, appeler } = useAppel()
  const navigate = useNavigate()

  function changer(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function envoyer(event) {
    event.preventDefault()
    const messages = validerInscription(form)
    if (messages.length > 0) {
      setErreurs(messages)
      return
    }

    const reussi = await appeler(async () => {
      await register(form)
      toast.success('Compte créé. Vérifiez votre boîte mail pour confirmer votre adresse.')
      // toast.success('Compte cree. meun nga connecter.')
      navigate('/connexion')
    })

    if (!reussi) {
      setForm({ ...form, password: '', password_confirmation: '' })
    }
  }

  return (
    <AuthLayout
      titre="Creer un compte"
      sousTitre="Rejoignez Kaay Jang en quelques secondes."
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
          label="Nom complet"
          name="name"
          type="text"
          valeur={form.name}
          changer={changer}
          placeholder="Ex. Abdoul Khoudoss"
          Icone={User}
        />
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
          {chargement ? 'Chargement...' : 'Créer mon compte'}
        </button>
      </form>

      <p className="auth-bascule">
        Déjà un compte ? <Link to="/connexion">Se connecter</Link>
      </p>
    </AuthLayout>
  )
}