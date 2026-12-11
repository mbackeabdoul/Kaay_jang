export default function CalqueReactions({ reactions }) {
  return (
    <div className="reactions-overlay" aria-hidden="true">
      {reactions.map((reaction) => (
        <span
          key={reaction.id}
          className="reaction-globale"
          style={{
            left: reaction.positionX + '%',
            bottom: reaction.positionY + '%',
            fontSize: reaction.taille + 'px',
            animationDelay: reaction.delai + 'ms',
            '--reaction-derive': reaction.derive + 'px',
            '--reaction-rotation': reaction.rotation + 'deg',
          }}
        >
          {reaction.emoji}
        </span>
      ))}
    </div>
  )
}
