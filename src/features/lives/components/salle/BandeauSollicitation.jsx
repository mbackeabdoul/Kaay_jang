export default function BandeauSollicitation({ sollicitation, secondes, sonBloque, surActiverSon, surRepondre }) {
  return (
    <div className="salle-sollicitation" role="alert">
      <div>
        <strong>{sollicitation.professeur} vérifie que vous êtes là</strong>
        <p>Répondez dans {secondes} s.</p>
        {sonBloque && <p>Activez le son pour entendre ce signal et les prochains.</p>}
      </div>
      {sonBloque && (
        <button type="button" className="btn-outline btn-sm" onClick={surActiverSon}>
          Activer le son
        </button>
      )}
      <button type="button" className="btn-royal btn-sm" onClick={surRepondre}>
        Je suis là
      </button>
    </div>
  )
}
