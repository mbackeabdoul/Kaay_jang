import { useState } from 'react'
import toast from 'react-hot-toast'
import { createModule, createLesson } from '../api'
import { validerModule, validerLecon } from '../validations'
import { useAppel } from '../../../shared/hooks/useAppel'

const LECON_VIDE = { title: '', content: '' }


export function useEditeurProgramme({ coursId, surChangement }) {
  const [titreModule, setTitreModule] = useState('')
  const [moduleAvecFormulaire, setModuleAvecFormulaire] = useState(null)
  const [lecon, setLecon] = useState(LECON_VIDE)
  const { erreurs, setErreurs, chargement, appeler } = useAppel()

  async function ajouterModule(event) {
    event.preventDefault()

    const messages = validerModule(titreModule)
    if (messages.length > 0) {
      setErreurs(messages)
      return
    }

    const reussi = await appeler(async () => {
      await createModule(coursId, { title: titreModule.trim() })
      toast.success('Module ajouté.')
      await surChangement()
    })

    if (reussi) setTitreModule('')
  }

  function ouvrirFormulaire(idModule) {
    setErreurs([])
    setLecon(LECON_VIDE)
    setModuleAvecFormulaire(idModule)
  }

  function changerLecon(event) {
    setLecon({ ...lecon, [event.target.name]: event.target.value })
  }

  async function ajouterLecon(event) {
    event.preventDefault()

    const messages = validerLecon(lecon)
    if (messages.length > 0) {
      setErreurs(messages)
      return
    }

    const reussi = await appeler(async () => {
      await createLesson(coursId, moduleAvecFormulaire, {
        title: lecon.title.trim(),
        content: lecon.content.trim(),
      })
      toast.success('Leçon ajoutée.')
      await surChangement()
    })

    if (reussi) setModuleAvecFormulaire(null)
  }

  return {
    titreModule,
    setTitreModule,
    moduleAvecFormulaire,
    lecon,
    erreurs,
    chargement,
    ajouterModule,
    ouvrirFormulaire,
    fermerFormulaire: () => setModuleAvecFormulaire(null),
    changerLecon,
    ajouterLecon,
  }
}
