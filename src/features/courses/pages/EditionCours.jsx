import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ArrowLeft, BookOpen } from 'lucide-react'
import { createCourse, updateCourse, getContenu, getCategories } from '../api'
import { validerCours } from '../validations'
import EditeurProgramme from '../components/EditeurProgramme'
import Champ from '../../../shared/components/Champ'
import { useAppel } from '../../../shared/hooks/useAppel'
import ImageCours from '../components/ImageCours'
import '../../../styles/categories.css'

export default function EditionCours() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', description: '', category_id: '' })
  const [modules, setModules] = useState([])
  const { erreurs, setErreurs, chargement, appeler } = useAppel(id !== undefined)
  const [imageUrl, setImageUrl] = useState(null)
  const [categories, setCategories] = useState([])

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]))
  }, [])

  useEffect(() => {
    if (!id) return

    appeler(async () => {
      const data = await getContenu(id)
      setForm({
        title: data.course.title,
        description: data.course.description || '',
        category_id: data.course.category_id || '',
      })
      setModules(data.modules)
      setImageUrl(data.course.image_url)
    })
  }, [id])

  async function rechargerProgramme() {
    const data = await getContenu(id)
    setModules(data.modules)
  }

  function changer(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function envoyer(event) {
    event.preventDefault()

    const messages = validerCours(form)
    if (messages.length > 0) {
      setErreurs(messages)
      return
    }

    const donnees = {
      title: form.title.trim(),
      description: form.description.trim(),
      // Vide = cours sans catégorie
      category_id: form.category_id || null,
    }

    await appeler(async () => {
      if (id) {
        await updateCourse(id, donnees)
        toast.success('Cours modifié.')
      } else {
        await createCourse(donnees)
        toast.success('Cours créé en brouillon.')
      }
      navigate('/enseignant')
    })
  }

  return (
    <>
      <Link to="/enseignant" className="back-link">
        <ArrowLeft size={16} />
        Retour au Studio
      </Link>

      <div className="view-header">
        <div>
          <span className="eyebrow">Studio Pédagogique</span>
          <h2 className="view-title">{id ? 'Modifier le cours' : 'Nouveau cours'}</h2>
        </div>
      </div>

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      <form className="kj-form" onSubmit={envoyer} noValidate>
        <Champ
          label="Titre du cours"
          name="title"
          type="text"
          valeur={form.title}
          changer={changer}
          placeholder="Ex. Python pour tous"
          Icone={BookOpen}
        />

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="5"
            value={form.description}
            onChange={changer}
            placeholder="Objectifs du cours, public visé…"
          />
        </div>

        <div className="form-group">
          <label htmlFor="category_id">Catégorie</label>
          <select id="category_id" name="category_id" value={form.category_id} onChange={changer}>
            <option value="">Sans catégorie</option>
            {categories.map((uneCategorie) => (
              <option key={uneCategorie.id} value={uneCategorie.id}>
                {uneCategorie.name}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn-royal" disabled={chargement}>
          {chargement ? 'Enregistrement...' : id ? 'Enregistrer' : 'Créer le cours'}
        </button>
      </form>
      {id && <ImageCours coursId={id} imageUrl={imageUrl} surChangement={setImageUrl} />}
      {id && (
        <EditeurProgramme coursId={id} modules={modules} surChangement={rechargerProgramme} />
      )}
    </>
  )
}