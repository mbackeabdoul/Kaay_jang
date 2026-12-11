import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import {
  getUtilisateursPage,
  creerUtilisateur,
  changerRole,
  changerActivation,
  revoquerSessions,
} from '../api'
import { useAppel } from '../../../shared/hooks/useAppel'
import { useRecherche, usePage } from '../../../shared/hooks/useRecherche'

const PAR_PAGE = 10

export function useUtilisateurs() {
  const [utilisateurs, setUtilisateurs] = useState([])
  const [meta, setMeta] = useState(null)
  const [role, setRole] = useState('')
  const [etat, setEtat] = useState('') 
  const [verification, setVerification] = useState('') 
  const { saisie, setSaisie, recherche, tropCourt } = useRecherche()
  const [page, setPage] = usePage(recherche, role, etat, verification)
  const { erreurs, chargement, appeler } = useAppel(true)

  function parametres() {
    return {
      page,
      per_page: PAR_PAGE,
      ...(recherche ? { search: recherche } : {}),
      ...(role ? { role } : {}),
      ...(etat ? { is_active: etat === 'actifs' } : {}),
      ...(verification ? { is_verified: verification === 'verifies' } : {}),
    }
  }

  function charger() {
    return appeler(async () => {
      const reponse = await getUtilisateursPage(parametres())
      if (reponse.data.length === 0 && page > 1) {
        setPage(page - 1)
        return
      }
      setUtilisateurs(reponse.data)
      setMeta(reponse.meta)
    })
  }

  useEffect(() => {
    charger()
  }, [page, recherche, role, etat, verification])

  async function agir(action, message) {
    const reussi = await appeler(async () => {
      await action()
      toast.success(message)
    })
    if (reussi) charger()
    return reussi
  }

  return {
    utilisateurs,
    meta,
    erreurs,
    chargement,
    filtres: { saisie, setSaisie, tropCourt, role, setRole, etat, setEtat, verification, setVerification },
    changerPage: setPage,
    creer: (donnees) => agir(() => creerUtilisateur(donnees), 'Utilisateur créé.'),
    modifierRole: (utilisateur, nouveauRole) =>
      agir(() => changerRole(utilisateur.id, nouveauRole), 'Rôle de ' + utilisateur.name + ' modifié.'),
    basculerActivation: (utilisateur) =>
      agir(
        () => changerActivation(utilisateur.id, !utilisateur.is_active),
        utilisateur.is_active ? 'Compte désactivé.' : 'Compte réactivé.',
      ),
    deconnecter: (utilisateur) =>
      agir(() => revoquerSessions(utilisateur.id), 'Sessions de ' + utilisateur.name + ' fermées.'),
  }
}
