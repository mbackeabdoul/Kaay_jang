import CatalogueCours from '../components/CatalogueCours'

export default function Catalogue() {
  return (
    <>
      <div className="view-header">
        <div>
          <span className="eyebrow">Catalogue Kaay Jang</span>
          <h2 className="view-title">Tous les cours disponibles</h2>
          <p className="view-sub">Explorez nos parcours et inscrivez-vous en un clic.</p>
        </div>
      </div>

      <CatalogueCours />
    </>
  )
}
