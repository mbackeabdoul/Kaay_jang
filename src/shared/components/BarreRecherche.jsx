import { Search, X } from 'lucide-react'
import { MIN_LETTRES } from '../hooks/useRecherche'

export default function BarreRecherche({ valeur, surChangement, tropCourt, placeholder }) {
  return (
    <div className="recherche">
      <div className="recherche-champ">
        <Search size={16} />
        <input
          type="search"
          value={valeur}
          onChange={(event) => surChangement(event.target.value)}
          placeholder={placeholder || 'Rechercher...'}
          aria-label={placeholder || 'Rechercher'}
          maxLength={100}
        />
        {valeur && (
          <button type="button" className="recherche-effacer" onClick={() => surChangement('')} aria-label="Effacer la recherche">
            <X size={15} />
          </button>
        )}
      </div>
      {tropCourt && <small className="recherche-aide">Tapez au moins {MIN_LETTRES} lettres pour lancer la recherche.</small>}
    </div>
  )
}