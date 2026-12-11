import Connexion from './pages/Connexion'
import Inscription from './pages/Inscription'
import AccesRefuse from './pages/AccesRefuse'
import MotDePasseOublie from './pages/MotDePasseOublie'
// import ReinitialiserMotDePasse from './pages/ReinitialiserMotDePasse'
// import VerifierEmail from './pages/VerifierEmail'

export const routesAuth = [
  { path: '/connexion', element: <Connexion /> },
  { path: '/inscription', element: <Inscription /> },
  { path: '/acces-refuse', element: <AccesRefuse /> },
  { path: '/mot-de-passe-oublie', element: <MotDePasseOublie /> },
  // { path: '/reset-password', element: <ReinitialiserMotDePasse /> },
  // { path: '/verify-email', element: <VerifierEmail /> },
]