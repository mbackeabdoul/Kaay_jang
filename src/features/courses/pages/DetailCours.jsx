import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getContenu, getContenuPublic } from '../api'
import ProgrammeCours from '../components/ProgrammeCours'
import BoutonInscription from '../../enrollments/components/BoutonInscription'
import { useAuth } from '../../auth/AuthContext'
import { useAppel } from '../../../shared/hooks/useAppel'

const statutsCours = {
  draft: 'Brouillon',
  published: 'Publié',
  archived: 'Archivé',
}

export default function DetailCours() {
  const { id } = useParams()
  const [contenu, setContenu] = useState(null)
  const { erreurs, chargement, appeler } = useAppel(true)
  const { user } = useAuth()

  function charger() {
    appeler(async () => {
      let data
      if (user) {
        data = await getContenu(id)
      } else {
        data = await getContenuPublic(id)
      }
      setContenu(data)
    })
  }

  useEffect(() => {
    charger()
  }, [id, user])

  function zoneInscription() {
    if (!user) {
      return (
        <Link to="/connexion" className="btn-royal btn-full">
          Se connecter pour s’inscrire
        </Link>
      )
    }

    if (user.role === 'learner') {
      return (
        <BoutonInscription
          coursId={id}
          statut={contenu.access.enrollment_status}
          surChangement={charger}
        />
      )
    }

    if (contenu.access.is_manager) {
      return <p>Vous êtes l’auteur de ce cours.</p>
    }

    return <p>Seuls les apprenants peuvent s’inscrire.</p>
  }

  return (
    <>
      <Link to="/catalogue" className="back-link">
        <ArrowLeft size={16} />
        Retour au catalogue
      </Link>

      {chargement && !contenu && <p>Chargement du cours...</p>}

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      {contenu && (
        <div className="detail-layout">
          <div>
            <div className="detail-hero-box">
                {contenu.course.image_url && (
                <img
                  className="detail-image"
                  src={contenu.course.image_url}
                  alt={contenu.course.title}
                />
              )}
              <div className="badges-inline">
                <span className={'status-badge status-' + contenu.course.status}>
                  <span className="dot"></span>
                  {statutsCours[contenu.course.status]}
                </span>
              </div>
              <h2 className="detail-title">{contenu.course.title}</h2>
              <p className="detail-lead">{contenu.course.description || 'Aucune description.'}</p>
            </div>

            <div className="section-head">
              <h3>Programme du cours</h3>
              <span className="meta-chip">{contenu.modules.length} module(s)</span>
            </div>

            <ProgrammeCours modules={contenu.modules} complet={contenu.access.level === 'full'} />
          </div>

          <aside className="detail-sidebar">
            <div className="enroll-card">
              <div className="enroll-card-body">
                <div className="enroll-status-row">
                  <strong>
                    {contenu.access.level === 'full' ? 'Accès complet' : 'Aperçu gratuit'}
                  </strong>
                </div>
                {contenu.access.level === 'preview' && (
                  <p>Le premier module est ouvert à tous. Les autres demandent une inscription acceptée.</p>
                )}
                {zoneInscription()}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}