import { REACTIONS } from '../../constantes'

export default function MenuReactions({ connecte, surReaction }) {
  return (
    <div className="reactions-menu">
      <button
        type="button"
        className="controle-btn reactions-btn"
        disabled={!connecte}
        title="Envoyer une réaction"
        aria-label="Envoyer une réaction"
      >
        👍
      </button>
      <div className="reactions-options" aria-label="Choisir une réaction">
        {REACTIONS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            className="reaction-option"
            onClick={() => surReaction(emoji)}
            title={'Réagir avec ' + emoji}
            aria-label={'Réagir avec ' + emoji}
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  )
}
