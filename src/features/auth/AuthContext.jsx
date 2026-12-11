import { createContext, useContext, useEffect, useState } from 'react'
import { logout } from './api'
import { activerRenouvellement } from './renouvellement'
import {
  enregistrerSession,
  lireRefreshToken,
  lireUtilisateur,
  viderSession,
} from '../../shared/lib/session'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(lireUtilisateur())

  useEffect(() => {
    return activerRenouvellement(() => setUser(null))
  }, [])

  function enregistrer(data) {
    enregistrerSession(data)
    setUser(data.user)
  }

  async function deconnecter() {
    try {
      await logout(lireRefreshToken())
    } catch (error) {
      console.log('Le serveur n’a pas répondu')
    }

    viderSession()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, enregistrer, deconnecter }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}