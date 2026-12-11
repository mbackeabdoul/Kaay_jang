import BandeauEnseignant from '../components/accueil/BandeauEnseignant'
import CategoriesAccueil from '../components/accueil/CategoriesAccueil'
import CoursALaUne from '../components/accueil/CoursALaUne'
import EtapesAccueil from '../components/accueil/EtapesAccueil'
import HeroAccueil from '../components/accueil/HeroAccueil'

export default function Accueil() {
  return (
    <>
      <HeroAccueil />
      <CategoriesAccueil />
      <CoursALaUne />
      <EtapesAccueil />
      <BandeauEnseignant />
    </>
  )
}
