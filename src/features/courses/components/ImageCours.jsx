import { useState } from 'react'
import toast from 'react-hot-toast'
import { uploadImage, updateCourse, deleteImage } from '../api'
import { useAppel } from '../../../shared/hooks/useAppel'

const formatsAcceptes = ['image/jpeg', 'image/png', 'image/webp']
const tailleMax = 5 * 1024 * 1024

export default function ImageCours({ coursId, imageUrl, surChangement }) {
  const [lien, setLien] = useState('')
  const { erreurs, setErreurs, chargement, appeler } = useAppel()

  async function choisirFichier(event) {
    const fichier = event.target.files[0]
    event.target.value = ''

    if (!fichier) return

    if (!formatsAcceptes.includes(fichier.type)) {
      setErreurs(['Format refuse: utilisez une image JPG, PNG ou WebP.'])
      return
    }
    if (fichier.size > tailleMax) {
      setErreurs(['Image trop lourde (5 Mo maximum).'])
      return
    }

    await appeler(async () => {
      const cours = await uploadImage(coursId, fichier)
      surChangement(cours.image_url)
      toast.success('Image enregistrée.')
    })
  }

  async function utiliserLien(event) {
    event.preventDefault()

    if (!lien.trim()) {
      setErreurs(['Collez d’abord un lien d’image.'])
      return
    }

    const reussi = await appeler(async () => {
      const cours = await updateCourse(coursId, { image_url: lien.trim() })
      surChangement(cours.image_url)
      toast.success('Image enregistrée.')
    })

    if (reussi) {
      setLien('')
    }
  }

  async function retirer() {
    await appeler(async () => {
      const cours = await deleteImage(coursId)
      surChangement(cours.image_url)
      toast.success('Image retirée.')
    })
  }

  return (
    <>
      <div className="section-head">
        <h3>Image du cours</h3>
        <span className="meta-chip">Optionnelle</span>
      </div>

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      <div className="image-apercu">
        {imageUrl ? (
          <img src={imageUrl} alt="Image du cours" />
        ) : (
          <p>Aucune image pour l’instant.</p>
        )}
      </div>

      {chargement && <p>Envoi en cours...</p>}

      <div className="studio-row-actions">
        <label className="btn-outline btn-sm">
          Choisir un fichier
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={choisirFichier}
            hidden
          />
        </label>

        {imageUrl && (
          <button type="button" className="btn-outline btn-sm" onClick={retirer} disabled={chargement}>
            Retirer l’image
          </button>
        )}
      </div>

      <form className="kj-form" onSubmit={utiliserLien} noValidate>
        <div className="form-group">
          <label htmlFor="lien-image">Ou collez un lien d’image</label>
          <input
            id="lien-image"
            type="text"
            value={lien}
            onChange={(event) => setLien(event.target.value)}
            placeholder="https://exemple.com/image.jpg"
          />
        </div>
        <button type="submit" className="btn-navy btn-sm" disabled={chargement}>
          Utiliser ce lien
        </button>
      </form>
    </>
  )
}