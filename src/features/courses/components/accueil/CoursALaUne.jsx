import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getCourses } from '../../api'
import CarteCours from '../CarteCours'

const NOMBRE_DE_COURS = 6

export default function CoursALaUne() {
  const [courses, setCourses] = useState([])
  const [total, setTotal] = useState(0)

  useEffect(() => {
    getCourses({ page: 1, per_page: NOMBRE_DE_COURS })
      .then((reponse) => {
        setCourses(reponse.data)
        setTotal(reponse.meta ? reponse.meta.total : reponse.data.length)
      })
      .catch(() => setCourses([]))
  }, [])

  if (courses.length === 0) return null

  return (
    <section className="section-accueil">
      <div className="section-accueil-entete">
        <div>
          <span className="eyebrow">À la une</span>
          <h2>Les derniers cours publiés</h2>
          <p>{total > NOMBRE_DE_COURS ? total + ' cours disponibles dans le catalogue.' : 'Découvrez les cours disponibles.'}</p>
        </div>
        <Link to="/catalogue" className="btn-outline btn-sm">
          Voir tout le catalogue
        </Link>
      </div>

      <div className="cours-grille">
        {courses.map((cours) => (
          <CarteCours key={cours.id} cours={cours} />
        ))}
      </div>
    </section>
  )
}
