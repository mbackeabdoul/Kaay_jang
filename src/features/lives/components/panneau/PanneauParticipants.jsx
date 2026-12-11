import { BellRing, Hand, MicOff } from 'lucide-react'
import { TEXTES_VERIFICATION, estProfesseur } from '../../roles'

export default function PanneauParticipants({ participants, mains, estHote, verifications, surSolliciter, surCouperMicro, surCouperTous }) {
  const tries = [...participants].sort(
    (a, b) =>
      Number(estProfesseur(b, estHote)) - Number(estProfesseur(a, estHote)) ||
      Number(Boolean(mains[b.identity])) - Number(Boolean(mains[a.identity])),
  )
  const microsOuverts = participants.filter((participant) => !participant.isLocal && participant.isMicrophoneEnabled).length

  return (
    <>
      {estHote && (
        <div className="panneau-actions">
          <button type="button" className="btn-outline btn-sm" onClick={surCouperTous} disabled={microsOuverts === 0}>
            <MicOff size={15} /> Couper tous les micros ({microsOuverts})
          </button>
        </div>
      )}

      <div className="chat-liste">
        {tries.map((participant) => {
          const nom = participant.name || participant.identity
          const etat = estHote ? verifications[participant.identity] : undefined

          return (
            <div key={participant.identity} className="participant-ligne">
              <span className="participant-nom">
                {nom}
                {participant.isLocal && ' (vous)'}
                {estProfesseur(participant, estHote) && <span className="badge-prof">Prof</span>}
              </span>
              <span className="participant-icones">
                {etat && <span className={'verif-etat ' + etat}>{TEXTES_VERIFICATION[etat]}</span>}
                {mains[participant.identity] && <Hand size={15} className="icone-main" />}
                {!participant.isMicrophoneEnabled && <MicOff size={15} />}
                {estHote && !participant.isLocal && (
                  <>
                    {participant.isMicrophoneEnabled && (
                      <button
                        type="button"
                        className="participant-solliciter"
                        onClick={() => surCouperMicro(participant)}
                        title={'Couper le micro de ' + nom}
                        aria-label={'Couper le micro de ' + nom}
                      >
                        <MicOff size={15} />
                      </button>
                    )}
                    <button
                      type="button"
                      className="participant-solliciter"
                      onClick={() => surSolliciter(participant)}
                      disabled={etat === 'attente'}
                      title={'Vérifier que ' + nom + ' est bien là (son + réponse)'}
                      aria-label={'Vérifier que ' + nom + ' est bien là'}
                    >
                      <BellRing size={15} />
                    </button>
                  </>
                )}
              </span>
            </div>
          )
        })}
      </div>
    </>
  )
}
