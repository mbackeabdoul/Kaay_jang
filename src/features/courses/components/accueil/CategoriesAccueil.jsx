import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Code2, Database, Megaphone, Palette, ShieldCheck, Smartphone, Sparkles } from 'lucide-react'
import { getCategories } from '../../api'
import { degradeDe } from '../../../../shared/utils/couleurs'

const ICONES = [Code2, Megaphone, Database, ShieldCheck, Sparkles, Smartphone, Palette, BookOpen]

export default function CategoriesAccueil() {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]))
  }, [])

  if (categories.length === 0) return null

  return (
    <section className="section-accueil">
      <div className="section-accueil-entete">
        <div>
          <span className="eyebrow">Domaines</span>
          <h2>Choisissez votre domaine</h2>
          <p>Du développement web à la cybersécurité, trouvez le parcours qui vous correspond.</p>
        </div>
      </div>

      <div className="categories-grille">
        {categories.slice(0, 8).map((categorie, index) => {
          const Icone = ICONES[index % ICONES.length]
          return (
            <Link key={categorie.id} to={'/catalogue?categorie=' + categorie.slug} className="categorie-tuile">
              <span className="categorie-tuile-icone" style={{ backgroundImage: degradeDe(categorie.name) }}>
                <Icone size={22} />
              </span>
              <span>
                <strong>{categorie.name}</strong>
                <small>Voir les cours</small>
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
