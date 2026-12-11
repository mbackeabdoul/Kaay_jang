import { useState } from 'react'
import { identifiantUnique } from '../utils/format'

function quizValide(donnees) {
  return (
    typeof donnees.id === 'string' &&
    typeof donnees.question === 'string' &&
    Array.isArray(donnees.options) &&
    donnees.options.length >= 2 &&
    donnees.options.length <= 4 &&
    donnees.options.every((option) => typeof option === 'string')
  )
}


export function useQuizLive({ estHote, envoyer }) {
  const [quiz, setQuiz] = useState(null)
  const [envoiReponse, setEnvoiReponse] = useState(false)

  function recevoir({ sujet, donnees, participant, emetteurEstProf }) {
    if (sujet !== 'quiz') return

    if (donnees.type === 'start' && emetteurEstProf && !estHote && quizValide(donnees)) {
      setQuiz({
        id: donnees.id,
        question: donnees.question,
        options: donnees.options,
        professeur: participant.identity,
        bonneReponse: null,
        reponses: {},
        actif: true,
        reponse: null,
      })
    } else if (donnees.type === 'answer' && estHote && Number.isInteger(donnees.reponse)) {
      setQuiz((actuel) => {
        if (
          !actuel?.actif ||
          actuel.id !== donnees.id ||
          donnees.reponse < 0 ||
          donnees.reponse >= actuel.options.length ||
          Object.hasOwn(actuel.reponses, participant.identity)
        ) {
          return actuel
        }

        return { ...actuel, reponses: { ...actuel.reponses, [participant.identity]: donnees.reponse } }
      })
    } else if (donnees.type === 'close' && emetteurEstProf && !estHote) {
      setQuiz((actuel) =>
        actuel?.id === donnees.id && actuel.professeur === participant.identity ? { ...actuel, actif: false } : actuel,
      )
    }
  }

  async function lancerQuiz(donnees) {
    const id = identifiantUnique()
    const annonce = { type: 'start', id, question: donnees.question, options: donnees.options }

    if (!(await envoyer('quiz', annonce))) return false

    setQuiz({
      id,
      question: donnees.question,
      options: donnees.options,
      bonneReponse: donnees.bonneReponse,
      reponses: {},
      actif: true,
    })
    return true
  }

  async function cloreQuiz() {
    if (!quiz?.actif || !(await envoyer('quiz', { type: 'close', id: quiz.id }))) return
    setQuiz((actuel) => (actuel?.id === quiz.id ? { ...actuel, actif: false } : actuel))
  }

  async function repondreAuQuiz(index) {
    if (!quiz?.actif || quiz.reponse !== null || envoiReponse) return

    setEnvoiReponse(true)
    const envoye = await envoyer('quiz', { type: 'answer', id: quiz.id, reponse: index }, [quiz.professeur])
    if (envoye) {
      setQuiz((actuel) => (actuel?.id === quiz.id ? { ...actuel, reponse: index } : actuel))
    }
    setEnvoiReponse(false)
  }

  function fermerQuiz() {
    setQuiz(null)
  }

  return { quiz, envoiReponse, lancerQuiz, cloreQuiz, repondreAuQuiz, fermerQuiz, recevoir }
}
