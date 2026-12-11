export default function FormulaireEntreeLive({ nom, surNom, surEnvoi, chargement, avecAttente }) {
  return (
    <form className="kj-form" onSubmit={surEnvoi} noValidate>
      <div className="form-group">
        <label htmlFor="nom-visiteur">Votre nom</label>
        <input
          id="nom-visiteur"
          type="text"
          value={nom}
          onChange={(event) => surNom(event.target.value)}
          placeholder="Awa Diop"
        />
      </div>
      <button type="submit" className="btn-royal" disabled={chargement}>
        {avecAttente ? 'Demander à entrer' : 'Rejoindre le live'}
      </button>
      <p className="live-note">Votre micro et votre caméra seront coupés à l’entrée.</p>
    </form>
  )
}
