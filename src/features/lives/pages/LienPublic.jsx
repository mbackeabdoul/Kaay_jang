import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useEntreeLivePublique } from '../hooks/useEntreeLivePublique'
import CarteLivePublic from '../components/public/CarteLivePublic'
import EcranEssai from '../components/EcranEssai'
import SalleLive from '../components/SalleLive'

export default function LienPublic() {
  const { code } = useParams()
  const entree = useEntreeLivePublique(code)
  const [reglages, setReglages] = useState(null)

  if (entree.etape === 'salle' && entree.acces) {
    return (
      <div className="salle-ecran">
        <div className="salle-entete">
          <h2 className="view-title">{entree.infos?.title}</h2>
        </div>
        <div className="salle-corps">
          {reglages ? (
            <SalleLive
              reglages={reglages}
              jeton={entree.acces.token}
              urlLivekit={entree.acces.livekit_url}
              estHote={false}
              surSortie={entree.surSortie}
            />
          ) : (
            <EcranEssai estHote={false} surEntrer={setReglages} />
          )}
        </div>
      </div>
    )
  }

  return <CarteLivePublic entree={entree} />
}
