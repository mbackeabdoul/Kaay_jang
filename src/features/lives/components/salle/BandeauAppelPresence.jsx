import { UserCheck } from 'lucide-react'

export default function BandeauAppelPresence({
  appelPresence,
  estHote,
  moi,
  nombreConfirmations,
  nombreApprenants,
  surTerminer,
  surConfirmer,
}) {
  const aConfirme = Boolean(appelPresence.confirmations[moi.identity])

  return (
    <div className="appel-presence" role="status">
      <span className="appel-presence-icone">
        <UserCheck size={20} />
      </span>
      <div className="appel-presence-texte">
        <strong>{estHote ? 'Appel de présence en cours' : 'Le professeur vérifie votre présence'}</strong>
        <span>
          {estHote
            ? nombreConfirmations + ' / ' + nombreApprenants + ' apprenants ont confirmé'
            : 'Confirmez que vous êtes bien dans le cours.'}
        </span>
      </div>
      {estHote ? (
        <button type="button" className="appel-presence-action" onClick={surTerminer}>
          Terminer
        </button>
      ) : (
        <button type="button" className="appel-presence-action" onClick={surConfirmer} disabled={aConfirme}>
          {aConfirme ? 'Présence confirmée' : 'Je suis présent'}
        </button>
      )}
    </div>
  )
}
