import BarreRecherche from '../../../shared/components/BarreRecherche'

export default function FiltresUtilisateurs({ filtres }) {
  return (
    <div className="admin-outils">
      <BarreRecherche
        valeur={filtres.saisie}
        surChangement={filtres.setSaisie}
        tropCourt={filtres.tropCourt}
        placeholder="Rechercher par nom ou e-mail"
      />

      <select
        className="admin-filtre"
        value={filtres.role}
        onChange={(evenement) => filtres.setRole(evenement.target.value)}
        aria-label="Filtrer par rôle"
      >
        <option value="">Tous les rôles</option>
        <option value="learner">Apprenants</option>
        <option value="teacher">Enseignants</option>
        <option value="admin">Administrateurs</option>
      </select>

      <select
        className="admin-filtre"
        value={filtres.etat}
        onChange={(evenement) => filtres.setEtat(evenement.target.value)}
        aria-label="Filtrer par état du compte"
      >
        <option value="">Tous les comptes</option>
        <option value="actifs">Comptes actifs</option>
        <option value="inactifs">Comptes désactivés</option>
      </select>

      <select
        className="admin-filtre"
        value={filtres.verification}
        onChange={(evenement) => filtres.setVerification(evenement.target.value)}
        aria-label="Filtrer par e-mail vérifié"
      >
        <option value="">E-mail : tous</option>
        <option value="verifies">E-mail vérifié</option>
        <option value="non-verifies">E-mail non vérifié</option>
      </select>
    </div>
  )
}
