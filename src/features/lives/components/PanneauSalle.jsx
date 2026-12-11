import { X } from 'lucide-react'
import PanneauChat from './panneau/PanneauChat'
import PanneauParticipants from './panneau/PanneauParticipants'
import PanneauQuiz from './panneau/PanneauQuiz'

// Le panneau latéral : les onglets, et le contenu de l'onglet choisi.
export default function PanneauSalle({
  onglet,
  surOnglet,
  fermer,
  messages,
  surEnvoi,
  participants,
  mains,
  nonLus,
  estHote,
  surSolliciter,
  surCouperMicro,
  surCouperTous,
  verifications,
  quiz,
  surLancerQuiz,
  surCloreQuiz,
  surNouveauQuiz,
}) {
  return (
    <aside className="panneau-salle">
      <div className="panneau-salle-entete">
        <div className="panneau-onglets">
          <button
            type="button"
            className={onglet === 'chat' ? 'panneau-onglet actif' : 'panneau-onglet'}
            onClick={() => surOnglet('chat')}
          >
            Discussion{nonLus > 0 && onglet !== 'chat' ? ' (' + nonLus + ')' : ''}
          </button>
          <button
            type="button"
            className={onglet === 'participants' ? 'panneau-onglet actif' : 'panneau-onglet'}
            onClick={() => surOnglet('participants')}
          >
            Participants ({participants.length})
          </button>
          {estHote && (
            <button
              type="button"
              className={onglet === 'quiz' ? 'panneau-onglet actif' : 'panneau-onglet'}
              onClick={() => surOnglet('quiz')}
            >
              Quiz
            </button>
          )}
        </div>
        <button type="button" className="recherche-effacer" onClick={fermer} aria-label="Fermer le panneau">
          <X size={18} />
        </button>
      </div>

      {onglet === 'chat' ? (
        <PanneauChat messages={messages} surEnvoi={surEnvoi} />
      ) : onglet === 'quiz' && estHote ? (
        <PanneauQuiz quiz={quiz} surLancer={surLancerQuiz} surClore={surCloreQuiz} surNouveauQuiz={surNouveauQuiz} />
      ) : (
        <PanneauParticipants
          participants={participants}
          mains={mains}
          estHote={estHote}
          surSolliciter={surSolliciter}
          surCouperMicro={surCouperMicro}
          surCouperTous={surCouperTous}
          verifications={verifications}
        />
      )}
    </aside>
  )
}
